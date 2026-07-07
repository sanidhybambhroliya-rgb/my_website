# CCC Portfolio — Sanidhhy

A static, framework-free portfolio site documenting my CCC (Course on
Computer Concepts) certification journey — modules completed, practicals,
project gallery, certificates, and a contact page.

Theme: **"Certified Weave"** — a govt-certificate look (seals, stamps,
formal structure) crossed with a hand-loom textile motif from Surat
(indigo + saffron woven skill bars, a loom-grid canvas background).

## Tech

- Plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step.
- Fonts loaded from Google Fonts: Fraunces (display), Work Sans (body),
  JetBrains Mono (labels/code).
- Open with the VS Code **Live Server** extension for the best experience
  (typing effect, canvas background, and scroll reveals all need a real
  server context to load fonts/assets correctly — though a plain double
  click on `index.html` also works).

## Folder structure

```
CCC-PORTFOLIO/
├── index.html              → homepage (hero, skills, featured project)
├── css/
│   ├── style.css           → design tokens + all component styles
│   ├── responsive.css      → mobile breakpoints
│   └── animation.css       → keyframes + reduced-motion handling
├── js/
│   ├── script.js           → nav, scroll reveal, tabs, gallery filter, form
│   ├── typing.js           → hero typewriter effect
│   └── particles.js        → canvas loom-grid background
├── assets/
│   ├── images/             → generated placeholder images
│   ├── icons/              → skill icon SVGs (html, css, js, python...)
│   └── fonts/              → empty — add local font files here if needed
├── pages/                  → about, modules, practical, gallery,
│                              certificates, contact, project
├── documents/              → placeholder Resume/Certificate/Report PDFs
└── README.md
```

## What to personalize

1. **Images** — `assets/images/*` are generated placeholders in the theme
   colors. Swap in your real photo, project screenshots, and certificate
   scan, keeping the same file names so nothing breaks.
2. **Documents** — `documents/*.pdf` are placeholder PDFs. Replace them
   with your real Resume, CCC certificate, and project report.
3. **Contact info** — `pages/contact.html` has placeholder email, location,
   and GitHub — update with your real details.
4. **Copy** — timeline entries, module status tags, and project
   descriptions are written from what you've shared so far; edit freely
   as your work progresses.

## Notes on the design

- The **woven skill bars** (`.loom` / `.weft` in `style.css`) are the
  signature element — a two-tone diagonal weave that fills in when
  scrolled into view, tying your textile background into the CCC
  skill-tracking idea.
- The **hero canvas** (`particles.js`) draws a drifting grid of
  intersecting threads rather than generic floating dots, echoing the
  same motif.
- All motion respects `prefers-reduced-motion`.
