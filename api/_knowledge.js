/**
 * Curated public RAG knowledge base for Rennan Cavalcante Raffaele, PhD.
 * Contains ONLY verified public information (CVs, Lattes, CiênciaVitae, ORCID,
 * Google Scholar / Springer LNCS, UNICAP public projects, and public GitHub repos).
 * Zero confidential, NDA, salary, or private street-address information.
 */

const KNOWLEDGE_CHUNKS = [
  {
    id: "hiring_contact",
    title: "Contratação, Contacto Direto & Disponibilidade",
    tags: [
      "contratar", "contratalo", "contratacao", "hire", "hiring", "recrutar", "recrutamento",
      "vaga", "vagas", "oportunidade", "entrevista", "interview", "proposta", "orcamento",
      "freelance", "consultoria", "trabalho", "trabalhar", "falar", "conversar", "chamar",
      "contacto", "contato", "contact", "email", "e-mail", "whatsapp", "telefone", "numero",
      "linkedin", "curriculo", "cv", "resume", "pdf", "salario", "salary", "pretensao",
      "disponivel", "disponibilidade", "availability"
    ],
    shortPt:
      "Para contratar o Rennan ou agendar uma conversa, pode contactá-lo diretamente pelo e-mail rennancrpt@gmail.com, pelo formulário de contacto do portfólio, pelo WhatsApp (+55 81 99731-8982) ou pelo LinkedIn. Ele está disponível para oportunidades em Portugal (Tech Visa / Visto D3 / Via Verde), trabalho remoto (UE/internacional) e projetos em Game Design, Desenvolvimento Full-Stack, IA e EdTech.",
    shortEn:
      "To hire Rennan or schedule an interview, contact him directly via email (rennancrpt@gmail.com), the portfolio contact form, WhatsApp (+55 81 99731-8982), or LinkedIn. He is available for roles in Portugal (Tech Visa / D3 Visa / Via Verde), EU/international remote roles, and projects in Game Design, Full-Stack Development, AI, and EdTech.",
    content:
      "Para contratar Rennan Raffaele, propor uma vaga, projeto ou agendar uma entrevista, o contacto direto pode ser feito por: e-mail (rennancrpt@gmail.com), formulário de contacto neste portfólio, WhatsApp (+55 81 99731-8982) ou LinkedIn (https://www.linkedin.com/in/rennan-raffaele-6aa85b52). Os currículos atualizados em PDF (Português e Inglês) estão disponíveis para download no topo da página. Rennan está disponível para contratação em Portugal (elegível para Tech Visa / Visto D3 e Via Verde para a Imigração), trabalho remoto (UE/internacional) e projetos nas áreas de Game Design, Desenvolvimento Full-Stack, IA aplicada e software educativo/gamificado. Valores e condições contratuais são tratados diretamente com ele."
  },
  {
    id: "bio_overview",
    title: "Perfil Profissional, Interesses & Relocalização para Portugal",
    tags: [
      "quem", "who", "rennan", "perfil", "profile", "sobre", "about", "resumo", "summary",
      "experiencia", "experience", "anos", "years", "portugal", "visto", "visa", "d3",
      "tech visa", "via verde", "imigracao", "relocalizacao", "relocation", "remoto", "remote",
      "europa", "eu", "cargo", "role", "interesse", "interesses", "educacional",
      "pedagogico", "pedagogica", "gamificados", "educativos", "morar", "mudar"
    ],
    shortPt:
      "Rennan Raffaele, PhD é Game Designer, Desenvolvedor Full-Stack e Investigador com mais de 10 anos de experiência, com forte interesse na área educacional/pedagógica e em software gamificado. Para Portugal, possui Mestrado português (UBI) e Doutoramento reconhecido pela DGES (EQF 8), sendo elegível para Tech Visa / Visto D3 e Via Verde para a Imigração (em empresas ou associações aderentes).",
    shortEn:
      "Rennan Raffaele, PhD is a Game Designer, Full-Stack Developer, and Researcher with 10+ years of experience, focusing on educational/pedagogical software, gamified apps, and AI. For Portugal relocation, he holds a Portuguese MSc (UBI) and a DGES-recognized PhD (EQF 8), qualifying for Tech Visa / D3 Visa and Via Verde para a Imigração (via signatory employers/associations).",
    content:
      "Rennan Cavalcante Raffaele, PhD é Game Designer, Desenvolvedor de Software Full-Stack e Investigador com mais de 10 anos de experiência. Tem forte interesse na área educacional e pedagógica, no desenvolvimento de softwares gamificados e educativos, jogos digitais, aplicações com IA e plataformas web/mobile. Para relocalização para Portugal (ou remoto UE): possui diploma português de Mestrado (UBI, Covilhã) e diploma de Doutoramento oficialmente reconhecido em Portugal pela DGES (EQF 8), sendo elegível para Tech Visa / Visto D3 (atividade altamente qualificada) e também para contratação pela Via Verde para a Imigração (quando a empresa ou associação contratante for aderente ao protocolo)."
  },
  {
    id: "education_degrees",
    title: "Formação Académica & Reconhecimento em Portugal",
    tags: [
      "formacao", "education", "doutorado", "doutoramento", "phd", "mestrado", "msc",
      "graduacao", "licenciatura", "btech", "ufpe", "ubi", "covilha", "unicap", "dges",
      "eqf", "tese", "dissertacao", "psicologia", "cognitiva", "little hope",
      "interactive drama", "diploma", "diplomas", "reconhecimento", "universidade", "academico"
    ],
    shortPt:
      "Rennan é Doutor em Psicologia Cognitiva pela UFPE (EQF 8, reconhecido em Portugal pela DGES), Mestre em Design e Desenvolvimento de Jogos Digitais pela UBI em Portugal (16/20) e Licenciado em Jogos Digitais pela UNICAP.",
    shortEn:
      "Rennan holds a PhD in Cognitive Psychology from UFPE (EQF 8, officially recognized in Portugal by DGES), an MSc in Digital Games Design and Development from UBI in Portugal (16/20), and a BTech in Digital Games from UNICAP.",
    content:
      "Formação académica de Rennan Raffaele: (1) Doutoramento/Doutorado em Psicologia Cognitiva pela UFPE (2019–2023, Grau EQF 8, Bolsista CNPq), com tese sobre processos criativos na experiência do jogador em interactive drama (incluindo análise de Little Hope), grau oficialmente reconhecido em Portugal pela Direção-Geral do Ensino Superior (DGES, Reg. nº 120250024188, 2025). (2) Mestrado em Design e Desenvolvimento de Jogos Digitais pela Universidade da Beira Interior (UBI, Covilhã, Portugal, 2015–2017, Grau EQF 7, classificação 16/20), com dissertação sobre Interfaces Imersivas de Realidade Virtual em jogos em primeira pessoa. (3) Graduação Tecnológica em Jogos Digitais pela UNICAP (2013–2015, Grau EQF 6, Bolsista PIBIC/FACEPE)."
  },
  {
    id: "experience_combogo",
    title: "Combogó UNICAP — Agência de Soluções Interativas",
    tags: [
      "combogo", "extensao", "extension", "coordenador", "coordinator", "lider",
      "tech lead", "lideranca", "leadership", "equipe", "equipa", "team", "sebrae",
      "prefeitura", "recife", "hcp", "hospital", "cancer", "fundo brasil", "ongs",
      "jogos serios", "serious games", "fotogrametria", "bolsas", "pibic", "facepe", "20 projetos"
    ],
    shortPt:
      "Desde 08/2020, Rennan é Coordenador Geral e Líder Técnico da Combogó UNICAP, onde lidera equipas multidisciplinares e já entregou mais de 20 projetos de jogos sérios, VR/AR e software gamificado para parceiros como Prefeitura do Recife, SEBRAE e HCP.",
    shortEn:
      "Since 08/2020, Rennan has been General Coordinator and Tech Lead at Combogó UNICAP, leading multidisciplinary teams that delivered 20+ serious games, VR/AR, and gamified software projects for public and private partners.",
    content:
      "Desde 08/2020, Rennan é Coordenador Geral e Líder Técnico da Combogó UNICAP (Agência de Soluções Interativas da Universidade Católica de Pernambuco). Lidera equipas multidisciplinares de programadores, artistas 2D/3D e game designers, tendo entregue mais de 20 projetos de jogos sérios, Realidade Virtual e Realidade Aumentada, fotogrametria 3D e software gamificado para parceiros públicos e privados como Prefeitura do Recife, SEBRAE, Hospital de Câncer de Pernambuco (HCP), Fundo Brasil e ONGs. Também gere ciclos ágeis (Scrum/Kanban) e captação de bolsas de P&D (PIBIC/FACEPE)."
  },
  {
    id: "experience_quark",
    title: "Startup Happen / Plataforma Quark",
    tags: [
      "quark", "happen", "startup", "gamificacao", "gamification", "soft skills", "mit",
      "mit tech review", "latam", "govtech", "summit", "2025", "50 mil", "50000", "50,000",
      "usuarios", "utilizadores", "users", "porto digital", "edtech", "premio", "premios"
    ],
    shortPt:
      "Entre 2022 e 2024, Rennan atuou como Game Designer e Especialista em Gamificação na Plataforma Quark (Startup Happen), que impactou mais de 50.000 utilizadores e foi premiada pelo MIT Tech Review LATAM e GovTech Summit 2025.",
    shortEn:
      "From 2022 to 2024, Rennan worked as Game Designer and Gamification Specialist on Plataforma Quark (Startup Happen), reaching 50,000+ users and winning MIT Tech Review LATAM and GovTech Summit 2025 awards.",
    content:
      "Entre 2022 e 2024, Rennan atuou como Game Designer e Especialista em Gamificação (contratado PJ) na Startup Happen / Plataforma Quark (ecossistema Porto Digital, Recife). Foi responsável pela conceção das mecânicas de gamificação, arquitetura de UI/UX, prototipagem interativa e validação de usabilidade da plataforma voltada ao desenvolvimento de soft skills em jovens. A plataforma impactou mais de 50.000 estudantes/utilizadores e foi premiada pelo MIT Tech Review LATAM e pelo GovTech Summit 2025 (https://www.plataformaquark.com/pt)."
  },
  {
    id: "experience_teaching",
    title: "Docência Universitária & Ensino Superior",
    tags: [
      "professor", "docente", "docencia", "ensino", "teaching", "lecturer", "unicap",
      "ciencia da computacao", "jogos digitais", "sistemas para internet", "nde",
      "ifpe", "esm", "fama", "pos-graduacao", "disciplinas", "aulas", "leciona"
    ],
    shortPt:
      "Desde 08/2019, Rennan é Professor Assistente I e Investigador na UNICAP (Ciência da Computação, Jogos Digitais e Sistemas para Internet), lecionando Game Design, Engenharia de Software, Unity/C# e Programação Web.",
    shortEn:
      "Since 08/2019, Rennan has been an Assistant Professor and Researcher at UNICAP, teaching Game Design, Software Engineering, Unity/C#, and Web Programming across Computer Science and Digital Games programs.",
    content:
      "Desde 08/2019, Rennan é Professor Assistente I e Investigador na Universidade Católica de Pernambuco (UNICAP), lecionando nos cursos de Ciência da Computação, Jogos Digitais e Sistemas para Internet disciplinas como Game Design, Level Design, Engenharia de Software, Programação para Jogos 2D/3D (C, C#, Unity), Programação Web, Programação Estruturada, Design de Interação e Análise de Interfaces. É membro do Núcleo Docente Estruturante (NDE). Em 2018, lecionou Projeto e Design de Interfaces para Web no IFPE e Marketing para Games na Pós-Graduação da ESM/FAMA."
  },
  {
    id: "skills_gamedev_languages",
    title: "Skills em Game Design, Engines & Linguagens",
    tags: [
      "skills", "competencias", "habilidades", "stack", "tecnologias", "game design",
      "level design", "gamificacao", "unity", "godot", "unreal", "c#", "csharp", "c++",
      "cpp", "javascript", "typescript", "swift", "lua", "python", "linguagens", "languages",
      "engines", "vr", "ar", "realidade virtual", "realidade aumentada"
    ],
    shortPt:
      "As principais competências do Rennan em Game Dev e linguagens são Game Design (100%), C# (100%), Unity 2D/3D com VR e AR (95%), Gamificação (95%), C (92%), JavaScript (90%), TypeScript (86%), C++, Swift, Lua e Python.",
    shortEn:
      "Rennan's core Game Dev and programming skills include Game Design (100%), C# (100%), Unity 2D/3D with VR & AR (95%), Gamification (95%), C (92%), JavaScript (90%), TypeScript (86%), C++, Swift, Lua, and Python.",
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
      "flutter", "electron", "git", "github", "gitlab", "vscode", "android studio", "xcode",
      "banco", "dados", "database"
    ],
    shortPt:
      "Em Web, Mobile e Backend, Rennan domina Google Firebase & Firestore (100%), HTML5 (95%), CSS3 (92%), React (88%), Supabase (88%), PostgreSQL (88%), SQLite (86%), AWS (82%), SwiftUI, Flutter e Electron.",
    shortEn:
      "Across Web, Mobile, and Backend, Rennan works with Google Firebase & Firestore (100%), HTML5 (95%), CSS3 (92%), React (88%), Supabase (88%), PostgreSQL (88%), SQLite (86%), AWS (82%), SwiftUI, Flutter, and Electron.",
    content:
      "Competências de Rennan em Web, Mobile, Backend e Bases de Dados: Google Firebase & Firestore (100% — expertise principal), HTML5 (95%), CSS3 (92%), React (88%), Supabase (88%), PostgreSQL (88%), SQLite (86%), AWS Services (82%), SwiftUI (82%), Flutter (80%) e Electron (80%). Ferramentas e versionamento: Git, GitHub, GitLab, VS Code, Android Studio, Xcode e Back4App."
  },
  {
    id: "skills_ai_ux",
    title: "Skills em IA Generativa, RAG & Design UI/UX",
    tags: [
      "ia", "ai", "inteligencia artificial", "rag", "llm", "gemini", "openai", "api",
      "tokens", "otimizacao", "agents", "agentes", "regras", "guardrails",
      "seguranca", "security", "chatbots", "claude", "codex", "dots", "antigravity",
      "cursor", "ui", "ux", "figma", "design thinking", "heuristicas", "usabilidade",
      "testes", "validacao", "ux research", "acessibilidade", "wcag",
      "photoshop", "illustrator"
    ],
    shortPt:
      "Em IA Generativa, Rennan domina RAG & APIs LLM (100%), Otimização de Tokens (100%), AI Agents/Skills (95%), Chatbots (95%) e Guardrails (92%). Em UI/UX, destaca-se em Design Thinking (100%), Heurísticas e Testes de Usabilidade (100%), Figma (94%) e Acessibilidade WCAG (90%).",
    shortEn:
      "In Generative AI, Rennan specializes in RAG & LLM APIs (100%), Token Optimization (100%), AI Agents & Skills (95%), Chatbots (95%), and AI Guardrails (92%). In UI/UX, his strengths include Design Thinking (100%), Usability Heuristics & Testing (100%), Figma (94%), and WCAG Accessibility (90%).",
    content:
      "Competências de Rennan em IA Generativa e UI/UX: RAG & APIs LLM (Google AI Studio / OpenAI) (100%), Otimização de Tokens (100%), AI Agents, Skills & Regras (95%), Chatbots & Assistentes Conversacionais (95%), Claude Code, OpenAI (Codex, Dots), Google Antigravity e Cursor (95%), Segurança em IA & Guardrails (92%). Em Design UI/UX & Produto: Design Thinking (100%), Heurísticas de Usabilidade (100%), Testes de Usabilidade & Validação (100%), Figma (94%), Pesquisa com Utilizadores/Usuários (94%), Boas Práticas de Design & Sistemas Visuais (92%), Acessibilidade WCAG (90%), Adobe Photoshop e Illustrator (89%)."
  },
  {
    id: "projects_edtech_ai",
    title: "Projetos EdTech & IA (Takuna, Eduquex, Code Leveler, ComboBoy)",
    tags: [
      "projetos", "projects", "takuna", "lua", "cozy", "rpg", "eduquex", "escola",
      "code leveler", "codeleveler", "comboboy", "chatbot", "rag", "vercel",
      "edtech", "kidslearncode", "plataforma", "plataformas"
    ],
    shortPt:
      "Entre os principais projetos EdTech e IA do Rennan (2026) estão o Takuna (cozy RPG web para ensinar Lua), Eduquex (plataforma escolar), Code Leveler (RPG web para C e C# em Unity) e ComboBoy Researcher (assistente RAG para Unity/C#).",
    shortEn:
      "Rennan's featured 2026 EdTech and AI projects include Takuna (cozy RPG web app teaching Lua), Eduquex (K-8 educational platform), Code Leveler (gamified C/C# for Unity platform), and ComboBoy Researcher (RAG assistant for Unity/C#).",
    content:
      "Projetos web de EdTech e IA desenvolvidos por Rennan (2026): (1) Takuna (https://takuna.com.br) — plataforma web em formato cozy RPG para ensino da linguagem Lua; atuação como Desenvolvedor Full-Stack e Game Designer. (2) Eduquex (https://eduquex.com.br) — plataforma educacional para escolas, professores e estudantes do ensino básico/fundamental (Matemática, História, Línguas, Geografia e Ciências); atuação como Game Designer e UI/UX Designer. (3) Code Leveler (https://codeleveler.vercel.app) — plataforma web gamificada em formato RPG para ensino de C e C# voltado à Unity, adotada em turmas da UNICAP; atuação como Desenvolvedor Full-Stack e Game Designer. (4) ComboBoy Researcher (https://comboboy.vercel.app) — assistente web com RAG e Google AI Studio API para apoio ao desenvolvimento em Unity e C#; atuação como Desenvolvedor Full-Stack."
  },
  {
    id: "projects_games_web",
    title: "O Resgate de Fárya & Portais Web",
    tags: [
      "farya", "resgate", "sbgames", "premios", "awards", "android", "jogo", "game",
      "viu cine", "jogos digitais", "cooperativa", "caronas", "boleias", "itch", "site", "portal"
    ],
    shortPt:
      "Rennan foi Programador e Gestor do Projeto em O Resgate de Fárya (vencedor de 4 prémios no SBGames 2023) e desenvolveu de ponta a ponta os portais de Jogos Digitais UNICAP, Combogó UNICAP e o template web Cooperativa.",
    shortEn:
      "Rennan served as Programmer and Project Manager on O Resgate de Fárya (4 awards at SBGames 2023) and built the UNICAP Digital Games portal, Combogó UNICAP portal, and Cooperativa web template.",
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
    shortPt:
      "No GitHub (github.com/rennan101us), Rennan mantém projetos open-source como o nxnative_Launcher (UI nativa em SwiftUI para macOS/iOS/Android), o Cerberus-Launcher (TypeScript) e o código deste portfólio.",
    shortEn:
      "On GitHub (github.com/rennan101us), Rennan publishes open-source projects including nxnative_Launcher (native SwiftUI launcher UI for macOS/iOS/Android), Cerberus-Launcher (TypeScript), and this portfolio.",
    content:
      "Repositórios públicos no GitHub de Rennan (https://github.com/rennan101us): (1) nxnative_Launcher — interface gráfica nativa em SwiftUI (Apple Liquid Glass) para macOS Apple Silicon, iOS/iPadOS e Android, desacoplada do runtime C++ upstream; Rennan atuou como Desenvolvedor Front-End e Designer. (2) Cerberus-Launcher — game launcher e gestor de biblioteca open-source em TypeScript com suporte a macOS Apple Silicon e plugins. (3) KidsLearnCode (Takuna) e este próprio repositório de portfólio (rennan101us/portfolio)."
  },
  {
    id: "inpi_software_ip",
    title: "Registos de Software no INPI (Fonoli & GameFisio)",
    tags: [
      "inpi", "patente", "registo", "registro", "propriedade intelectual", "ip",
      "fonoli", "alfabetizacao", "fonemas", "silabas", "gamefisio", "fisioterapia",
      "reabilitacao", "saude", "health", "windows"
    ],
    shortPt:
      "Rennan possui dois softwares Windows registados no INPI como Gestor de Projeto: Fonoli (alfabetização infantil, Reg. 512026002308-4) e GameFisio (reabilitação fisioterapêutica em Realidade Aumentada, Reg. 512026002383-1).",
    shortEn:
      "Rennan holds two official INPI Windows software registrations as Project Manager: Fonoli (childhood literacy, Reg. 512026002308-4) and GameFisio (Augmented Reality physiotherapy rehabilitation, Reg. 512026002383-1).",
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
    shortPt:
      "Rennan tem artigos científicos publicados na Springer LNCS e no SBGames, atuou como palestrante na Campus Party Nordeste e jurado na EDUCA-PE Game Jam, e mantém perfis públicos no Lattes, CiênciaVitae e ORCID.",
    shortEn:
      "Rennan has peer-reviewed publications in Springer LNCS and SBGames, spoke at Campus Party Nordeste, served as a jury member at EDUCA-PE Game Jam, and maintains public Lattes, CiênciaVitae, and ORCID profiles.",
    content:
      "Produção científica e participação na comunidade: Rennan possui artigos científicos revisados por pares publicados na Springer LNCS (incluindo trabalhos sobre jogos sérios, gamificação e ensino como Doctor Who: Legacy, Digital Game for Teaching and Learning e A Novel Serious Game for Supply Chains), além de trabalhos nos anais do SBGames. Atuou como palestrante na Campus Party Nordeste/Recife e jurado na EDUCA-PE Game Jam. Perfis académicos públicos: Lattes (https://busca-cv-lattes.cnpq.br/curriculo/1916664448861686), CiênciaVitae (https://www.cienciavitae.pt/portal/FE10-4A74-6F1F) e ORCID (https://orcid.org/0000-0001-9366-5877)."
  },
  {
    id: "languages_methodologies",
    title: "Idiomas & Metodologias de Trabalho",
    tags: [
      "idiomas", "languages", "ingles", "english", "portugues", "portuguese", "c1", "b2",
      "cambridge", "scrum", "kanban", "smart", "metodologias", "agil", "agile", "playtesting"
    ],
    shortPt:
      "Rennan é falante nativo de Português (PT-PT/PT-BR) e possui Inglês Avançado (C1 Leitura, Escrita e Compreensão Oral; B2 Conversação — Cambridge). Trabalha com Scrum, Kanban, metas SMART e Playtesting contínuo.",
    shortEn:
      "Rennan is a native Portuguese speaker (PT-PT/PT-BR) with Advanced English (C1 Reading, Writing & Listening; B2 Speaking — Cambridge). He works with Scrum, Kanban, SMART goals, and continuous playtesting.",
    content:
      "Idiomas: Português (Nativo, PT-PT e PT-BR) e Inglês Avançado (C1 em Leitura, Escrita e Compreensão Oral; B2 em Conversação — Certificação Upper Intermediate Cultura Inglesa / Cambridge). Metodologias de trabalho: Scrum, Kanban, Metas SMART, Playtesting contínuo e Aprendizagem Baseada em Jogos."
  }
];

module.exports = { KNOWLEDGE_CHUNKS };
