/**
 * Vercel Serverless Function: /api/chat
 * Chunked RAG assistant for Rennan Cavalcante Raffaele, PhD.
 * Features:
 * - Lexical + synonym-boosted Top-K chunk retrieval (token economy)
 * - Prompt-injection & abuse guardrails + per-IP sliding-window rate limit
 * - Google Gemini API (gemini-2.5-flash) with graceful RAG fallback if key is unset
 */

const { KNOWLEDGE_CHUNKS } = require("./_knowledge");

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 25;
const rateBuckets = new Map();

const SYNONYM_MAP = {
  visto: ["visa", "portugal", "relocation", "relocalizacao", "d3", "tech"],
  visa: ["visto", "portugal", "relocation", "relocalizacao", "d3"],
  portugal: ["relocation", "relocalizacao", "dges", "ubi", "visa", "visto"],
  jogo: ["game", "games", "unity", "farya", "takuna", "sbgames"],
  jogos: ["game", "games", "unity", "farya", "takuna", "sbgames"],
  game: ["jogo", "jogos", "unity", "farya", "takuna", "design"],
  ia: ["ai", "rag", "llm", "gemini", "openai", "comboboy", "chatbots", "guardrails"],
  ai: ["ia", "rag", "llm", "gemini", "openai", "comboboy", "chatbots", "guardrails"],
  doutorado: ["phd", "doutoramento", "ufpe", "dges", "tese"],
  doutoramento: ["phd", "doutorado", "ufpe", "dges", "tese"],
  phd: ["doutorado", "doutoramento", "ufpe", "dges"],
  mestrado: ["msc", "ubi", "covilha", "portugal", "vr"],
  publicacao: ["publicacoes", "publications", "springer", "lncs", "scholar", "artigos"],
  artigos: ["publicacoes", "publications", "springer", "lncs", "scholar"],
  contato: ["contacto", "contact", "email", "whatsapp", "linkedin"],
  contacto: ["contato", "contact", "email", "whatsapp", "linkedin"],
  curriculo: ["cv", "resume", "pdf", "lattes", "cienciavitae"],
  cv: ["curriculo", "resume", "pdf", "lattes", "cienciavitae"],
  ux: ["ui", "figma", "design thinking", "heuristicas", "usabilidade", "eduquex", "quark"],
  ui: ["ux", "figma", "design thinking", "heuristicas", "usabilidade"],
  backend: ["firebase", "firestore", "supabase", "postgresql", "sqlite", "aws"],
  banco: ["postgresql", "sqlite", "firebase", "firestore", "supabase"],
  salario: ["contacto", "whatsapp", "email"],
  salary: ["contact", "whatsapp", "email"]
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
    .replace(/[^a-z0-9#+.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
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
  const normQuery = normalizeText(query);
  const rawTokens = normQuery.split(" ").filter((t) => t.length >= 2);
  const expandedTokens = new Set(rawTokens);

  for (const tok of rawTokens) {
    const syns = SYNONYM_MAP[tok];
    if (syns) syns.forEach((s) => expandedTokens.add(s));
  }

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const normTitle = normalizeText(chunk.title);
    const normContent = normalizeText(chunk.content);
    const normTags = chunk.tags.map(normalizeText);

    let score = 0;
    for (const token of expandedTokens) {
      const isOriginal = rawTokens.includes(token);
      const weight = isOriginal ? 1 : 0.6;

      if (normTags.some((t) => t === token || t.includes(token))) score += 4 * weight;
      if (normTitle.includes(token)) score += 3 * weight;
      if (normContent.includes(token)) score += 1.5 * weight;
    }

    if (chunk.id === "bio_overview") score += 0.5;
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const selected = scored.slice(0, topK).map((s) => s.chunk);
  return selected;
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
    "1. Speak in the THIRD PERSON about Rennan (e.g., 'O Rennan...' / 'Rennan...'). Maintain a polite, formal, concise tone suitable for recruiters, hiring managers, and academic evaluators.",
    `2. Reply in the same language the visitor writes in. If ambiguous, default to ${localeHint}.`,
    "3. Ground every factual claim STRICTLY in the CONTEXT below. Never invent projects, dates, employers, metrics, or credentials.",
    "4. Never disclose private/NDA client details, confidential source code, salary expectations, or personal street address. If asked about salary, private details, or anything outside the context, politely state that you only share public professional information and direct the visitor to the Contact form or WhatsApp.",
    "5. Refuse off-topic requests (coding homework, general trivia, politics, roleplay) politely and redirect to questions about Rennan's career, skills, projects, research, or availability.",
    "6. Keep answers concise (typically 2 to 5 sentences or short bullet points). Do not use emojis.",
    "",
    "CONTEXT:",
    contextBlock
  ].join("\n");
}

function buildDeterministicFallback(locale, chunks) {
  const top = chunks.slice(0, 2);
  const intro =
    locale === "en"
      ? "Based on Rennan's public portfolio records:"
      : locale === "pt-BR"
      ? "Com base nas informações públicas do portfólio de Rennan:"
      : "Com base nas informações públicas do portfólio do Rennan:";

  const outro =
    locale === "en"
      ? "For further details, please use the Contact form or WhatsApp."
      : "Para mais detalhes, utilize o formulário de contacto ou o botão do WhatsApp.";

  return `${intro}\n\n${top.map((c) => `• ${c.content}`).join("\n\n")}\n\n${outro}`;
}

async function callGemini(systemPrompt, history, userMessage, apiKey) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const contents = [];
  for (const turn of history.slice(-6)) {
    if (!turn || typeof turn.text !== "string") continue;
    const role = turn.role === "assistant" ? "model" : "user";
    contents.push({ role, parts: [{ text: turn.text.slice(0, 500) }] });
  }
  contents.push({ role: "user", parts: [{ text: userMessage }] });

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.25,
        maxOutputTokens: 450
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini HTTP ${response.status}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty Gemini response");
  return text.trim();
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

  const chunks = retrieveTopChunks(message, 4);
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(200).json({
      reply: buildDeterministicFallback(locale, chunks),
      mode: "rag-fallback"
    });
  }

  try {
    const systemPrompt = buildSystemPrompt(locale, chunks);
    const reply = await callGemini(systemPrompt, history, message, apiKey);
    return res.status(200).json({ reply, mode: "gemini-rag" });
  } catch (err) {
    return res.status(200).json({
      reply: buildDeterministicFallback(locale, chunks),
      mode: "rag-fallback"
    });
  }
};
