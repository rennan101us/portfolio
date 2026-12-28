window.PORTFOLIO_LOCALES = window.PORTFOLIO_LOCALES || {};

window.PORTFOLIO_LOCALES["pt-PT"] = {
  meta: {
    langAttr: "pt-PT",
    title: "Rennan Portfólio",
    description:
      "Portfólio de Rennan Cavalcante Raffaele, PhD: Game Designer, Desenvolvedor de Software Full-Stack, IA Aplicada, Realidade Virtual e Realidade Aumentada."
  },
  nav: {
    brand: "Rennan Portfólio",
    projects: "Projetos",
    stack: "Skills",
    contact: "Contacto",
    themeLight: "Alternar para modo claro",
    themeDark: "Alternar para modo escuro",
    whatsappLabel: "Enviar mensagem pelo WhatsApp",
    whatsappCta: "Enviar mensagem"
  },
  hero: {
    identityPrefix: "Eu sou",
    identities: ["Game Designer", "Full-Stack Dev", "AI Developer", "Investigador", "Líder Técnico"],
    bio: "Sou Game Designer, Desenvolvedor de Software Full-Stack e Doutor em Psicologia Cognitiva (grau reconhecido em Portugal pela DGES). Há mais de 10 anos que uno design de jogos, engenharia de software, IA aplicada e investigação comportamental para criar produtos digitais, desde jogos premiados e aplicações em Realidade Virtual e Aumentada a plataformas web e mobile escaláveis.",
    availability: "Recife, Brasil · Disponível para relocalização para Portugal (Tech Visa / D3) ou Remoto UE",
    ctaCv: "Descarregar CV (PDF)",
    cvHref: "assets/docs/CV_Rennan_Raffaele_PT_Tech_ATS.pdf",
    metrics: [
      { value: "10+ anos", label: "Game Design, Desenvolvimento & Liderança" },
      { value: "20+", label: "Projetos entregues (Combogó UNICAP)" },
      { value: "50.000+", label: "Utilizadores alcançados (Quark)" },
      { value: "2", label: "Registos de software no INPI" }
    ]
  },
  sections: {
    projects: {
      title: "Projetos em Destaque",
      filters: {
        all: "Todos",
        games: "Game Design & VR/AR",
        fullstack: "Full-Stack & IA",
        product: "Produto & UI/UX",
        ip: "Propriedade Intelectual (INPI)"
      },
      labels: {
        role: "Função",
        stack: "Tecnologias",
        methodology: "Metodologia",
        details: "Detalhes",
        close: "Fechar",
        overview: "Enquadramento",
        deliverables: "Entregas & Destaques",
        links: "Ligações do Projeto"
      }
    },
    stack: {
      title: "Skills Técnicas",
      metaCards: [
        {
          title: "Metodologias",
          rows: [
            { label: "Gestão Ágil", value: "Scrum & Kanban" },
            { label: "Planeamento", value: "Metas SMART" },
            { label: "Jogos & Ensino", value: "Playtesting Contínuo & Aprendizagem Baseada em Jogos" }
          ]
        },
        {
          title: "Ferramentas & Versionamento",
          rows: [
            { label: "Versionamento", value: "Git, GitHub, GitLab" },
            { label: "IDEs", value: "VS Code, Android Studio, Xcode" },
            { label: "Prototipagem, Cloud & Design IA", value: "Back4App, Lovable, Google Stitch, Muse, Figcraft, Photocraft, Vectorcraft" }
          ]
        },
        {
          title: "Idiomas",
          rows: [
            { label: "Língua Materna", value: "Português", sub: "Nativo (PT-PT / PT-BR)" },
            { label: "Segunda Língua", value: "Inglês (Avançado)", sub: "C1 Leitura, Escrita e Compreensão Oral · B2 Conversação (Cambridge)" }
          ]
        }
      ]
    },
    academic: {
      title: "Perfil Académico, Investigação & Extensão",
      panels: [
        {
          title: "Formação Académica & Reconhecimento",
          meta: "PhD EQF 8 · DGES Portugal",
          entries: [
            {
              title: "Doutoramento em Psicologia Cognitiva (EQF 8)",
              period: "2019 – 2023",
              org: "Universidade Federal de Pernambuco (UFPE), Brasil",
              desc: "Tese sobre processos criativos em narrativas interativas. Bolseiro CNPq. Grau reconhecido em Portugal pela DGES (Reg. n.º 120250024188, 2025)."
            },
            {
              title: "Mestrado em Design e Desenvolvimento de Jogos Digitais (EQF 7)",
              period: "2015 – 2017",
              org: "Universidade da Beira Interior (UBI), Covilhã, Portugal",
              desc: "Classificação: 16 valores. Dissertação sobre Interfaces Imersivas de Realidade Virtual em jogos de primeira pessoa."
            },
            {
              title: "Licenciatura Tecnológica em Jogos Digitais (EQF 6)",
              period: "2013 – 2015",
              org: "Universidade Católica de Pernambuco (UNICAP), Brasil",
              desc: "Bolseiro de Iniciação Científica (PIBIC/FACEPE)."
            }
          ]
        },
        {
          title: "Investigação, Publicações & Docência",
          meta: "Springer LNCS · UNICAP",
          entries: [
            {
              title: "Professor Assistente I & Investigador",
              period: "08/2019 – Atual",
              org: "Universidade Católica de Pernambuco (UNICAP) · Ciência da Computação, Jogos Digitais e Sistemas para Internet",
              desc: "Docência em Game Design, Level Design, Engenharia de Software, Programação para Jogos 2D/3D (C, C#, Unity), Programação Web e Design de Interação. Membro do Núcleo Docente Estruturante (NDE)."
            },
            {
              title: "Publicações Científicas (Springer LNCS)",
              period: "Investigação",
              org: "Lecture Notes in Computer Science (Springer)",
              desc: "Artigos científicos publicados sobre jogos sérios, gamificação e ensino (Doctor Who: Legacy; Digital Game for Teaching and Learning; A Novel Serious Game for Supply Chains)."
            },
            {
              title: "Oratória & Eventos Tecnológicos",
              period: "Comunidade",
              org: "Campus Party Nordeste · EDUCA-PE Game Jam",
              desc: "Orador na Campus Party Nordeste/Recife e membro do júri na EDUCA-PE Game Jam."
            }
          ]
        },
        {
          title: "Projetos de Extensão & Transferência Tecnológica",
          meta: "20+ Entregas · 2 Registos INPI",
          entries: [
            {
              title: "Coordenador Geral & Líder Técnico (Combogó UNICAP)",
              period: "08/2020 – Atual",
              org: "Agência de Soluções Interativas · UNICAP",
              desc: "Liderança de equipas multidisciplinares na entrega de mais de 20 projetos de jogos sérios, Realidade Virtual e Aumentada, fotogrametria 3D e software gamificado para Prefeitura do Recife, SEBRAE, Hospital de Câncer de Pernambuco (HCP), Fundo Brasil e ONGs."
            },
            {
              title: "Captação de Bolsas & Propriedade Intelectual",
              period: "I&D Aplicada",
              org: "PIBIC / FACEPE · INPI",
              desc: "Gestão contínua de bolsas científicas e de inovação, resultando em dois softwares Windows registados no INPI: Fonoli (alfabetização infantil, Reg. 512026002308-4) e GameFisio (reabilitação em Realidade Aumentada, Reg. 512026002383-1)."
            }
          ]
        }
      ]
    },
    contact: {
      title: "Contacto",
      formTitle: "Enviar mensagem",
      subjectLabel: "Assunto",
      subjectPlaceholder: "Ex.: Oportunidade em Game Design / Desenvolvimento de Software",
      emailLabel: "O seu e-mail",
      emailPlaceholder: "nome@empresa.com",
      messageLabel: "Mensagem",
      messagePlaceholder: "Escreva a sua mensagem, detalhes da vaga ou proposta de projeto...",
      sendBtn: "Enviar mensagem",
      sendingFeedback: "A enviar mensagem...",
      sentFeedback: "Mensagem enviada com sucesso para rennancrpt@gmail.com.",
      fallbackFeedback: "A abrir o cliente de e-mail para enviar para rennancrpt@gmail.com.",
      channelsTitle: "Canais Diretos"
    }
  },
  skillCategories: [
    {
      title: "Game Design & Motores de Jogo",
      skills: [
        { name: "Game Design", level: 100 },
        { name: "Gamificação", level: 95 },
        { name: "Level Design", level: 92 },
        { name: "Unity (2D/3D, Realidade Virtual e Realidade Aumentada)", level: 95 },
        { name: "Godot", level: 80 },
        { name: "Unreal Engine", level: 75 }
      ]
    },
    {
      title: "Linguagens de Programação",
      skills: [
        { name: "C#", level: 100 },
        { name: "C", level: 92 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 86 },
        { name: "C++", level: 82 },
        { name: "Swift", level: 82 },
        { name: "Lua", level: 82 },
        { name: "Python", level: 80 }
      ]
    },
    {
      title: "Web, Mobile, Backend & Dados",
      skills: [
        { name: "Google Firebase & Firestore", level: 100 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 92 },
        { name: "React", level: 88 },
        { name: "Supabase", level: 88 },
        { name: "PostgreSQL", level: 88 },
        { name: "SQLite", level: 86 },
        { name: "AWS Services", level: 82 },
        { name: "SwiftUI", level: 82 },
        { name: "Flutter", level: 80 },
        { name: "Electron", level: 80 }
      ]
    },
    {
      title: "IA Generativa & AI Engineering",
      skills: [
        { name: "RAG & APIs LLM (Google AI Studio / OpenAI)", level: 100 },
        { name: "Otimização de Tokens", level: 100 },
        { name: "AI Agents, Skills & Regras", level: 95 },
        { name: "Chatbots & Assistentes Conversacionais", level: 95 },
        { name: "Claude Code, OpenAI (Codex, Dots), Antigravity & Cursor", level: 95 },
        { name: "Segurança em IA & Guardrails", level: 92 }
      ]
    },
    {
      title: "Design UI/UX & Produto",
      skills: [
        { name: "Design Thinking", level: 100 },
        { name: "Heurísticas de Usabilidade", level: 100 },
        { name: "Testes de Usabilidade & Validação", level: 100 },
        { name: "Figma (UI/UX & Prototipagem)", level: 94 },
        { name: "Pesquisa com Utilizadores (UX Research)", level: 94 },
        { name: "Boas Práticas de Design & Sistemas Visuais", level: 92 },
        { name: "Acessibilidade (WCAG)", level: 90 },
        { name: "Adobe Photoshop & Adobe Illustrator", level: 89 }
      ]
    }
  ],
  projects: [
    {
      id: "takuna",
      year: "2026",
      title: "Takuna",
      categories: ["fullstack", "games"],
      role: "Desenvolvedor Full-Stack & Game Designer",
      highlight: "Aplicação Web · Ensino de Lua",
      summary: "Plataforma web para ensino da linguagem de programação Lua através de um cozy RPG interativo.",
      stack: ["Web Full-Stack", "Lua", "JavaScript", "HTML5", "CSS3"],
      methodology: ["Gamificação Educacional", "Desenvolvimento Iterativo"],
      highlights: [
        "Conceção e desenvolvimento full-stack da plataforma web de ponta a ponta.",
        "Progressão gamificada em formato cozy RPG concebida para facilitar a aprendizagem de Lua.",
        "Arquitetura preparada para utilização imediata no browser, sem instalação."
      ],
      cover: "assets/img/projects/takuna-real.png",
      gallery: ["assets/img/projects/takuna-real.png"],
      links: [{ label: "takuna.com.br", url: "https://takuna.com.br" }]
    },
    {
      id: "eduquex",
      year: "2026",
      title: "Eduquex",
      categories: ["product", "games"],
      role: "Game Designer & UI/UX Designer",
      highlight: "EdTech · Ensino Básico",
      summary: "Plataforma web educacional para escolas, professores e alunos do ensino básico nas disciplinas de Matemática, História, Línguas, Geografia e Ciências.",
      stack: ["Figma", "UI/UX Design", "Game Design", "Prototipagem"],
      methodology: ["Design Centrado no Utilizador", "Gamificação"],
      highlights: [
        "Arquitetura de interface e experiência de utilização adaptada a escolas, docentes e crianças.",
        "Sistemas de motivação e progressão multidisciplinar alinhados ao ensino básico.",
        "Fluxos simplificados para utilização em contexto escolar e doméstico."
      ],
      cover: "assets/img/projects/eduquex-real.png",
      gallery: ["assets/img/projects/eduquex-real.png"],
      links: [{ label: "eduquex.com.br", url: "https://eduquex.com.br" }]
    },
    {
      id: "codeleveler",
      year: "2026",
      title: "Code Leveler",
      categories: ["fullstack", "games"],
      role: "Desenvolvedor Full-Stack & Game Designer",
      highlight: "EdTech · C & C# para Unity",
      summary: "Plataforma web gamificada para ensino prático de C e C# orientado à Unity Engine, com desafios táticos em formato RPG.",
      stack: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "C", "C#", "Unity"],
      methodology: ["Aprendizagem Baseada em Jogos", "Gamificação"],
      highlights: [
        "Desenvolvimento integral (Front-End, Back-End, interface responsiva em Tailwind CSS e desenho pedagógico).",
        "Transição estruturada entre gestão de memória/ponteiros em C e programação orientada a objetos em C# para Unity.",
        "Adotado em turmas universitárias da UNICAP como apoio à aprendizagem inicial de programação."
      ],
      cover: "assets/img/projects/codeleveler-landing.png",
      gallery: [
        "assets/img/projects/codeleveler-landing.png",
        "assets/img/projects/codeleveler-bosses.png",
        "assets/img/projects/codeleveler-dimensions.png",
        "assets/img/projects/codeleveler-battle.png"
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
      summary: "Assistente web educacional com RAG e Google AI Studio API para apoiar estudantes no desenvolvimento de jogos em Unity e C#.",
      stack: ["JavaScript", "RAG", "Google AI Studio / Gemini API", "SVG"],
      methodology: ["Prompt & Context Engineering", "Otimização de Tokens"],
      highlights: [
        "Integração de RAG focado em documentação técnica e APIs da Unity.",
        "Ilustração autoral da mascote vetorizada em SVG.",
        "Aplicação web leve e responsiva concebida de ponta a ponta."
      ],
      cover: "assets/img/projects/comboboy-chat.png",
      gallery: ["assets/img/projects/comboboy-chat.png"],
      links: [{ label: "comboboy.vercel.app", url: "https://comboboy.vercel.app" }]
    },
    {
      id: "quark",
      year: "2022–2024",
      title: "Plataforma Quark",
      categories: ["product", "games"],
      role: "Game Designer & Especialista em Gamificação (Recibos Verdes)",
      highlight: "50.000+ utilizadores · MIT Tech Review LATAM & GovTech Summit 2025",
      summary: "Plataforma de gamificação corporativa e educacional dedicada ao desenvolvimento de soft skills em jovens, desenvolvida pela Startup Happen.",
      stack: ["Figma", "UI/UX Design", "Gamificação", "Prototipagem Interativa"],
      methodology: ["Testes de Usabilidade", "Validação Empírica"],
      highlights: [
        "Conceção das mecânicas de gamificação, arquitetura UI/UX e testes de validação com utilizadores reais.",
        "Mais de 50.000 estudantes e utilizadores alcançados.",
        "Distinguida pelo MIT Tech Review LATAM e pelo GovTech Summit 2025."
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
      role: "Programador & Gestor de Projeto",
      highlight: "4 Prémios SBGames 2023",
      summary: "Jogo digital 2D para Android vencedor de 4 prémios no SBGames 2023 (Melhor Jogo, Arte, Narrativa e Vídeo).",
      stack: ["Unity", "C#", "Android"],
      methodology: ["Scrum", "Playtesting Semanal"],
      highlights: [
        "Gestão ágil de uma equipa multidisciplinar de 6 pessoas (programadores e artistas).",
        "Arquitetura orientada a componentes em C# com elevado desacoplamento.",
        "Premiado em 4 categorias no SBGames 2023."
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
      id: "unicap-jogos",
      year: "2026",
      title: "Jogos Digitais (UNICAP)",
      categories: ["fullstack"],
      role: "Desenvolvedor Full-Stack (ponta a ponta)",
      highlight: "Web · Institucional",
      summary: "Conceção, desenvolvimento e publicação do site institucional do curso de Jogos Digitais da Universidade Católica de Pernambuco.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Arquitetura de Informação", "Design Responsivo"],
      highlights: [
        "Portal institucional orientado à apresentação do curso, grade curricular e projetos académicos.",
        "Publicação contínua na Vercel com carregamento rápido e estrutura modular."
      ],
      cover: "assets/img/projects/unicap-jogos-real.png",
      gallery: ["assets/img/projects/unicap-jogos-real.png"],
      links: [{ label: "jogosdigitaisunicap.vercel.app", url: "https://jogosdigitaisunicap.vercel.app" }]
    },
    {
      id: "unicap-combogo",
      year: "2026",
      title: "Combogó (UNICAP)",
      categories: ["fullstack"],
      role: "Desenvolvedor Full-Stack (ponta a ponta)",
      highlight: "Web · Agência de Extensão",
      summary: "Conceção, desenvolvimento e publicação do site institucional do projeto de extensão Combogó UNICAP, Agência de Soluções Interativas.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Arquitetura de Informação", "Design Responsivo"],
      highlights: [
        "Vitrine institucional dos projetos de jogos sérios, Realidade Virtual e Aumentada desenvolvidos com parceiros públicos e privados.",
        "Interface responsiva publicada na Vercel para divulgação científica e institucional."
      ],
      cover: "assets/img/projects/combogo-real.png",
      gallery: ["assets/img/projects/combogo-real.png"],
      links: [{ label: "combogounicap.vercel.app", url: "https://combogounicap.vercel.app" }]
    },
    {
      id: "cooperativa",
      year: "2026",
      title: "Cooperativa",
      categories: ["fullstack", "product"],
      role: "Desenvolvedor Front-End",
      highlight: "Aplicação Web · Mobilidade",
      summary: "Aplicação web (template) para gestão de boleias e coordenação de mobilidade partilhada.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Prototipagem Rápida", "UI Mobile-First"],
      highlights: [
        "Arquitetura de interface orientada a fluxos rápidos de oferta e pedido de boleias.",
        "Publicação web responsiva preparada para integração com serviços de mobilidade."
      ],
      cover: "assets/img/projects/cooperativa-real.png",
      gallery: ["assets/img/projects/cooperativa-real.png"],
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
        "Desenvolvimento de interface nativa com foco em desempenho e coerência no ecossistema Apple.",
        "Separação clara entre a camada de UI em SwiftUI e o motor C++ subjacente."
      ],
      cover: "assets/img/projects/nxn-ui.gif",
      gallery: [
        "assets/img/projects/nxn-ui.gif",
        "assets/img/projects/nxn-features.gif"
      ],
      links: [{ label: "GitHub", url: "https://github.com/rennan101us/nxnative_Launcher" }]
    },
    {
      id: "fonoli",
      year: "2025",
      title: "Fonoli",
      categories: ["ip", "games"],
      role: "Gestor de Projeto",
      highlight: "Registo INPI n.º 512026002308-4",
      summary: "Aplicação Windows educacional com registo oficial de software no INPI para apoio à alfabetização infantil (letras, fonemas e sílabas).",
      stack: ["Windows", "Unity", "C#"],
      methodology: ["Scrum", "Kanban", "Validação Pedagógica"],
      highlights: [
        "Coordenação de equipa multidisciplinar e validação lúdica para literacia inicial.",
        "Propriedade intelectual registada formalmente no INPI."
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
      role: "Gestor de Projeto",
      highlight: "Registo INPI n.º 512026002383-1",
      summary: "Aplicação Windows em Realidade Aumentada para apoio à reabilitação através de movimentos fisioterapêuticos.",
      stack: ["Windows", "Realidade Aumentada", "Unity", "C#"],
      methodology: ["Scrum", "Kanban", "Health Games"],
      highlights: [
        "Gestão do desenvolvimento de exercícios terapêuticos interativos assistidos por Realidade Aumentada.",
        "Registo oficial de software no INPI (n.º 512026002383-1)."
      ],
      cover: null,
      gallery: [],
      links: []
    }
  ],
  chat: {
    fabLabel: "Perguntar sobre Rennan",
    title: "Assistente do Rennan",
    greeting:
      "Olá. Sou o assistente do Rennan Raffaele. Em que posso ajudar sobre o seu percurso, projetos ou disponibilidade?",
    placeholder: "Escreva a sua questão...",
    send: "Enviar",
    thinking: "A consultar...",
    errorFallback:
      "Assistente temporariamente indisponível. Contacte o Rennan pelo formulário ou pelo WhatsApp.",
    starters: [
      "Qual a experiência do Rennan em Game Design e Unity?",
      "Quais são os principais projetos com IA e RAG?",
      "Qual a disponibilidade para relocalização para Portugal?"
    ]
  },
  whatsappModal: {
    title: "Abrir WhatsApp Web",
    message:
      "Será aberta uma nova aba para o WhatsApp Web para iniciar conversa com o Rennan. Deseja prosseguir?",
    continue: "Continuar",
    close: "Fechar"
  },
  footer: {
    copyright: "© 2026 Rennan Cavalcante Raffaele."
  }
};
