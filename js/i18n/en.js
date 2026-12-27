window.PORTFOLIO_LOCALES = window.PORTFOLIO_LOCALES || {};

window.PORTFOLIO_LOCALES["en"] = {
  meta: {
    langAttr: "en",
    title: "Rennan Raffaele, PhD — Game Designer & Software Engineer | Full-Stack, AI & Unity/XR",
    description:
      "Portfolio of Rennan Cavalcante Raffaele, PhD: Game Designer, Full-Stack Software Engineer, AI Engineering, and Unity/XR. Open to Portugal relocation and EU Remote."
  },
  nav: {
    projects: "Projects",
    experience: "Experience",
    stack: "Skills & Methods",
    contact: "Contact",
    themeLight: "Light Mode",
    themeDark: "Dark Mode"
  },
  hero: {
    role: "Game Designer & Software Engineer — Full-Stack, AI & Unity / XR",
    bio: "PhD in Cognitive Psychology (officially recognized in Portugal by DGES — EQF 8) and MSc in Digital Games Design and Development from UBI (Covilhã, Portugal). 7+ years leading multidisciplinary teams building award-winning games, gamification systems, full-stack web applications, generative AI tools, and XR solutions.",
    availability: "Recife, Brazil · Open to relocation to Portugal (Tech Visa / D3) or EU Remote",
    ctaProjects: "Explore projects",
    ctaCv: "Download Resume (PDF)",
    cvHref: "assets/docs/CV_Rennan_Raffaele_EN_Tech_ATS.pdf",
    metrics: [
      { value: "7+ yrs", label: "Game Design, Engineering & Leadership" },
      { value: "20+", label: "Projects delivered (Combogó UNICAP)" },
      { value: "50,000+", label: "Users impacted (Quark)" },
      { value: "2", label: "INPI software registrations" }
    ]
  },
  sections: {
    projects: {
      title: "Selected Projects",
      subtitle: "Game design, full-stack web applications, AI tooling, award-winning games, and registered software IP.",
      filters: {
        all: "All",
        games: "Game Design & XR",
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
    experience: {
      title: "Experience & Education",
      subtitle: "Track record across game design, technical leadership, software engineering, and higher education.",
      workTitle: "Professional Experience",
      eduTitle: "Education & Recognition"
    },
    stack: {
      title: "Technical Skills & Methodologies",
      subtitle: "Hands-on proficiency across game engines, full-stack engineering, applied AI, and agile delivery.",
      methodsLabel: "Methodologies, Tooling & Languages",
      methodsText:
        "Scrum, Kanban, SMART Goals, Self-Determination Theory (SDT), Cognitive Load Theory, Playtesting, Git, GitHub, GitLab, VS Code, Android Studio, Xcode · Portuguese (Native), English (Advanced C1/B2 — Cambridge)"
    },
    contact: {
      title: "Contact & Resumes",
      subtitle: "Open to Game Designer, Software Engineer (Full-Stack, AI, Unity/XR), and Technical Leadership roles in Portugal or EU remote.",
      formTitle: "Send a direct message",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g., Game Design / Software Engineering opportunity",
      emailLabel: "Your email",
      emailPlaceholder: "name@company.com",
      messageLabel: "Message",
      messagePlaceholder: "Share role details, project scope, or how we can work together...",
      sendBtn: "Send message",
      sentFeedback: "Opening your email client with the message pre-filled for rennancrpt@gmail.com.",
      channelsTitle: "Direct Channels & PDF Resumes",
      cvPt: "Resume in Portuguese (PDF)",
      cvEn: "Resume in English (PDF)"
    }
  },
  skillCategories: [
    {
      title: "Game Design & Engines",
      skills: [
        { name: "Game Design & Level Design", level: 95 },
        { name: "Unity Engine (2D/3D, XR, 6.5)", level: 95 },
        { name: "Gamification & Cognitive Psychology", level: 95 },
        { name: "C# (.NET / Unity)", level: 92 },
        { name: "Godot Engine", level: 80 },
        { name: "Unreal Engine", level: 75 }
      ]
    },
    {
      title: "Full-Stack & Mobile",
      skills: [
        { name: "HTML5, CSS3 & Tailwind CSS", level: 95 },
        { name: "JavaScript & TypeScript", level: 90 },
        { name: "React", level: 88 },
        { name: "C & C++", level: 88 },
        { name: "Swift & SwiftUI", level: 82 },
        { name: "Flutter & Electron", level: 80 },
        { name: "Python & Lua", level: 82 }
      ]
    },
    {
      title: "Generative AI & AI Engineering",
      skills: [
        { name: "AI Agents, Prompt & Context Engineering", level: 95 },
        { name: "Claude Code, Codex, Dots, Antigravity & Cursor", level: 95 },
        { name: "RAG & LLM APIs (Gemini / OpenAI)", level: 92 },
        { name: "Token Optimization & Agentic Workflows", level: 90 },
        { name: "Muse & Google AI Studio", level: 88 }
      ]
    },
    {
      title: "Backend, Cloud & UI/UX Design",
      skills: [
        { name: "Figma (UI/UX & Prototyping)", level: 92 },
        { name: "Photoshop, Illustrator & Procreate", level: 90 },
        { name: "Firebase, Firestore & Supabase", level: 88 },
        { name: "SQLite, MongoDB & Back4App", level: 85 },
        { name: "AWS Services", level: 82 },
        { name: "Lovable, Google Stitch, Figcraft & Vectorcraft", level: 88 }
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
      cover: "assets/img/projects/takuna-cover.jpg",
      gallery: ["assets/img/projects/takuna-cover.jpg"],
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
      methodology: ["User-Centered Design", "Gamification", "Cognitive Load Theory"],
      highlights: [
        "Multi-persona UI/UX architecture tailored for schools, teachers, and elementary students.",
        "Cross-subject progression and engagement systems grounded in cognitive psychology.",
        "Streamlined navigation flows minimizing cognitive friction for young learners."
      ],
      cover: "assets/img/projects/eduquex-cover.jpg",
      gallery: ["assets/img/projects/eduquex-cover.jpg"],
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
      stack: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "C", "C# / Unity"],
      methodology: ["Game-Based Learning", "Self-Determination Theory (SDT)"],
      highlights: [
        "Built end-to-end across Front-End, Back-End, responsive Tailwind CSS UI, and instructional design.",
        "Structured learning bridge from C memory/pointers to object-oriented C# in Unity.",
        "Adopted in UNICAP university classes to support introductory programming courses."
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
      role: "Full-Stack Developer & Illustrator",
      highlight: "Generative AI · RAG",
      summary: "AI-powered web assistant leveraging RAG and Google AI Studio API to support Unity 6.5 and C# game development.",
      stack: ["JavaScript", "RAG", "Google AI Studio / Gemini API", "SVG", "Procreate"],
      methodology: ["Prompt & Context Engineering", "Token Optimization"],
      highlights: [
        "Specialized RAG pipeline indexing Unity 6.5 API changes and technical specifications.",
        "Original mascot character illustrated in Procreate and vectorized as lightweight SVG.",
        "Fast, responsive web interface engineered end-to-end."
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
      role: "Game Designer & Gamification Specialist (Contract — Via Verde)",
      highlight: "50,000+ users · MIT Tech Review LATAM & GovTech Summit 2025",
      summary: "Corporate and educational gamification platform focused on soft-skills development for youth, built by Startup Happen.",
      stack: ["Figma", "UI/UX Design", "Gamification", "Interactive Prototyping"],
      methodology: ["Self-Determination Theory (SDT)", "Usability Testing", "Empirical Validation"],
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
      stack: ["Unity Engine", "C#", "Android"],
      methodology: ["Scrum", "Weekly Playtesting", "Applied Cognitive Psychology"],
      highlights: [
        "Led an agile 6-person multidisciplinary team of programmers and artists.",
        "Decoupled component-oriented C# architecture in Unity for rapid iteration.",
        "Narrative pacing and player agency informed by PhD research in Cognitive Psychology."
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
      title: "UNICAP Institutional Portals",
      categories: ["fullstack"],
      role: "Full-Stack Developer (end-to-end)",
      highlight: "Web · Institutional",
      summary: "End-to-end conception, development, and deployment of institutional websites for the Digital Games degree and the Combogó extension agency.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Information Architecture", "Responsive Design"],
      highlights: [
        "Built and deployed two independent institutional portals focused on clarity and fast load times.",
        "Modular structure deployed on Vercel for low-friction academic maintenance."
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
      role: "Front-End Developer",
      highlight: "Web App · Mobility",
      summary: "Ridesharing web application template for shared mobility management.",
      stack: ["HTML5", "CSS3", "JavaScript", "Vercel"],
      methodology: ["Rapid Prototyping", "Mobile-First UI"],
      highlights: [
        "Interface architecture designed for fast ride-offering and booking flows.",
        "Responsive web deployment ready for mobility backend integration."
      ],
      cover: "assets/img/projects/cooperativa-cover.jpg",
      gallery: ["assets/img/projects/cooperativa-cover.jpg"],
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
      role: "Project Manager",
      highlight: "INPI Software Reg. 512026002308-4",
      summary: "Educational Windows application officially registered with INPI supporting childhood literacy (letters, phonemes, and syllables).",
      stack: ["Windows", "Unity / C#", "Instructional Design"],
      methodology: ["Agile Delivery (Scrum/Kanban)", "Pedagogical Validation"],
      highlights: [
        "Managed multidisciplinary production and pedagogical validation for early literacy.",
        "Formally registered as software intellectual property with Brazil's INPI."
      ],
      cover: "assets/img/projects/fonoli-cover.jpg",
      gallery: ["assets/img/projects/fonoli-cover.jpg"],
      links: []
    },
    {
      id: "gamefisio",
      year: "2025",
      title: "GameFisio",
      categories: ["ip", "games"],
      role: "Project Manager",
      highlight: "INPI Software Reg. 512026002383-1",
      summary: "Augmented Reality (AR) Windows application registered with INPI supporting physiotherapy rehabilitation exercises.",
      stack: ["Windows", "Augmented Reality (AR)", "Unity / C#"],
      methodology: ["Agile Delivery (Scrum/Kanban)", "Health Games & Accessibility"],
      highlights: [
        "Directed development of AR-assisted interactive physiotherapy routines.",
        "Officially registered as software intellectual property with INPI (Reg. 512026002383-1)."
      ],
      cover: "assets/img/projects/gamefisio-cover.jpg",
      gallery: ["assets/img/projects/gamefisio-cover.jpg"],
      links: []
    }
  ],
  experience: [
    {
      period: "08/2020 – Present",
      role: "Tech Lead & Project Coordinator (Interactive Solutions & XR)",
      org: "Combogó UNICAP — Interactive Solutions Agency · Recife, Brazil",
      items: [
        "Lead multidisciplinary teams (developers, 2D/3D artists, game designers) delivering 20+ projects in serious games, VR/AR (XR), 3D photogrammetry, and gamified software for public and private partners in Brazil (Prefeitura do Recife, SEBRAE, Hospital de Câncer de Pernambuco, NGOs).",
        "Manage agile delivery cycles (Scrum/Kanban), R&D grants (PIBIC/FACEPE), and industry-university partnerships.",
        "Managed two Windows software products officially registered with INPI: Fonoli (educational) and GameFisio (healthcare/AR)."
      ]
    },
    {
      period: "2022 – 2024",
      role: "Game Designer & Gamification Specialist (Contract — Via Verde)",
      org: "Startup Happen / Plataforma Quark · Recife, Brazil",
      items: [
        "Designed gamification mechanics, UI/UX architecture, interactive prototypes, and usability validation for the Quark soft-skills platform, reaching 50,000+ users.",
        "Product awarded by MIT Tech Review LATAM and GovTech Summit 2025."
      ]
    },
    {
      period: "08/2019 – Present",
      role: "Assistant Professor I & Researcher (Computer Science & Digital Games)",
      org: "Universidade Católica de Pernambuco (UNICAP) · Recife, Brazil",
      items: [
        "Teach Software Engineering, Web Programming, 2D/3D Game Programming (C, C#, Unity), Structured Programming, Interaction Design, Interface Analysis, and Game/Level Design.",
        "Member of the Structuring Teaching Core (NDE), mentoring full-stack, applied AI, and Unity/XR engineering capstone projects."
      ]
    },
    {
      period: "2018",
      role: "Postgraduate & Technical Lecturer",
      org: "ESM/FAMA & Instituto Federal de Pernambuco (IFPE) · Recife, Brazil",
      items: [
        "Taught Web Interface Design & Project (IFPE) and Marketing for Games in the Postgraduate Program (ESM/FAMA)."
      ]
    }
  ],
  education: [
    {
      period: "2019 – 2023",
      degree: "PhD in Cognitive Psychology (EQF 8)",
      institution: "Universidade Federal de Pernambuco (UFPE), Brazil",
      detail: "Officially recognized in Portugal by DGES (Reg. 120250024188, 2025) · CNPq Fellow."
    },
    {
      period: "2015 – 2017",
      degree: "MSc in Digital Games Design and Development (EQF 7)",
      institution: "Universidade da Beira Interior (UBI), Covilhã, Portugal",
      detail: "Grade: 16/20 · Thesis on VR Immersive User Interfaces."
    },
    {
      period: "2013 – 2015",
      degree: "BTech in Digital Games (EQF 6)",
      institution: "Universidade Católica de Pernambuco (UNICAP), Brazil",
      detail: "PIBIC/FACEPE Scientific Initiation Fellow."
    },
    {
      period: "Publications & Speaking",
      degree: "Springer LNCS · Campus Party Nordeste · EDUCA-PE Game Jam",
      institution: "Academic publishing and industry speaking",
      detail: "Peer-reviewed articles in Springer LNCS (serious games & education), Speaker at Campus Party Nordeste, and Jury Member at EDUCA-PE Game Jam."
    }
  ],
  footer: {
    copyright: "© 2026 Rennan Cavalcante Raffaele, PhD."
  }
};
