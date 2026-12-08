# Eunoia Ventures Private Limited — Corporate Website

Official multi-page corporate website for **Eunoia Ventures Private Limited**, parent company of the digital mental wellness platform **Cognize**, developed as a real-business web engineering project and hosted via **GitHub Pages**.

## Business Overview
- **Entity:** Eunoia Ventures Private Limited (Incorporated under the Companies Act, 2013, Uttar Pradesh, India)
- **Flagship Platform:** Cognize (Community-first digital mental wellness & AI-navigated support for young adults aged 18–25)
- **Statutory Scope:** Five chartered business verticals under e-MOA Clause 3(a) (Digital/Offline Wellness Delivery, AI & Psychometric Platforms, Consultancy & Mentorship, Institutional Workshops, and Digital Publishing)
- **Regulatory Alignment:** UGC HEI Well-Being Guidelines, NEP-2020, and DPDP Act 2023

## Repository & File Architecture
```text
├── index.html              # Executive Homepage & Multi-Horizon Operating Model
├── about.html              # Corporate Profile, e-MOA/e-AOA Governance & Compliance
├── services.html           # Filterable e-MOA Verticals, Cognize 5-Module Explorer & AI Safety Matrix
├── contact.html            # DPDP-Validated Institutional Inquiry Portal & FAQ Accordion
├── css/
│   └── styles.css          # Dedicated External Stylesheet (Design Tokens, Cards, Tables, Accessibility)
├── js/
│   ├── tailwind-config.js  # Custom Corporate Tailwind CSS Theme Configuration
│   └── main.js             # External Vanilla JS (Tabs, Filters, Explorer, Validation, Crisis Modal)
└── images/
    └── README-LOGO.txt     # Instructions to place official company logo as logo.png
```

## Tech Stack
- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<table>`, `<form>`, `<footer>`) with relative path routing (`./`).
- **Tailwind CSS (Play CDN + Custom Config):** Utility-first responsive layout system configured in `js/tailwind-config.js`.
- **Custom CSS (`css/styles.css`):** CSS custom properties (`:root`), architectural hero grid, tabular data formatting, and keyboard focus states.
- **Vanilla JavaScript (`js/main.js`):** Interactive horizon switcher, mandate category filter, Cognize module explorer, client-side form validation, FAQ accordion, mobile drawer, and persistent 24/7 Indian Crisis Support modal.

## Hosting on GitHub Pages
1. Upload all root files (`index.html`, `about.html`, `services.html`, `contact.html`, `README.md`) and folders (`css/`, `js/`, `images/`) directly to the root of a public GitHub repository.
2. Navigate to **Settings -> Pages -> Build and deployment -> Source: Deploy from a branch**.
3. Select **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
