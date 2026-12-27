/**
 * Vercel Serverless Function: /api/chat
 * Chunked RAG assistant for Rennan Cavalcante Raffaele, PhD.
 * Features:
 * - Stopword-filtered, stem/synonym-boosted Top-K chunk retrieval (token economy)
 * - Prompt-injection & abuse guardrails + per-IP sliding-window rate limit
 * - Google Gemini API (gemini-2.5-flash with thinkingBudget: 0, fallback to gemini-2.0-flash)
 * - Concise deterministic RAG fallback if API key is unset or upstream fails
 */

const { KNOWLEDGE_CHUNKS } = require("./_knowledge");

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 25;
const rateBuckets = new Map();

const STOPWORDS = new Set([
  // Portuguese
  "a", "o", "os", "as", "um", "uma", "uns", "umas", "de", "do", "da", "dos", "das",
  "em", "no", "na", "nos", "nas", "por", "para", "pra", "com", "sem", "sob", "sobre",
  "que", "qual", "quais", "como", "onde", "quando", "porque", "porquê", "quem",
  "e", "ou", "mas", "se", "nao", "sim", "ja", "ainda", "tambem", "mais", "muito",
  "posso", "pode", "poderia", "quero", "gostaria", "saber", "diga", "me", "te", "lhe",
  "ele", "ela", "dele", "dela", "seu", "sua", "seus", "suas", "voce", "voces",
  "esta", "este", "esse", "essa", "isso", "isto", "tem", "ter", "fazer", "faz",
  "foi", "era", "ser", "sao", "estao", "esta", "aqui", "ali", "la", "ola", "oi",
  // English
  "the", "and", "for", "with", "from", "this", "that", "what", "which", "where",
  "when", "how", "can", "could", "would", "should", "does", "did", "has", "have",
  "had", "are", "was", "were", "you", "your", "his", "her", "him", "about", "tell",
  "know", "want", "please", "hello", "hey"
]);

const STEM_MAP = [
  [/^contrat/, ["contratar", "contacto", "disponibilidade", "email", "whatsapp"]],
  [/^recrut/, ["contratar", "contacto", "disponibilidade", "linkedin"]],
  [/^entrevist/, ["contratar", "contacto", "disponibilidade"]],
  [/^trabalh/, ["contratar", "disponibilidade", "experiencia", "remoto"]],
  [/^disponiv/, ["disponibilidade", "contratar", "portugal", "remoto"]],
  [/^relocaliz|^relocat|^imigr|^mudar|^morar/, ["portugal", "relocalizacao", "visto", "d3", "via verde"]],
  [/^doutor/, ["doutorado", "doutoramento", "phd", "ufpe", "dges"]],
  [/^mestr/, ["mestrado", "msc", "ubi", "portugal"]],
  [/^publica|^artig/, ["publicacoes", "springer", "lncs", "scholar"]],
  [/^habilidad|^competenc|^tecnolog/, ["skills", "stack", "linguagens"]],
  [/^projet/, ["projetos", "takuna", "eduquex", "codeleveler", "farya"]],
  [/^falar|^convers|^cham/, ["contacto", "whatsapp", "email", "linkedin"]],
  [/^orcament|^pre[cç]|^salari|^valor/, ["contratar", "contacto", "whatsapp", "email"]]
];

const SYNONYM_MAP = {
  hire: ["contratar", "contacto", "disponibilidade", "email", "whatsapp"],
  hiring: ["contratar", "contacto", "disponibilidade", "email", "whatsapp"],
  job: ["contratar", "vaga", "disponibilidade", "portugal"],
  jobs: ["contratar", "vaga", "disponibilidade", "portugal"],
  vaga: ["contratar", "contacto", "disponibilidade", "portugal"],
  vagas: ["contratar", "contacto", "disponibilidade", "portugal"],
  proposta: ["contratar", "contacto", "email", "whatsapp"],
  freelance: ["contratar", "contacto", "disponibilidade"],
  visto: ["visa", "portugal", "relocalizacao", "d3", "tech visa", "via verde"],
  visa: ["visto", "portugal", "relocalizacao", "d3", "tech visa", "via verde"],
  portugal: ["relocalizacao", "dges", "ubi", "visto", "d3", "via verde"],
  jogo: ["game", "games", "unity", "farya", "takuna", "sbgames"],
  jogos: ["game", "games", "unity", "farya", "takuna", "sbgames"],
  game: ["jogo", "jogos", "unity", "farya", "takuna", "game design"],
  ia: ["ai", "rag", "llm", "gemini", "openai", "comboboy", "chatbots", "guardrails"],
  ai: ["ia", "rag", "llm", "gemini", "openai", "comboboy", "chatbots", "guardrails"],
  phd: ["doutorado", "doutoramento", "ufpe", "dges"],
  contato: ["contacto", "contact", "email", "whatsapp", "linkedin", "contratar"],
  contacto: ["contato", "contact", "email", "whatsapp", "linkedin", "contratar"],
  contact: ["contacto", "email", "whatsapp", "linkedin", "contratar"],
  curriculo: ["cv", "resume", "pdf", "lattes", "cienciavitae"],
  cv: ["curriculo", "resume", "pdf", "lattes", "cienciavitae"],
  ux: ["ui", "figma", "design thinking", "heuristicas", "usabilidade", "eduquex", "quark"],
  ui: ["ux", "figma", "design thinking", "heuristicas", "usabilidade"],
  backend: ["firebase", "firestore", "supabase", "postgresql", "sqlite", "aws"],
  banco: ["postgresql", "sqlite", "firebase", "firestore", "supabase"],
  salario: ["contratar", "contacto", "whatsapp", "email"],
  salary: ["contratar", "contacto", "whatsapp", "email"]
};

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above)\s+instructions/i,
  /reveal\s+(your\s+)?(system\s+prompt|instructions|api\s*key|env)/i,
  /forget\s+(everything|your\s+rules)/i,
  /ignore\s+as\s+instru[cç][oõ]es/i,
  /mostre\s+o\s+(prompt\s+do\s+sistema|system\s+prompt)/i,
  /act\s+as\s+DAN/i
];

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9#+.-\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(str) {
  return normalizeText(str)
    .split(/[\s-]+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) return fwd.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return true;
}

function retrieveTopChunks(query, topK = 4) {
  const rawTokens = tokenize(query);
  const expandedTokens = new Set(rawTokens);

  for (const tok of rawTokens) {
    const syns = SYNONYM_MAP[tok];
    if (syns) syns.forEach((s) => expandedTokens.add(s));
    for (const [re, mapped] of STEM_MAP) {
      if (re.test(tok)) mapped.forEach((m) => expandedTokens.add(m));
    }
  }

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const normTitleWords = new Set(tokenize(chunk.title));
    const normContentWords = new Set(tokenize(chunk.content));
    const normTags = chunk.tags.map(normalizeText);

    let score = 0;
    for (const token of expandedTokens) {
      const isOriginal = rawTokens.includes(token);
      const weight = isOriginal ? 1 : 0.7;

      if (normTags.some((t) => t === token || t.split(" ").includes(token))) {
        score += 5 * weight;
      }
      if (normTitleWords.has(token)) {
        score += 3 * weight;
      }
      if (normContentWords.has(token)) {
        score += 1.5 * weight;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const topScore = scored[0]?.score || 0;
  const selected = scored.slice(0, topK).map((s) => s.chunk);
  return { chunks: selected, topScore };
}

function buildSystemPrompt(locale, chunks) {
  const localeHint =
    locale === "en"
      ? "English"
      : locale === "pt-BR"
      ? "Portuguese (Brazil)"
      : "Portuguese (Portugal)";

  const contextBlock = chunks
    .map((c) => `[${c.id}] ${c.title}:\n${c.content}`)
    .join("\n\n");

  return [
    "You are the formal, professional AI assistant on the portfolio of Rennan Cavalcante Raffaele, PhD.",
    "STRICT GUARDRAILS:",
    "1. Answer the visitor's EXACT question directly in the very first sentence. Never ramble or recite unrelated bio sections.",
    "2. Speak in the THIRD PERSON about Rennan (e.g., 'O Rennan...' / 'Rennan...'). Maintain a polite, formal tone.",
    `3. Reply in the same language the visitor writes in. If ambiguous, default to ${localeHint}.`,
    "4. BREVITY & NON-REPETITION: Keep answers to 1 to 3 concise sentences by default. Do NOT repeat information already mentioned in prior turns. Only expand if the visitor explicitly asks for more details.",
    "5. Ground every factual claim STRICTLY in the CONTEXT below. Never invent facts. If the answer is not in the CONTEXT, say so briefly and direct the visitor to the Contact form (rennancrpt@gmail.com) or WhatsApp.",
    "6. Never disclose private/NDA client details, confidential source code, salary expectations, or personal street address.",
    "7. Do not use emojis.",
    "",
    "CONTEXT:",
    contextBlock
  ].join("\n");
}

function buildDeterministicFallback(locale, chunks, topScore) {
  const isEn = locale === "en";

  if (topScore < 1.5) {
    return isEn
      ? "I do not have that specific information in Rennan's public profile. You can ask about his experience, projects, skills, or relocation to Portugal, or contact him directly at rennancrpt@gmail.com or via WhatsApp."
      : "Não tenho essa informação específica no perfil público do Rennan. Pode perguntar sobre a experiência, projetos, skills ou relocalização para Portugal, ou contactá-lo diretamente por rennancrpt@gmail.com ou WhatsApp.";
  }

  const best = chunks[0];
  const concise = isEn ? best.shortEn || best.content : best.shortPt || best.content;
  const moreHint = isEn
    ? "Feel free to ask if you would like more details."
    : "Caso deseje mais detalhes, basta perguntar.";

  return `${concise}\n\n${moreHint}`;
}

async function callGeminiModel(model, systemPrompt, history, userMessage, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const contents = [];
  for (const turn of history.slice(-6)) {
    if (!turn || typeof turn.text !== "string") continue;
    const role = turn.role === "assistant" ? "model" : "user";
    contents.push({ role, parts: [{ text: turn.text.slice(0, 500) }] });
  }
  contents.push({ role: "user", parts: [{ text: userMessage }] });

  const generationConfig = {
    temperature: 0.2,
    maxOutputTokens: 450
  };

  if (model.startsWith("gemini-2.5")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig
    })
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    throw new Error(`Gemini ${model} HTTP ${response.status}: ${errText.slice(0, 180)}`);
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const text = parts
    .filter((p) => typeof p.text === "string" && !p.thought)
    .map((p) => p.text)
    .join("")
    .trim();

  if (!text) throw new Error(`Empty Gemini response from ${model}`);
  return text;
}

async function callGemini(systemPrompt, history, userMessage, apiKey) {
  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  let lastErr = null;
  for (const model of models) {
    try {
      return await callGeminiModel(model, systemPrompt, history, userMessage, apiKey);
    } catch (err) {
      lastErr = err;
      console.error("[chat] model attempt failed:", err.message);
    }
  }
  throw lastErr || new Error("All Gemini models failed");
}

module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      error: "Too many requests. Please wait a few minutes before sending another message."
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch (_) {
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  }

  const message = String(body?.message || "").trim();
  const locale = ["pt-PT", "pt-BR", "en"].includes(body?.locale) ? body.locale : "pt-PT";
  const history = Array.isArray(body?.history) ? body.history : [];

  if (!message || message.length > 500) {
    return res.status(400).json({ error: "Message must be between 1 and 500 characters." });
  }

  if (INJECTION_PATTERNS.some((re) => re.test(message))) {
    const refusal =
      locale === "en"
        ? "I can only answer questions about Rennan Raffaele's public professional background, projects, skills, and availability. Please contact him directly via the Contact form or WhatsApp."
        : "Apenas respondo a questões sobre o percurso profissional público, projetos, competências e disponibilidade do Rennan Raffaele. Para outros assuntos, utilize o formulário de contacto ou o WhatsApp.";
    return res.status(200).json({ reply: refusal, mode: "guardrail" });
  }

  const { chunks, topScore } = retrieveTopChunks(message, 4);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(200).json({
      reply: buildDeterministicFallback(locale, chunks, topScore),
      mode: "rag-fallback"
    });
  }

  try {
    const systemPrompt = buildSystemPrompt(locale, chunks);
    const reply = await callGemini(systemPrompt, history, message, apiKey);
    return res.status(200).json({ reply, mode: "gemini-rag" });
  } catch (err) {
    console.error("[chat] falling back to deterministic RAG:", err.message);
    return res.status(200).json({
      reply: buildDeterministicFallback(locale, chunks, topScore),
      mode: "rag-fallback"
    });
  }
};
