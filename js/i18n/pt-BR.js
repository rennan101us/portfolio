window.PORTFOLIO_LOCALES = window.PORTFOLIO_LOCALES || {};

window.PORTFOLIO_LOCALES["pt-BR"] = {
  meta: {
    langAttr: "pt-BR",
    title: "Rennan Raffaele, PhD — Engenheiro de Software | Full-Stack, IA & Unity/XR",
    description:
      "Portfólio de Rennan Cavalcante Raffaele, PhD: Engenheiro de Software Full-Stack, IA Aplicada, Unity/XR e Liderança Técnica. Disponível para Portugal e Remoto UE."
  },
  nav: {
    projects: "Projetos",
    experience: "Experiência",
    stack: "Stack & Metodologias",
    contact: "Contato"
  },
  hero: {
    role: "Engenheiro de Software — Full-Stack, IA Aplicada & Unity / XR",
    bio: "Doutor em Psicologia Cognitiva (grau reconhecido em Portugal pela DGES — EQF 8) e Mestre em Jogos Digitais pela UBI (Portugal). Mais de 7 anos liderando equipes multidisciplinares e desenvolvendo aplicações web full-stack, plataformas com IA generativa, jogos premiados e soluções em Realidade Aumentada/Virtual.",
    availability: "Recife, Brasil · Disponível para relocalização para Portugal (Tech Visa / D3) ou Remoto UE",
    ctaProjects: "Explorar projetos",
    ctaCv: "Baixar Currículo (PT)",
    cvHref: "assets/docs/CV_Rennan_Raffaele_PT_Tech_ATS.docx",
    metrics: [
      { value: "7+ anos", label: "Engenharia, Games & Liderança" },
      { value: "20+", label: "Projetos entregues (Combogó UNICAP)" },
      { value: "50.000+", label: "Usuários impactados (Quark)" },
      { value: "2", label: "Registros de software no INPI" }
    ]
  },
  sections: {
    projects: {
      title: "Projetos Selecionados",
      subtitle: "Sistemas web, ferramentas com IA, jogos premiados e registros de propriedade intelectual.",
      filters: {
        all: "Todos",
        fullstack: "Full-Stack & IA",
        games: "Games & XR",
        product: "Produto & UI/UX",
        ip: "Propriedade Intelectual (INPI)"
      },
      labels: {
        role: "Atuação",
        stack: "Stack",
        methodology: "Metodologia",
        details: "Detalhes",
        visit: "Acessar",
        close: "Fechar",
        overview: "Visão Geral",
        deliverables: "Entregas & Destaques",
        links: "Links do Projeto"
      }
    },
    experience: {
      title: "Experiência & Formação",
      subtitle: "Atuação profissional em liderança técnica, desenvolvimento de produtos e ensino superior.",
      workTitle: "Experiência Profissional",
      eduTitle: "Formação Acadêmica & Reconhecimentos"
    },
    stack: {
      title: "Stack Técnica & Metodologias",
      subtitle: "Tecnologias, ferramentas e frameworks aplicados em produção."
    },
    contact: {
      title: "Contato & Currículos",
      subtitle: "Aberto a posições de Engenharia de Software (Full-Stack, IA, Unity/XR) e Liderança Técnica em Portugal ou em regime remoto para a União Europeia.",
      emailLabel: "E-mail direto",
      cvPt: "Currículo em Português (.docx)",
      cvEn: "Currículo em Inglês (.docx)"
    }
  },
  projects: [
    {
      id: "takuna",
      year: "2026",
      title: "Takuna",
      categories: ["fullstack", "games"],
      role: "Desenvolvedor Full-Stack",
      highlight: "Web App · Ensino de Lua",
      summary: "Plataforma web para ensino da linguagem de programação Lua por meio de um cozy RPG interativo.",
      stack: ["Web Full-Stack", "Lua", "JavaScript", "HTML5", "CSS3"],
      methodology: ["Gamificação Educacional", "Desenvolvimento Iterativo"],
      highlights: [
        "Concepção e implementação full-stack da plataforma web do início ao fim.",
        "Progressão gamificada em formato cozy RPG para reduzir a curva de aprendizado em Lua.",
        "Arquitetura pensada para acesso imediato no navegador, sem necessidade de instalação."
      ],
      cover: null,
      gallery: [],
      links: [{ label: "takuna.com.br", url: "https://takuna.com.br" }]
    },
    {
      id: "eduquex",
      year: "2026",
      title: "Eduquex",
      categories: ["product", "games"],
      role: "Game Designer & UI/UX Designer",
      highlight: "EdTech · Ensino Fundamental",
      summary: "Plataforma web educacional voltada para escolas, professores e estudantes do ensino fundamental em Matemática, História, Línguas, Geografia e Ciências.",
      stack: ["Figma", "UI/UX Design", "Game Design", "Prototipagem"],
      methodology: ["Design Centrado no Usuário", "Gamificação", "Teoria da Carga Cognitiva"],
      highlights: [
        "Arquitetura de interface e experiência do usuário para múltiplos perfis (escolas, docentes e crianças).",
        "Sistemas de engajamento e progressão multidisciplinar alinhados ao ensino fundamental.",
        "Fluxos simplificados para reduzir atrito cognitivo em sala de aula e em casa."
      ],
      cover: null,
      gallery: [],
      links: [{ label: "eduquex.com.br", url: "https://eduquex.com.br" }]
    },
    {
      id: "codeleveler",
      year: "2026",
      title: "Code Leveler",
      categories: ["fullstack", "games"],
      role: "Desenvolvedor Full-Stack (ponta a ponta)",
      highlight: "EdTech · C & C# para Unity",
      summary: "Plataforma web gamificada para ensino prático de C e C# voltada à Unity Engine, com desafios táticos em formato RPG.",
      stack: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "C", "C# / Unity"],
      methodology: ["Aprendizagem Baseada em Jogos", "Teoria da Autodeterminação (SDT)"],
      highlights: [
        "Desenvolvimento completo (Front-End, Back-End, UI responsiva em Tailwind CSS e design didático).",
        "Ponte progressiva entre fundamentos de memória/ponteiros em C e orientação a objetos em C# para Unity.",
        "Adotado em turmas universitárias da UNICAP para apoiar o aprendizado inicial de programação."
      ],
      cover: "assets/img/projects/codeleveler-battle.png",
      gallery: [
        "assets/img/projects/codeleveler-battle.png",
        "assets/img/projects/codeleveler-csharp.png",
        "assets/img/projects/codeleveler-c.png",
        "assets/img/projects/codeleveler-map.jpg"
      ],
      links: [{ label: "codeleveler.vercel.app", url: "https://codeleveler.vercel.app" }]
    },
    {
      id: "comboboy",
      year: "2026",
      title: "ComboBoy Researcher",
      categories: ["fullstack"],
      role: "Desenvolvedor Full-Stack & Ilustrador",
      highlight: "IA Generativa · RAG",
      summary: "Chatbot web educacional com RAG e Google AI Studio API para apoiar estudantes no desenvolvimento de jogos em Unity 6.5 e C#.",
      stack: ["JavaScript", "RAG", "Google AI Studio / Gemini API", "SVG", "Procreate"],
      methodology: ["Prompt & Context Engineering", "Otimização de Tokens"],
      highlights: [
        "Integração de RAG especializado nas APIs e mudanças técnicas do Unity 6.5.",
        "Personagem mascote ilustrado originalmente no Procreate e vetorizado em SVG.",
        "Interface web leve e responsiva construída de ponta a ponta."
      ],
      cover: "assets/img/projects/comboboy.svg",
      gallery: ["assets/img/projects/comboboy.svg"],
      links: [{ label: "comboboy.vercel.app", url: "https://comboboy.vercel.app" }]
    },
    {
      id: "quark",
      year: "2022–2024",
      title: "Plataforma Quark",
      categories: ["product", "games"],
      role: "Game Designer & Especialista em Gamificação (PJ — Via Verde)",
      highlight: "50.000+ usuários · MIT Tech Review LATAM & GovTech Summit 2025",
      summary: "Plataforma de gamificação corporativa e educacional voltada ao desenvolvimento de soft skills para jovens, desenvolvida pela Startup Happen.",
      stack: ["Figma", "UI/UX Design", "Gamificação", "Prototipagem Interativa"],
      methodology: ["Teoria da Autodeterminação (SDT)", "Testes de Usabilidade", "Validação com Usuários"],
      highlights: [
        "Concepção das mecânicas de gamificação, arquitetura de UI/UX e ciclos de validação com turmas reais.",
        "Mais de 50.000 estudantes e usuários impactados.",
        "Reconhecida e premiada pelo MIT Tech Review LATAM e pelo GovTech Summit 2025."
      ],
      cover: "assets/img/projects/quark-1.png",
      gallery: [
        "assets/img/projects/quark-1.png",
        "assets/img/projects/quark-2.png",
        "assets/img/projects/quark-3.png"
      ],
      links: [{ label: "plataformaquark.com/pt", url: "https://www.plataformaquark.com/pt" }]
    },
    {
      id: "farya",
      year: "2022",
      title: "O Resgate de Fárya",
      categories: ["games"],
      role: "Programador & Gestor do Projeto",
      highlight: "4 Prêmios SBGames 2023",
      summary: "Jogo digital 2D para Android vencedor de 4 categorias no SBGames 2023 (Melhor Jogo, Arte, Narrativa e Vídeo).",
      stack: ["Unity Engine", "C#", "Android"],
      methodology: ["Scrum", "Playtesting Semanal", "Psicologia Cognitiva Aplicada"],
      highlights: [
        "Gestão ágil de equipe multidisciplinar de 6 pessoas (programadores e artistas).",
        "Arquitetura orientada a componentes em C# desacoplada para manutenção e balanceamento.",
        "Curva narrativa e ritmo de gameplay fundamentados em pesquisa de Psicologia Cognitiva."
      ],
      cover: "assets/img/projects/farya-1.png",
      gallery: [
        "assets/img/projects/farya-1.png",
        "assets/img/projects/farya-2.png",
        "assets/img/projects/farya-3.png"
      ],
      links: [{ label: "itch.io/o-resgate-de-farya", url: "https://oresgatedefarya.itch.io/o-resgate-de-farya" }]
    },
    {
      id: "unicap-portals",
      year: "2026",
      title: "Portais Institucionais — UNICAP",
      categories: ["fullstack"],
      role: "Desenvolvedor Full-Stack (ponta a ponta)",
      highlight: "Web · Institucional",
      summary: "Concepção, desenvolvimento e publicação dos sites institucionais do curso de Jogos Digitais e do projeto de extensão Combogó da UNICAP.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Arquitetura de Informação", "Design Responsivo"],
      highlights: [
        "Desenvolvimento completo de dois portais institucionais independentes com foco em clareza e desempenho.",
        "Publicação contínua na Vercel com organização modular para fácil manutenção acadêmica."
      ],
      cover: "assets/img/projects/combogo-logo.png",
      gallery: ["assets/img/projects/combogo-logo.png"],
      links: [
        { label: "jogosdigitaisunicap.vercel.app", url: "https://jogosdigitaisunicap.vercel.app" },
        { label: "combogounicap.vercel.app", url: "https://combogounicap.vercel.app" }
      ]
    },
    {
      id: "cooperativa",
      year: "2026",
      title: "Cooperativa",
      categories: ["fullstack", "product"],
      role: "Desenvolvedor Front-End",
      highlight: "Web App · Mobilidade",
      summary: "Aplicação web (template) para gestão de caronas e coordenação de rotas compartilhadas.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Prototipagem Rápida", "UI Mobile-First"],
      highlights: [
        "Arquitetura de interface voltada para fluxos rápidos de oferta e solicitação de caronas.",
        "Implantação web responsiva pronta para integração com backends de mobilidade."
      ],
      cover: null,
      gallery: [],
      links: [{ label: "cooperativa-teste.vercel.app", url: "https://cooperativa-teste.vercel.app" }]
    },
    {
      id: "nxn-launcher",
      year: "2025",
      title: "NxN_launcher",
      categories: ["fullstack", "product"],
      role: "Desenvolvedor Front-End & Designer",
      highlight: "Open-Source · macOS & iOS",
      summary: "Interface gráfica nativa em SwiftUI para macOS Apple Silicon e iOS, desacoplada do runtime C++ do projeto nxnative.",
      stack: ["Swift", "SwiftUI", "Xcode", "Apple Silicon"],
      methodology: ["Design de Interface Nativa", "AI-Assisted Engineering"],
      highlights: [
        "Construção de interface nativa focada em fluidez e integração com o ecossistema Apple.",
        "Arquitetura de UI desacoplada da camada de compilação C++ subjacente."
      ],
      cover: "assets/img/projects/nxn-launcher-cleardark.png",
      gallery: [
        "assets/img/projects/nxn-launcher-cleardark.png",
        "assets/img/projects/nxn-launcher-icon.png"
      ],
      links: [{ label: "GitHub", url: "https://github.com/rennan101us" }]
    },
    {
      id: "fonoli",
      year: "2025",
      title: "Fonoli",
      categories: ["ip", "games"],
      role: "Gestor do Projeto",
      highlight: "Registro INPI nº 512026002308-4",
      summary: "Aplicação Windows educacional com registro de software no INPI para apoio à alfabetização infantil (letras, fonemas e sílabas).",
      stack: ["Windows", "Unity / C#", "Design Didático"],
      methodology: ["Gestão Ágil (Scrum/Kanban)", "Validação Pedagógica"],
      highlights: [
        "Coordenação de equipe multidisciplinar e validação lúdica voltada à alfabetização fonoaudiológica.",
        "Propriedade intelectual formalmente registrada no Instituto Nacional da Propriedade Industrial (INPI)."
      ],
      cover: null,
      gallery: [],
      links: []
    },
    {
      id: "gamefisio",
      year: "2025",
      title: "GameFisio",
      categories: ["ip", "games"],
      role: "Gestor do Projeto",
      highlight: "Registro INPI nº 512026002383-1",
      summary: "Aplicação Windows em Realidade Aumentada (RA) com registro no INPI para apoio à reabilitação por meio de movimentos fisioterapêuticos.",
      stack: ["Windows", "Realidade Aumentada (RA)", "Unity / C#"],
      methodology: ["Gestão Ágil (Scrum/Kanban)", "Health Games & Acessibilidade"],
      highlights: [
        "Gestão de desenvolvimento de exercícios terapêuticos interativos assistidos por Realidade Aumentada.",
        "Registro oficial de software no INPI (nº 512026002383-1)."
      ],
      cover: null,
      gallery: [],
      links: []
    }
  ],
  experience: [
    {
      period: "08/2020 – Atual",
      role: "Líder Técnico e Coordenador de Projetos (Soluções Interativas & XR)",
      org: "Combogó UNICAP — Agência de Soluções Interativas · Recife, Brasil",
      items: [
        "Liderança de equipes multidisciplinares (programadores, artistas 2D/3D e game designers) na entrega de mais de 20 projetos de jogos sérios, XR (VR/AR), fotogrametria 3D e software gamificado para Prefeitura do Recife, SEBRAE, Hospital de Câncer de Pernambuco (HCP) e ONGs.",
        "Gestão de ciclos ágeis (Scrum/Kanban), captação de bolsas de P&D (PIBIC/FACEPE) e cooperação acadêmico-empresarial.",
        "Gestão de dois softwares Windows registrados no INPI: Fonoli (educacional) e GameFisio (saúde/RA)."
      ]
    },
    {
      period: "2022 – 2024",
      role: "Game Designer & Especialista em Gamificação (Contratado PJ — Via Verde)",
      org: "Startup Happen / Plataforma Quark · Recife, Brasil",
      items: [
        "Concepção de mecânicas de gamificação, arquitetura de UI/UX, prototipagem interativa e validação de usabilidade na plataforma Quark (soft skills), atingindo mais de 50.000 usuários.",
        "Solução premiada pelo MIT Tech Review LATAM e pelo GovTech Summit 2025."
      ]
    },
    {
      period: "08/2019 – Atual",
      role: "Professor Assistente I & Pesquisador (Computação e Jogos Digitais)",
      org: "Universidade Católica de Pernambuco (UNICAP) · Recife, Brasil",
      items: [
        "Docência em Engenharia de Software, Programação Web, Programação para Jogos 2D/3D (C, C#, Unity), Programação Estruturada, Design de Interação, Análise de Interface e Game/Level Design.",
        "Membro do Núcleo Docente Estruturante (NDE), orientando projetos de desenvolvimento full-stack, IA aplicada e Unity/XR."
      ]
    },
    {
      period: "2018",
      role: "Professor de Pós-Graduação e Extensão",
      org: "ESM/FAMA & Instituto Federal de Pernambuco (IFPE) · Recife, Brasil",
      items: [
        "Docência em Projeto e Design de Interfaces para Web (IFPE) e Marketing para Games na Pós-Graduação (ESM/FAMA)."
      ]
    }
  ],
  education: [
    {
      period: "2019 – 2023",
      degree: "Doutorado em Psicologia Cognitiva (EQF 8)",
      institution: "Universidade Federal de Pernambuco (UFPE), Brasil",
      detail: "Reconhecido em Portugal pela DGES (Reg. nº 120250024188, 2025) · Bolsista CNPq."
    },
    {
      period: "2015 – 2017",
      degree: "Mestrado em Design e Desenvolvimento de Jogos Digitais (EQF 7)",
      institution: "Universidade da Beira Interior (UBI), Covilhã, Portugal",
      detail: "Classificação: 16 valores · Dissertação em Interfaces Imersivas de Realidade Virtual."
    },
    {
      period: "2013 – 2015",
      degree: "Graduação Tecnológica em Jogos Digitais (EQF 6)",
      institution: "Universidade Católica de Pernambuco (UNICAP), Brasil",
      detail: "Bolsista de Iniciação Científica (PIBIC/FACEPE)."
    },
    {
      period: "Publicações & Oratória",
      degree: "Springer LNCS · Campus Party Nordeste · EDUCA-PE Game Jam",
      institution: "Produção científica e participação em eventos de tecnologia",
      detail: "Artigos publicados na Springer LNCS (jogos sérios e educação), palestrante na Campus Party Nordeste e jurado na EDUCA-PE Game Jam."
    }
  ],
  stackGroups: [
    {
      category: "Linguagens de Programação",
      items: "C#, C, C++, TypeScript, JavaScript, Python, Swift, Lua, HTML5, CSS3, JSON"
    },
    {
      category: "Frameworks & Game Engines",
      items: "React, Flutter, Electron, Tailwind CSS, Unity (2D/3D, XR/VR/AR, Unity 6.5), Godot, Unreal Engine, SwiftUI"
    },
    {
      category: "IA Generativa & AI Engineering",
      items: "Google AI Studio / Gemini API, OpenAI API, RAG, Agentes de IA, Prompt & Context Engineering, Otimização de Tokens, Claude Code, OpenAI (Codex, Dots), Google Antigravity, Cursor, Muse"
    },
    {
      category: "Backend, Cloud & Bancos de Dados",
      items: "AWS Services, Google Firebase & Firestore, Supabase, Back4App, SQLite, MongoDB"
    },
    {
      category: "Design, Arte & UI/UX",
      items: "Figma (UI/UX e prototipagem), Adobe Photoshop, Adobe Illustrator, Procreate, Lovable, Google Stitch, Figcraft, Photocraft, Vectorcraft"
    },
    {
      category: "Metodologias, Ferramentas & Idiomas",
      items: "Scrum, Kanban, Metas SMART, Teoria da Autodeterminação (SDT), Carga Cognitiva, Git, GitHub, GitLab, VS Code, Android Studio, Xcode · Português (Nativo), Inglês (Avançado C1/B2 — Cambridge)"
    }
  ],
  footer: {
    copyright: "© 2026 Rennan Cavalcante Raffaele, PhD."
  }
};
