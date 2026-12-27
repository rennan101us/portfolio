# Rennan Portfolio

Professional portfolio of **Rennan Cavalcante Raffaele, PhD** — Game Designer, Full-Stack Software Developer, Applied AI Specialist, and Researcher.

**Live Site:** https://rennan-raffaele-portfolio.vercel.app

## Highlights

- **Trilingual Architecture (`PT-PT`, `PT-BR`, `EN`):** Modular locale dictionaries (`js/i18n/`) with flag dropdown selector, URL parameter support (`?lang=pt-PT`, `?lang=pt-BR`, `?lang=en`), and automatic language-matched PDF resume downloads.
- **Time-Aware Dark & Light Themes:** Automatically opens in Light Mode during daytime (06:00–17:59) and Dark Mode at night (18:00–05:59), with a manual icon toggle persisted in `localStorage`.
- **Featured Projects & Real Media:** Filterable showcase of 12 real-world projects spanning Game Design, Full-Stack Web, Generative AI (RAG), Virtual/Augmented Reality, Open-Source SwiftUI, and INPI-registered software, complete with an interactive detail modal and gallery.
- **Technical Skills & Methodologies:** Five structured proficiency cards (Game Design & Engines, Programming Languages, Web/Mobile/Backend & Data, Generative AI, and UI/UX & Product Design) plus dedicated cards for Methodologies, Tools & Versioning, and Languages.
- **Academic Profile, Research & Extension:** Collapsible accordion detailing PhD/MSc credentials (DGES Portugal EQF 8, UBI Covilhã), Springer LNCS publications, and Combogó UNICAP extension projects.
- **Direct Contact & SEO:** Direct email form, floating WhatsApp CTA, adaptive SVG links (LinkedIn, GitHub, ORCID, Lattes, CiênciaVitae), Open Graph metadata, and `schema.org/Person` JSON-LD.

## Project Structure

```text
.
├── index.html
├── vercel.json
├── css/
│   └── styles.css
├── js/
│   ├── portfolio.js
│   └── i18n/
│       ├── index.js
│       ├── pt-PT.js
│       ├── pt-BR.js
│       └── en.js
└── assets/
    ├── docs/
    │   ├── CV_Rennan_Raffaele_PT_Tech_ATS.pdf
    │   └── CV_Rennan_Raffaele_EN_Tech_ATS.pdf
    └── img/
        ├── avatar/
        └── projects/
```

## Local Development

Zero build step required. Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
