window.PORTFOLIO_LOCALES = window.PORTFOLIO_LOCALES || {};

window.PORTFOLIO_LOCALES["en"] = {
  meta: {
    langAttr: "en",
    title: "Rennan Portfolio",
    description:
      "Portfolio of Rennan Cavalcante Raffaele, PhD: Game Designer, Full-Stack Software Developer, Applied AI, Virtual Reality and Augmented Reality."
  },
  nav: {
    brand: "Rennan Portfolio",
    projects: "Projects",
    stack: "Skills",
    contact: "Contact",
    themeLight: "Switch to light mode",
    themeDark: "Switch to dark mode",
    whatsappLabel: "Send a message on WhatsApp",
    whatsappCta: "Send a message"
  },
  hero: {
    identityPrefix: "I am a",
    identities: ["Game Designer", "Full-Stack Dev", "AI Developer", "Researcher", "Tech Lead"],
    bio: "I am a Game Designer, Full-Stack Software Developer, and PhD in Cognitive Psychology (officially recognized in Portugal by DGES). For over 10 years, I have combined game design, software engineering, applied AI, and behavioral research to build digital products, from award-winning games and Virtual and Augmented Reality apps to scalable web and mobile platforms.",
    availability: "Recife, Brazil · Open to relocation to Portugal (Tech Visa / D3) or EU Remote",
    ctaCv: "Download Resume (PDF)",
    cvHref: "assets/docs/CV_Rennan_Raffaele_EN_Tech_ATS.pdf",
    metrics: [
      { value: "10+ yrs", label: "Game Design, Development & Leadership" },
      { value: "20+", label: "Projects delivered (Combogó UNICAP)" },
      { value: "50,000+", label: "Users impacted (Quark)" },
      { value: "2", label: "INPI software registrations" }
    ]
  },
  sections: {
    projects: {
      title: "Featured Projects",
      filters: {
        all: "All",
        games: "Game Design & VR/AR",
        fullstack: "Full-Stack & AI",
        product: "Product & UI/UX",
        ip: "Software IP (INPI)"
      },
      labels: {
        role: "Role",
        stack: "Stack",
        methodology: "Methodology",
        details: "Details",
        close: "Close",
        overview: "Overview",
        deliverables: "Key Deliverables",
        links: "Project Links"
      }
    },
    stack: {
      title: "Technical Skills",
      metaCards: [
        {
          title: "Methodologies",
          rows: [
            { label: "Agile Delivery", value: "Scrum & Kanban" },
            { label: "Planning", value: "SMART Goals" },
            { label: "Games & Learning", value: "Continuous Playtesting & Game-Based Learning" }
          ]
        },
        {
          title: "Tools & Versioning",
          rows: [
            { label: "Version Control", value: "Git, GitHub, GitLab" },
            { label: "IDEs", value: "VS Code, Android Studio, Xcode" },
            { label: "AI Design, Cloud & Prototyping", value: "Back4App, Lovable, Google Stitch, Muse, Figcraft, Photocraft, Vectorcraft" }
          ]
        },
        {
          title: "Languages",
          rows: [
            { label: "Native", value: "Portuguese", sub: "PT-PT / PT-BR" },
            { label: "Professional", value: "English (Advanced)", sub: "C1 Reading, Writing & Listening · B2 Speaking (Cambridge)" }
          ]
        }
      ]
    },
    academic: {
      title: "Academic Profile, Research & Extension",
      panels: [
        {
          title: "Academic Degrees & Recognition",
          meta: "PhD EQF 8 · DGES Portugal",
          entries: [
            {
              title: "PhD in Cognitive Psychology (EQF 8)",
              period: "2019 – 2023",
              org: "Universidade Federal de Pernambuco (UFPE), Brazil",
              desc: "Doctoral thesis on creative processes in interactive drama. CNPq Fellow. Officially recognized in Portugal by DGES (Reg. 120250024188, 2025)."
            },
            {
              title: "MSc in Digital Games Design and Development (EQF 7)",
              period: "2015 – 2017",
              org: "Universidade da Beira Interior (UBI), Covilhã, Portugal",
              desc: "Grade: 16/20. Thesis on Virtual Reality Immersive User Interfaces for First-Person Games."
            },
            {
              title: "BTech in Digital Games (EQF 6)",
              period: "2013 – 2015",
              org: "Universidade Católica de Pernambuco (UNICAP), Brazil",
              desc: "PIBIC/FACEPE Scientific Initiation Fellow."
            }
          ]
        },
        {
          title: "Research, Publications & Teaching",
          meta: "Springer LNCS · UNICAP",
          entries: [
            {
              title: "Assistant Professor I & Researcher",
              period: "08/2019 – Present",
              org: "Universidade Católica de Pernambuco (UNICAP) · Computer Science, Digital Games & Internet Systems",
              desc: "Teach Game Design, Level Design, Software Engineering, 2D/3D Game Programming (C, C#, Unity), Web Programming, and Interaction Design. Member of the Structuring Teaching Core (NDE)."
            },
            {
              title: "Peer-Reviewed Publications (Springer LNCS)",
              period: "Research",
              org: "Lecture Notes in Computer Science (Springer)",
              desc: "Published peer-reviewed papers on serious games, gamification, and education (Doctor Who: Legacy; Digital Game for Teaching and Learning; A Novel Serious Game for Supply Chains)."
            },
            {
              title: "Speaking & Tech Community",
              period: "Community",
              org: "Campus Party Nordeste · EDUCA-PE Game Jam",
              desc: "Speaker at Campus Party Nordeste/Recife and Jury Member at EDUCA-PE Game Jam."
            }
          ]
        },
        {
          title: "Extension Projects & Technology Transfer",
          meta: "20+ Deliveries · 2 INPI Registrations",
          entries: [
            {
              title: "General Coordinator & Tech Lead (Combogó UNICAP)",
              period: "08/2020 – Present",
              org: "Interactive Solutions Agency · UNICAP",
              desc: "Led multidisciplinary teams delivering 20+ projects in serious games, Virtual and Augmented Reality, 3D photogrammetry, and gamified software for Prefeitura do Recife, SEBRAE, Hospital de Câncer de Pernambuco (HCP), Fundo Brasil, and NGOs."
            },
            {
              title: "R&D Grants & Software Intellectual Property",
              period: "Applied R&D",
              org: "PIBIC / FACEPE · INPI",
              desc: "Managed scientific and innovation grants resulting in two Windows software registrations with INPI: Fonoli (childhood literacy, Reg. 512026002308-4) and GameFisio (Augmented Reality physiotherapy rehabilitation, Reg. 512026002383-1)."
            }
          ]
        }
      ]
    },
    contact: {
      title: "Contact",
      formTitle: "Send a message",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g., Game Design / Software Development opportunity",
      emailLabel: "Your email",
      emailPlaceholder: "name@company.com",
      messageLabel: "Message",
      messagePlaceholder: "Share role details, project scope, or how we can work together...",
      sendBtn: "Send message",
      sendingFeedback: "Sending message...",
      sentFeedback: "Message sent successfully to rennancrpt@gmail.com.",
      fallbackFeedback: "Opening your email client to send to rennancrpt@gmail.com.",
      channelsTitle: "Direct Channels"
    }
  },
  skillCategories: [
    {
      title: "Game Design & Game Engines",
      skills: [
        { name: "Game Design", level: 100 },
        { name: "Gamification", level: 95 },
        { name: "Level Design", level: 92 },
        { name: "Unity (2D/3D, Virtual Reality & Augmented Reality)", level: 95 },
        { name: "Godot", level: 80 },
        { name: "Unreal Engine", level: 75 }
      ]
    },
    {
      title: "Programming Languages",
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
      title: "Web, Mobile, Backend & Data",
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
      title: "Generative AI & AI Engineering",
      skills: [
        { name: "RAG & LLM APIs (Google AI Studio / OpenAI)", level: 100 },
        { name: "Token Optimization", level: 100 },
        { name: "AI Agents, Skills & Rules", level: 95 },
        { name: "Chatbots & Conversational Assistants", level: 95 },
        { name: "Claude Code, OpenAI (Codex, Dots), Antigravity & Cursor", level: 95 },
        { name: "AI Security & Guardrails", level: 92 }
      ]
    },
    {
      title: "UI/UX & Product Design",
      skills: [
        { name: "Design Thinking", level: 100 },
        { name: "Usability Heuristics", level: 100 },
        { name: "Usability Testing & Validation", level: 100 },
        { name: "Figma (UI/UX & Prototyping)", level: 94 },
        { name: "User Research (UX Research)", level: 94 },
        { name: "Design Best Practices & Visual Systems", level: 92 },
        { name: "Accessibility (WCAG)", level: 90 },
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
      role: "Full-Stack Developer & Game Designer",
      highlight: "Web App · Learning Lua",
      summary: "Gamified web application for learning the Lua programming language through an interactive cozy RPG.",
      stack: ["Full-Stack Web", "Lua", "JavaScript", "HTML5", "CSS3"],
      methodology: ["Educational Gamification", "Iterative Development"],
      highlights: [
        "End-to-end full-stack architecture and implementation of the web platform.",
        "Cozy RPG progression loop designed to lower the entry barrier to Lua programming.",
        "Zero-install browser-first delivery for instant classroom and self-paced access."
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
      highlight: "EdTech · K-8 Education",
      summary: "Educational web platform for schools, teachers, and elementary students covering Math, History, Languages, Geography, and Science.",
      stack: ["Figma", "UI/UX Design", "Game Design", "Prototyping"],
      methodology: ["User-Centered Design", "Gamification"],
      highlights: [
        "Multi-persona UI/UX architecture tailored for schools, teachers, and elementary students.",
        "Cross-subject progression and engagement systems.",
        "Streamlined navigation flows for classroom and home use."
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
      role: "Full-Stack Developer & Game Designer",
      highlight: "EdTech · C & C# for Unity",
      summary: "Gamified web platform for learning C and C# focused on Unity Engine, featuring RPG-style coding challenges.",
      stack: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "C", "C#", "Unity"],
      methodology: ["Game-Based Learning", "Gamification"],
      highlights: [
        "Built end-to-end across Front-End, Back-End, responsive Tailwind CSS UI, and instructional design.",
        "Structured learning bridge from C memory/pointers to object-oriented C# in Unity.",
        "Adopted in UNICAP university classes to support introductory programming courses."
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
      role: "Full-Stack Developer & Illustrator",
      highlight: "Generative AI · RAG",
      summary: "AI-powered web assistant leveraging RAG and Google AI Studio API to support Unity and C# game development.",
      stack: ["JavaScript", "RAG", "Google AI Studio / Gemini API", "SVG"],
      methodology: ["Prompt & Context Engineering", "Token Optimization"],
      highlights: [
        "Specialized RAG pipeline indexing Unity technical documentation and APIs.",
        "Original mascot character illustrated and vectorized as lightweight SVG.",
        "Fast, responsive web interface engineered end-to-end."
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
      role: "Game Designer & Gamification Specialist (Contract / Independent Contractor)",
      highlight: "50,000+ users · MIT Tech Review LATAM & GovTech Summit 2025",
      summary: "Corporate and educational gamification platform focused on soft-skills development for youth, built by Startup Happen.",
      stack: ["Figma", "UI/UX Design", "Gamification", "Interactive Prototyping"],
      methodology: ["Usability Testing", "Empirical Validation"],
      highlights: [
        "Architected gamification mechanics, UI/UX flows, and usability validation cycles with real student cohorts.",
        "Scaled to 50,000+ students and active users.",
        "Awarded by MIT Tech Review LATAM and GovTech Summit 2025."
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
      role: "Programmer & Project Manager",
      highlight: "4 Awards at SBGames 2023",
      summary: "2D Android digital game winner of 4 categories at SBGames 2023 (Best Game, Art, Narrative, and Video).",
      stack: ["Unity", "C#", "Android"],
      methodology: ["Scrum", "Weekly Playtesting"],
      highlights: [
        "Led an agile 6-person multidisciplinary team of programmers and artists.",
        "Decoupled component-oriented C# architecture in Unity for rapid iteration.",
        "Awarded across 4 categories at SBGames 2023."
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
      title: "Digital Games Degree (UNICAP)",
      categories: ["fullstack"],
      role: "Full-Stack Developer (end-to-end)",
      highlight: "Web · Institutional",
      summary: "End-to-end conception, development, and deployment of the institutional website for the Digital Games degree at UNICAP.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Information Architecture", "Responsive Design"],
      highlights: [
        "Institutional web portal showcasing curriculum, academic achievements, and student games.",
        "Continuous deployment on Vercel with fast loading and modular structure."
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
      role: "Full-Stack Developer (end-to-end)",
      highlight: "Web · Interactive Solutions Agency",
      summary: "End-to-end conception, development, and deployment of the institutional website for Combogó UNICAP, Interactive Solutions Agency.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Information Architecture", "Responsive Design"],
      highlights: [
        "Showcase of serious games, Virtual Reality, and Augmented Reality projects delivered with public and private partners.",
        "Responsive interface deployed on Vercel for institutional outreach."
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
      role: "Front-End Developer",
      highlight: "Web App · Mobility",
      summary: "Ridesharing web application template for shared mobility management.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Rapid Prototyping", "Mobile-First UI"],
      highlights: [
        "Interface architecture designed for fast ride-offering and booking flows.",
        "Responsive web deployment ready for mobility backend integration."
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
      role: "Front-End Developer & Designer",
      highlight: "Open-Source · macOS & iOS",
      summary: "Native SwiftUI graphical interface for macOS Apple Silicon and iOS, decoupled from the nxnative C++ runtime.",
      stack: ["Swift", "SwiftUI", "Xcode", "Apple Silicon"],
      methodology: ["Native Interface Design", "AI-Assisted Engineering"],
      highlights: [
        "Native SwiftUI interface engineered for responsiveness across macOS and iOS.",
        "Clean UI separation from the underlying C++ compilation layer."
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
      role: "Project Manager",
      highlight: "INPI Software Reg. 512026002308-4",
      summary: "Educational Windows application officially registered with INPI supporting childhood literacy (letters, phonemes, and syllables).",
      stack: ["Windows", "Unity", "C#"],
      methodology: ["Scrum", "Kanban", "Pedagogical Validation"],
      highlights: [
        "Managed multidisciplinary production and pedagogical validation for early literacy.",
        "Formally registered as software intellectual property with Brazil's INPI."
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
      role: "Project Manager",
      highlight: "INPI Software Reg. 512026002383-1",
      summary: "Augmented Reality Windows application registered with INPI supporting physiotherapy rehabilitation exercises.",
      stack: ["Windows", "Augmented Reality", "Unity", "C#"],
      methodology: ["Scrum", "Kanban", "Health Games"],
      highlights: [
        "Directed development of AR-assisted interactive physiotherapy routines.",
        "Officially registered as software intellectual property with INPI (Reg. 512026002383-1)."
      ],
      cover: null,
      gallery: [],
      links: []
    }
  ],
  chat: {
    fabLabel: "Ask about Rennan",
    title: "Rennan's Assistant",
    greeting:
      "Hello. I am Rennan Raffaele's assistant. How can I help with his background, projects, or availability?",
    placeholder: "Ask a question...",
    send: "Send",
    thinking: "Searching...",
    errorFallback:
      "Assistant temporarily unavailable. Please reach Rennan via the Contact form or WhatsApp.",
    starters: [
      "What is Rennan's experience in Game Design and Unity?",
      "What are his main AI and RAG projects?",
      "What is his availability for relocating to Portugal?"
    ]
  },
  whatsappModal: {
    title: "Open WhatsApp Web",
    message:
      "A new tab will open to WhatsApp Web to start a conversation with Rennan. Would you like to proceed?",
    continue: "Continue",
    close: "Close"
  },
  footer: {
    copyright: "© 2026 Rennan Cavalcante Raffaele."
  }
};
