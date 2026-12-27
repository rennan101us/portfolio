/**
 * Curated public RAG knowledge base for Rennan Cavalcante Raffaele, PhD.
 * Contains ONLY verified public information (CVs, Lattes, CiênciaVitae, ORCID,
 * Google Scholar / Springer LNCS, UNICAP public projects, and public GitHub repos).
 * Zero confidential, NDA, salary, or private street-address information.
 */

const KNOWLEDGE_CHUNKS = [
  {
    id: "bio_overview",
    title: "Perfil Profissional, Interesses & Relocalização para Portugal",
    tags: [
      "quem", "who", "rennan", "perfil", "profile", "sobre", "about", "resumo", "summary",
      "experiencia", "experience", "anos", "years", "portugal", "visto", "visa", "d3",
      "tech visa", "via verde", "imigracao", "relocalizacao", "relocation", "remoto", "remote",
      "europa", "eu", "disponibilidade", "availability", "cargo", "role", "interesse",
      "interesses", "educacional", "pedagogico", "pedagogica", "gamificados", "educativos"
    ],
    content:
      "Rennan Cavalcante Raffaele, PhD é Game Designer, Desenvolvedor de Software Full-Stack e Investigador com mais de 10 anos de experiência. Tem forte interesse na área educacional e pedagógica, no desenvolvimento de softwares gamificados e educativos, jogos digitais, aplicações com IA e plataformas web/mobile. Para relocalização para Portugal (ou remoto UE): possui diploma português de Mestrado (UBI, Covilhã) e diploma de Doutoramento oficialmente reconhecido em Portugal pela DGES (EQF 8), sendo elegível para Tech Visa / Visto D3 (atividade altamente qualificada) e também para contratação pela Via Verde para a Imigração (quando a empresa ou associação contratante for aderente ao protocolo)."
  },
  {
    id: "education_degrees",
    title: "Formação Académica & Reconhecimento em Portugal",
    tags: [
      "formacao", "education", "doutorado", "doutoramento", "phd", "mestrado", "msc",
      "graduacao", "licenciatura", "btech", "ufpe", "ubi", "covilha", "unicap", "dges",
      "eqf", "portugal", "tese", "dissertacao", "psicologia", "cognitiva", "little hope",
      "interactive drama", "vr", "cnpq", "pibic", "facepe"
    ],
    content:
      "Formação académica de Rennan Raffaele: (1) Doutoramento/Doutorado em Psicologia Cognitiva pela UFPE (2019–2023, Grau EQF 8, Bolsista CNPq), com tese sobre processos criativos na experiência do jogador em interactive drama (incluindo análise de Little Hope) — grau oficialmente reconhecido em Portugal pela Direção-Geral do Ensino Superior (DGES, Reg. nº 120250024188, 2025). (2) Mestrado em Design e Desenvolvimento de Jogos Digitais pela Universidade da Beira Interior (UBI, Covilhã, Portugal, 2015–2017, Grau EQF 7, classificação 16/20), com dissertação sobre Interfaces Imersivas de Realidade Virtual em jogos em primeira pessoa. (3) Graduação Tecnológica em Jogos Digitais pela UNICAP (2013–2015, Grau EQF 6, Bolsista PIBIC/FACEPE)."
  },
  {
    id: "experience_combogo",
    title: "Combogó UNICAP — Agência de Soluções Interativas",
    tags: [
      "combogo", "unicap", "extensao", "extension", "coordenador", "coordinator", "lider",
      "tech lead", "lideranca", "leadership", "equipe", "equipa", "team", "sebrae",
      "prefeitura", "recife", "hcp", "hospital", "cancer", "fundo brasil", "ongs",
      "jogos serios", "serious games", "vr", "ar", "realidade virtual", "realidade aumentada",
      "fotogrametria", "bolsas", "pibic", "facepe", "20 projetos"
    ],
    content:
      "Desde 08/2020, Rennan é Coordenador Geral e Líder Técnico da Combogó UNICAP (Agência de Soluções Interativas da Universidade Católica de Pernambuco). Lidera equipas multidisciplinares de programadores, artistas 2D/3D e game designers, tendo entregue mais de 20 projetos de jogos sérios, Realidade Virtual e Realidade Aumentada, fotogrametria 3D e software gamificado para parceiros públicos e privados como Prefeitura do Recife, SEBRAE, Hospital de Câncer de Pernambuco (HCP), Fundo Brasil e ONGs. Também gere ciclos ágeis (Scrum/Kanban) e captação de bolsas de P&D (PIBIC/FACEPE)."
  },
  {
    id: "experience_quark",
    title: "Startup Happen / Plataforma Quark",
    tags: [
      "quark", "happen", "startup", "gamificacao", "gamification", "soft skills", "mit",
      "mit tech review", "latam", "govtech", "summit", "2025", "50 mil", "50000", "50,000",
      "usuarios", "utilizadores", "users", "via verde", "pj", "porto digital", "edtech"
    ],
    content:
      "Entre 2022 e 2024, Rennan atuou como Game Designer e Especialista em Gamificação (contratado PJ / Via Verde) na Startup Happen / Plataforma Quark (ecossistema Porto Digital, Recife). Foi responsável pela conceção das mecânicas de gamificação, arquitetura de UI/UX, prototipagem interativa e validação de usabilidade da plataforma voltada ao desenvolvimento de soft skills em jovens. A plataforma impactou mais de 50.000 estudantes/utilizadores e foi premiada pelo MIT Tech Review LATAM e pelo GovTech Summit 2025 (https://www.plataformaquark.com/pt)."
  },
  {
    id: "experience_teaching",
    title: "Docência Universitária & Ensino Superior",
    tags: [
      "professor", "docente", "docencia", "ensino", "teaching", "lecturer", "unicap",
      "ciencia da computacao", "jogos digitais", "sistemas para internet", "nde",
      "ifpe", "esm", "fama", "pos-graduacao", "disciplinas", "aulas"
    ],
    content:
      "Desde 08/2019, Rennan é Professor Assistente I e Investigador na Universidade Católica de Pernambuco (UNICAP), lecionando nos cursos de Ciência da Computação, Jogos Digitais e Sistemas para Internet disciplinas como Game Design, Level Design, Engenharia de Software, Programação para Jogos 2D/3D (C, C#, Unity), Programação Web, Programação Estruturada, Design de Interação e Análise de Interfaces. É membro do Núcleo Docente Estruturante (NDE). Em 2018, lecionou Projeto e Design de Interfaces para Web no IFPE e Marketing para Games na Pós-Graduação da ESM/FAMA."
  },
  {
    id: "skills_gamedev_languages",
    title: "Skills em Game Design, Engines & Linguagens",
    tags: [
      "skills", "competencias", "stack", "tecnologias", "game design", "level design",
      "gamificacao", "unity", "godot", "unreal", "c#", "csharp", "c", "c++", "cpp",
      "javascript", "typescript", "swift", "lua", "python", "linguagens", "languages",
      "engines", "vr", "ar", "realidade virtual", "realidade aumentada"
    ],
    content:
      "Principais competências de Rennan em Game Design, Motores de Jogo e Linguagens: Game Design (100% — expertise principal), Gamificação (95%), Level Design (92%), Unity 2D/3D com Realidade Virtual e Realidade Aumentada (95%), Godot (80%), Unreal Engine (75%). Em linguagens de programação: C# (100% — expertise principal), C (92%), JavaScript (90%), TypeScript (86%), C++ (82%), Swift (82%), Lua (82%) e Python (80%)."
  },
  {
    id: "skills_web_backend",
    title: "Skills em Web, Mobile, Backend & Bases de Dados",
    tags: [
      "fullstack", "full-stack", "frontend", "front-end", "backend", "back-end", "web",
      "mobile", "firebase", "firestore", "google firebase", "supabase", "postgresql",
      "postgres", "sqlite", "aws", "cloud", "react", "html5", "css3", "swiftui",
      "flutter", "electron", "git", "github", "gitlab", "vscode", "android studio", "xcode"
    ],
    content:
      "Competências de Rennan em Web, Mobile, Backend e Bases de Dados: Google Firebase & Firestore (100% — expertise principal), HTML5 (95%), CSS3 (92%), React (88%), Supabase (88%), PostgreSQL (88%), SQLite (86%), AWS Services (82%), SwiftUI (82%), Flutter (80%) e Electron (80%). Ferramentas e versionamento: Git, GitHub, GitLab, VS Code, Android Studio, Xcode e Back4App."
  },
  {
    id: "skills_ai_ux",
    title: "Skills em IA Generativa, RAG & Design UI/UX",
    tags: [
      "ia", "ai", "inteligencia artificial", "rag", "llm", "gemini", "openai", "api",
      "tokens", "otimizacao", "agents", "agentes", "skills", "regras", "guardrails",
      "seguranca", "security", "chatbots", "claude", "codex", "dots", "antigravity",
      "cursor", "ui", "ux", "figma", "design thinking", "heuristicas", "usabilidade",
      "testes", "validacao", "pesquisa", "ux research", "acessibilidade", "wcag",
      "photoshop", "illustrator"
    ],
    content:
      "Competências de Rennan em IA Generativa e UI/UX: RAG & APIs LLM (Google AI Studio / OpenAI) (100%), Otimização de Tokens (100%), AI Agents, Skills & Regras (95%), Chatbots & Assistentes Conversacionais (95%), Claude Code, OpenAI (Codex, Dots), Google Antigravity e Cursor (95%), Segurança em IA & Guardrails (92%). Em Design UI/UX & Produto: Design Thinking (100%), Heurísticas de Usabilidade (100%), Testes de Usabilidade & Validação (100%), Figma (94%), Pesquisa com Utilizadores/Usuários (94%), Boas Práticas de Design & Sistemas Visuais (92%), Acessibilidade WCAG (90%), Adobe Photoshop e Illustrator (89%)."
  },
  {
    id: "projects_edtech_ai",
    title: "Projetos EdTech & IA (Takuna, Eduquex, Code Leveler, ComboBoy)",
    tags: [
      "projetos", "projects", "takuna", "lua", "cozy", "rpg", "eduquex", "escola",
      "ensino", "code leveler", "codeleveler", "comboboy", "chatbot", "rag", "vercel",
      "edtech", "kidslearncode"
    ],
    content:
      "Projetos web de EdTech e IA desenvolvidos por Rennan (2026): (1) Takuna (https://takuna.com.br) — plataforma web em formato cozy RPG para ensino da linguagem Lua; atuação como Desenvolvedor Full-Stack e Game Designer. (2) Eduquex (https://eduquex.com.br) — plataforma educacional para escolas, professores e estudantes do ensino básico/fundamental (Matemática, História, Línguas, Geografia e Ciências); atuação como Game Designer e UI/UX Designer. (3) Code Leveler (https://codeleveler.vercel.app) — plataforma web gamificada em formato RPG para ensino de C e C# voltado à Unity, adotada em turmas da UNICAP; atuação como Desenvolvedor Full-Stack e Game Designer. (4) ComboBoy Researcher (https://comboboy.vercel.app) — assistente web com RAG e Google AI Studio API para apoio ao desenvolvimento em Unity e C#; atuação como Desenvolvedor Full-Stack."
  },
  {
    id: "projects_games_web",
    title: "O Resgate de Fárya & Portais Web",
    tags: [
      "farya", "resgate", "sbgames", "premios", "awards", "android", "jogo", "game",
      "viu cine", "unicap", "jogos digitais", "combogo", "cooperativa", "caronas",
      "boleias", "itch", "site", "portal"
    ],
    content:
      "Outros projetos publicados de Rennan: (1) O Resgate de Fárya (2022, https://oresgatedefarya.itch.io/o-resgate-de-farya) — jogo 2D de aventura e quebra-cabeças para Android desenvolvido pela Combogó UNICAP em parceria com a Viu Cine, vencedor de 4 prémios no SBGames 2023 (Melhor Jogo, Arte, Narrativa e Vídeo); Rennan atuou como Programador (Unity/C#) e Gestor do Projeto de uma equipa de 6 pessoas. (2) Site do curso de Jogos Digitais da UNICAP (https://jogosdigitaisunicap.vercel.app) e site da agência Combogó UNICAP (https://combogounicap.vercel.app) — concebidos de ponta a ponta como Desenvolvedor Full-Stack. (3) Cooperativa (https://cooperativa-teste.vercel.app) — template web de mobilidade/boleias como Desenvolvedor Front-End."
  },
  {
    id: "projects_github_opensource",
    title: "Projetos Open-Source no GitHub (rennan101us)",
    tags: [
      "github", "open source", "opensource", "nxn", "nxnative", "launcher", "swiftui",
      "macos", "ios", "apple silicon", "cerberus", "typescript", "repositorios", "codigo"
    ],
    content:
      "Repositórios públicos no GitHub de Rennan (https://github.com/rennan101us): (1) nxnative_Launcher — interface gráfica nativa em SwiftUI (Apple Liquid Glass) para macOS Apple Silicon, iOS/iPadOS e Android, desacoplada do runtime C++ upstream; Rennan atuou como Desenvolvedor Front-End e Designer. (2) Cerberus-Launcher — game launcher e gestor de biblioteca open-source em TypeScript com suporte a macOS Apple Silicon e plugins. (3) KidsLearnCode (Takuna) e este próprio repositório de portfólio (rennan101us/portfolio)."
  },
  {
    id: "inpi_software_ip",
    title: "Registos de Software no INPI (Fonoli & GameFisio)",
    tags: [
      "inpi", "patente", "registo", "registro", "propriedade intelectual", "ip",
      "fonoli", "alfabetizacao", "fonemas", "silabas", "gamefisio", "fisioterapia",
      "reabilitacao", "saude", "health", "windows", "realidade aumentada"
    ],
    content:
      "Rennan possui dois softwares Windows oficialmente registados no INPI (Instituto Nacional da Propriedade Industrial), nos quais atuou como Gestor de Projeto na UNICAP: (1) Fonoli (Registo INPI nº 512026002308-4, 2025) — aplicação educacional voltada à alfabetização infantil (letras, fonemas e sílabas). (2) GameFisio (Registo INPI nº 512026002383-1, 2025) — aplicação em Realidade Aumentada para apoio à reabilitação por meio de movimentos fisioterapêuticos."
  },
  {
    id: "research_publications_speaking",
    title: "Publicações Científicas, Google Scholar, Lattes & CiênciaVitae",
    tags: [
      "publicacoes", "publications", "artigos", "papers", "springer", "lncs",
      "google scholar", "scholar", "lattes", "cienciavitae", "orcid", "researchgate",
      "pesquisa", "investigacao", "research", "palestra", "palestrante", "speaker",
      "campus party", "jurado", "jury", "educa-pe", "game jam", "doctor who"
    ],
    content:
      "Produção científica e participação na comunidade: Rennan possui artigos científicos revisados por pares publicados na Springer LNCS (incluindo trabalhos sobre jogos sérios, gamificação e ensino como Doctor Who: Legacy, Digital Game for Teaching and Learning e A Novel Serious Game for Supply Chains), além de trabalhos nos anais do SBGames. Atuou como palestrante na Campus Party Nordeste/Recife e jurado na EDUCA-PE Game Jam. Perfis académicos públicos: Lattes (https://busca-cv-lattes.cnpq.br/curriculo/1916664448861686), CiênciaVitae (https://www.cienciavitae.pt/portal/FE10-4A74-6F1F) e ORCID (https://orcid.org/0000-0001-9366-5877)."
  },
  {
    id: "languages_contact",
    title: "Idiomas, Metodologias & Contacto",
    tags: [
      "idiomas", "languages", "ingles", "english", "portugues", "portuguese", "c1", "b2",
      "cambridge", "scrum", "kanban", "smart", "metodologias", "contacto", "contato",
      "contact", "email", "whatsapp", "linkedin", "curriculo", "cv", "resume", "pdf"
    ],
    content:
      "Idiomas: Português (Nativo, PT-PT e PT-BR) e Inglês Avançado (C1 em Leitura, Escrita e Compreensão Oral; B2 em Conversação — Certificação Upper Intermediate Cultura Inglesa / Cambridge). Metodologias: Scrum, Kanban, Metas SMART, Playtesting contínuo e Aprendizagem Baseada em Jogos. Contacto profissional direto: e-mail rennancrpt@gmail.com, formulário de contacto no portfólio, WhatsApp (+55 81 99731-8982) e LinkedIn (https://www.linkedin.com/in/rennan-raffaele-6aa85b52). Os currículos em PDF (Português e Inglês) estão disponíveis para download no topo do portfólio."
  }
];

module.exports = { KNOWLEDGE_CHUNKS };
