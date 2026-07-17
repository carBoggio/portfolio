# Carla Boggio — Portfolio Site Design

## Purpose

A single-page personal portfolio for Carla Boggio (Computer Engineering student
at Austral University) targeting international tech recruiters. Content in
English. Formal, modern, "tech" visual identity.

## Stack

Static HTML/CSS/JS, no build step, no framework, no dependencies. Deployed via
Vercel CLI, source pushed to `git@github.com:carBoggio/portfolio.git`.

## Visual Identity

- **Palette**: dark tech. Near-black navy background (`#0a0e17` base,
  `#0f1420` panels), off-white text (`#e8ecf5`), cyan-to-violet gradient
  accent (`#22d3ee` → `#a78bfa`) used for links, highlights, section markers,
  and hover states.
- **Typography**: Space Grotesk for headings (geometric, tech-forward), Inter
  for body copy. Both loaded as self-hosted or system-stack fallback (no
  external CDN dependency at runtime beyond Google Fonts `<link>`, which is
  acceptable for a static personal site).
- **Motion**: subtle scroll-triggered fade/slide-in on sections, hover lift +
  glow on project/hackathon cards, animated gradient accent in hero
  background (CSS-only, no heavy JS libs).
- **No profile photo** — hero uses typographic/graphic treatment instead
  (per explicit decision).
- Fully responsive: single-column stack on mobile, grid layouts on desktop.

## Page Structure (single page, anchor-linked nav)

1. **Hero** — Name, role tagline ("Computer Engineering Student — Computer
   Vision · AI · Blockchain · Web Dev"), short one-liner from CV "About me",
   CTA buttons: "View Projects" (scroll), "Download CV" (links to CV PDF),
   "Contact" (scroll/mailto). Location badge (Pilar, Buenos Aires).
2. **About** — 2-3 sentence bio adapted from CV About section.
3. **Skills** — grouped chip/badge lists: Languages, Computer Vision & AI,
   AWS, Frameworks/Tools, AI Agents. Soft skills as a short line, not chips.
4. **Experience** — Dapps Factory (Feb 2025 – Aug 2025), data engineering,
   timeline-style single entry with bullet detail (Dynamo/Glue/Lambda/S3/
   Athena/React dashboards).
5. **Featured Projects** — card grid, ordered by prominence:
   - **Bosch Future Mobility Challenge — Team Aura** (flagship, larger card):
     autonomous 1:10 scale vehicle, computer vision lane detection, obstacle
     avoidance, traffic sign recognition. Link: `github.com/Bosch-Aura/AURA-2026`.
   - **Facial Recognition System**: RetinaFace detection, Mediapipe
     alignment, ArcFace embeddings, KNN classification. Link:
     `github.com/carBoggio/facial_recognition_system`.
   - **Custom Programming Language (Kotlin)**: compiler design, arithmetic
     ops, control structures. No repo link (not confidently identified).
   - **React + TypeScript Front-End**: state management, API integration,
     built with a peer. No repo link (not confidently identified).
   - **Fullstack CRUD (Express/React/TS/Prisma)**: team of 9, RESTful API.
     No repo link (not confidently identified).

   Any card without a confirmed repo shows a "details on request" tag
   instead of a broken/guessed link. Carla can add exact repo URLs later by
   editing the `PROJECTS` data in `script.js`.
6. **Hackathons & Competitions** — grid/timeline of 4 entries: Stellar Give
   (🥇 1st place, Aug 2025), Meridian Stellar (5th place + Brazil
   scholarship, Sep 2025), Stellar House / Hack+ / Lab (BA scholarship,
   Soroban smart contracts, Lumina Lab, Nov 2025), ETHGlobal (participant,
   2025). No repo links (unconfirmed mapping) — text-only achievement cards.
7. **Education** — Austral University, Computer Engineering, 2022–2027,
   relevant coursework list.
8. **Contact / Footer** — email (carlaboggio123@gmail.com), LinkedIn,
   GitHub, CV download link, copyright line.

## Data-Driven Content

Project and hackathon entries live as JS data arrays in `script.js` (not
hardcoded HTML) so Carla can edit/add repo links or new entries without
touching layout markup.

## File Layout

```
/home/car/projects/portfolio/
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── cv.pdf          (copy of carlaBoggioCV_N.pdf for the download CTA)
├── README.md
└── docs/superpowers/specs/2026-07-17-portfolio-design.md
```

## Out of Scope

- No backend, no contact form submission handling (mailto link only).
- No CMS or build tooling.
- No photo integration (explicitly declined).
- No multi-language toggle (English only, per decision).
