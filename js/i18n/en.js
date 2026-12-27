window.PORTFOLIO_LOCALES = window.PORTFOLIO_LOCALES || {};

window.PORTFOLIO_LOCALES["en"] = {
  meta: {
    langAttr: "en",
    title: "Rennan Raffaele, PhD — Software Engineer | Full-Stack, AI & Unity/XR",
    description:
      "Portfolio of Rennan Cavalcante Raffaele, PhD: Full-Stack Software Engineer, AI Engineering, Unity/XR, and Technical Leadership. Open to Portugal relocation and EU Remote."
  },
  nav: {
    projects: "Projects",
    experience: "Experience",
    stack: "Stack & Methods",
    contact: "Contact"
  },
  hero: {
    role: "Software Engineer — Full-Stack, AI Engineering & Unity / XR",
    bio: "PhD in Cognitive Psychology (officially recognized in Portugal by DGES — EQF 8) and MSc in Digital Games Design and Development from UBI (Covilhã, Portugal). 7+ years leading multidisciplinary teams and building full-stack web applications, generative AI tools, award-winning games, and XR solutions.",
    availability: "Recife, Brazil · Open to relocation to Portugal (Tech Visa / D3) or EU Remote",
    ctaProjects: "Explore projects",
    ctaCv: "Download Resume (EN)",
    cvHref: "assets/docs/CV_Rennan_Raffaele_EN_Tech_ATS.docx",
    metrics: [
      { value: "7+ yrs", label: "Engineering, Games & Leadership" },
      { value: "20+", label: "Projects delivered (Combogó UNICAP)" },
      { value: "50,000+", label: "Users impacted (Quark)" },
      { value: "2", label: "INPI software registrations" }
    ]
  },
  sections: {
    projects: {
      title: "Selected Projects",
      subtitle: "Web applications, AI tooling, award-winning games, and registered software IP.",
      filters: {
        all: "All",
        fullstack: "Full-Stack & AI",
        games: "Games & XR",
        product: "Product & UI/UX",
        ip: "Software IP (INPI)"
      },
      labels: {
        role: "Role",
        stack: "Stack",
        methodology: "Methodology",
        details: "Details",
        visit: "Visit",
        close: "Close",
        overview: "Overview",
        deliverables: "Key Deliverables",
        links: "Project Links"
      }
    },
    experience: {
      title: "Experience & Education",
      subtitle: "Track record across technical leadership, product development, and higher education.",
      workTitle: "Professional Experience",
      eduTitle: "Education & Recognition"
    },
    stack: {
      title: "Technical Stack & Methodologies",
      subtitle: "Technologies, tooling, and engineering practices applied in production."
    },
    contact: {
      title: "Contact & Resumes",
      subtitle: "Open to Software Engineering (Full-Stack, AI, Unity/XR) and Technical Leadership roles in Portugal or EU remote.",
      emailLabel: "Direct email",
      cvPt: "Resume in Portuguese (.docx)",
      cvEn: "Resume in English (.docx)"
    }
  },
  projects: [
    {
      id: "takuna",
      year: "2026",
      title: "Takuna",
      categories: ["fullstack", "games"],
      role: "Full-Stack Developer",
      highlight: "Web App · Learning Lua",
      summary: "Gamified web application for learning the Lua programming language through an interactive cozy RPG.",
      stack: ["Full-Stack Web", "Lua", "JavaScript", "HTML5", "CSS3"],
      methodology: ["Educational Gamification", "Iterative Development"],
      highlights: [
        "End-to-end full-stack architecture and implementation of the web platform.",
        "Cozy RPG progression loop designed to lower the entry barrier to Lua programming.",
        "Zero-install browser-first delivery for instant classroom and self-paced access."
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
      highlight: "EdTech · K-8 Education",
      summary: "Educational web platform for schools, teachers, and elementary students covering Math, History, Languages, Geography, and Science.",
      stack: ["Figma", "UI/UX Design", "Game Design", "Prototyping"],
      methodology: ["User-Centered Design", "Gamification", "Cognitive Load Theory"],
      highlights: [
        "Multi-persona UI/UX architecture tailored for schools, teachers, and elementary students.",
        "Cross-subject progression and engagement systems grounded in cognitive psychology.",
        "Streamlined navigation flows minimizing cognitive friction for young learners."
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
      role: "Full-Stack Developer (end-to-end)",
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
      cover: null,
      gallery: [],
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
      summary: "Augmented Reality (AR) Windows application registered with INPI supporting physiotherapy rehabilitation exercises.",
      stack: ["Windows", "Augmented Reality (AR)", "Unity / C#"],
      methodology: ["Agile Delivery (Scrum/Kanban)", "Health Games & Accessibility"],
      highlights: [
        "Directed development of AR-assisted interactive physiotherapy routines.",
        "Officially registered as software intellectual property with INPI (Reg. 512026002383-1)."
      ],
      cover: null,
      gallery: [],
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
  stackGroups: [
    {
      category: "Programming Languages",
      items: "C#, C, C++, TypeScript, JavaScript, Python, Swift, Lua, HTML5, CSS3, JSON"
    },
    {
      category: "Frameworks & Game Engines",
      items: "React, Flutter, Electron, Tailwind CSS, Unity (2D/3D, XR/VR/AR, Unity 6.5), Godot, Unreal Engine, SwiftUI"
    },
    {
      category: "AI Engineering & Generative AI",
      items: "Google AI Studio / Gemini API, OpenAI API, RAG, AI Agents, Prompt & Context Engineering, Token Optimization, Claude Code, OpenAI (Codex, Dots), Google Antigravity, Cursor, Muse"
    },
    {
      category: "Backend, Cloud & Databases",
      items: "AWS Services, Google Firebase & Firestore, Supabase, Back4App, SQLite, MongoDB"
    },
    {
      category: "UI/UX, Design & Prototyping",
      items: "Figma (UI/UX & Prototyping), Adobe Photoshop, Adobe Illustrator, Procreate, Lovable, Google Stitch, Figcraft, Photocraft, Vectorcraft"
    },
    {
      category: "Methodologies, Tooling & Languages",
      items: "Scrum, Kanban, SMART Goals, Self-Determination Theory (SDT), Cognitive Load Theory, Git, GitHub, GitLab, VS Code, Android Studio, Xcode · Portuguese (Native), English (Advanced C1/B2 — Cambridge)"
    }
  ],
  footer: {
    copyright: "© 2026 Rennan Cavalcante Raffaele, PhD."
  }
};
