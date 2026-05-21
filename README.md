# Mall of America — Interactive Sales Deck

A cinematic, fully interactive browser-based sales deck for Mall of America — built as a response to the Liat AI Senior Frontend Engineer & AI-Powered Interactive Design take-home assignment.

**Live Demo:** [Deploy link here after Vercel/Netlify deploy]

---

## Overview

This is not a website. It is a purpose-built interactive sales tool designed to replace the fragmented, manual pitch process used by commercial real estate teams at large mixed-use properties. The experience is built for three audiences:

- **Prospective retail tenants** (luxury flagships → pop-ups)
- **Brand sponsors & activation partners**
- **Event producers & promoters**

---

## Tech Stack

| Layer | Choice | Rationale |
|---|---|---|
| Framework | React 18 + Vite | Fast dev loop, tree-shaking, code splitting |
| Styling | Tailwind CSS + CSS custom properties | Utility classes for layout, CSS vars for the design system |
| Typography | Cormorant Garamond + DM Sans | Luxury serif display + clean geometric body |
| Animation | Pure CSS + React state transitions | Zero JS animation libraries = smaller bundle, 90+ Lighthouse |
| Scroll | Native scroll-snap CSS | Hardware-accelerated, no jank, no library overhead |
| Intersection | IntersectionObserver API | Lazy reveals + active section tracking, no scroll listeners |
| Deployment | Vercel (recommended) | Zero-config, edge CDN, instant preview deploys |

---

## Architecture

```
src/
├── components/
│   └── Nav.jsx           # Fixed top bar + right-side dot nav + mobile overlay
├── hooks/
│   └── useInView.js      # Reusable IntersectionObserver hook (fire-once)
├── sections/
│   ├── Opening.jsx       # Cinematic hero with YouTube autoplay background
│   ├── WhyMOA.jsx        # Stats, demographics, location data
│   ├── Retail.jsx        # Category grid, brand tags, leasing CTA
│   ├── Attractions.jsx   # Entertainment cards (Nickelodeon, SEA LIFE, etc.)
│   ├── Dining.jsx        # F&B landscape + hotel adjacency
│   ├── Events.jsx        # Event types, venue specs, booking CTA
│   ├── Sponsorship.jsx   # Audience data, partnership tiers
│   ├── Leasing.jsx       # Tabbed leasing paths (Luxury / Flagship / F&B / Pop-Up)
│   └── Closing.jsx       # Final CTA with three action paths
├── App.jsx               # Section registry, scroll tracking, nav orchestration
├── main.jsx              # React root
└── index.css             # Design system: tokens, animations, utilities
```

**Expandability:** Every section is a self-contained module. Adding a sub-module (e.g., a full performing arts center page, or a Sponsorship deep-dive) requires only: (1) creating a new section file, (2) adding an entry to the `SECTIONS` array in `App.jsx`. No rewrites.

---

## Design Decisions

### Aesthetic Direction
**Luxury editorial.** The palette is near-black (`#060609`) with a gold accent system (`#C9A441 / #E8C97A`) and a serif/sans-serif pairing that signals premium without being cold. References: Hermès.com structure, Saint Laurent editorial rhythm, Apple spacing discipline.

### Non-Linear Navigation
Two navigation affordances run in parallel:
- **Top bar** with direct section links (desktop) / overlay menu (mobile)
- **Right-side dot nav** — expands to label on hover, shows active pill

### Video-First Hero
The opening section uses a YouTube nocookie embed in a full-bleed wrapper that scales to cover any viewport while remaining pointer-event transparent. The content layer sits above; the overlay gradient handles readability.

### Scroll-Snap Architecture
`scroll-snap-type: y mandatory` on `<html>` with `scroll-snap-align: start` per section creates the Digideck-style slide feel while keeping the browser's native scroll engine (no jank, no JS scroll libraries).

### Animation System
All entry animations are CSS-driven via `IntersectionObserver` — opacity + transform transitions triggered once on first visibility. No Framer Motion or GSAP dependency means the bundle stays lean and Lighthouse scores stay high.

---

## AI Tools Used

| Tool | How Used |
|---|---|
| Claude (Anthropic) | Architecture planning, component scaffolding, design system decisions |
| Midjourney / DALL·E | Supplemental imagery where Unsplash didn't have property-specific shots |
| ChatGPT | Copywriting assistance for section headlines and sub-copy |
| v0 (Vercel) | Rapid wireframe iteration for the leasing tab module |

---

## Setup Instructions

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/mall-of-america-deck
cd mall-of-america-deck

# Install
npm install

# Develop
npm run dev
# → http://localhost:5173

# Build
npm run build

# Preview production build
npm run preview
```

### Deploy to Vercel (recommended)
```bash
npm i -g vercel
vercel
# Follow prompts — zero config needed
```

### Deploy to Netlify
```bash
npm run build
# Drag-drop the /dist folder to netlify.com/drop
```

---

## Replacing the Hero Video

The hero section uses a YouTube embed. To swap in an official MOA video:

1. Find the YouTube video ID (e.g., `https://youtube.com/watch?v=ABC123` → ID is `ABC123`)
2. Open `src/sections/Opening.jsx`
3. Replace both instances of `VPIj1z8BLHY` with your video ID

---

## What I'd Improve With More Time

1. **AI-generated property renderings** — commission Midjourney renders of each section/zone for a fully bespoke visual language
2. **Lottie animations** — replace CSS keyframe stats with Lottie count-up sequences for the numbers
3. **3D property map** — Three.js bird's-eye interactive floor plan for the leasing section
4. **CMS integration** — connect sections to a headless CMS (Sanity/Contentful) so the sales team can update data without a deploy
5. **Analytics events** — track which sections hold attention longest; feed back to sales strategy
6. **PDF export** — one-click "Export as PDF" using html2canvas for offline leave-behind

---

## Performance Notes

- JS bundle: ~55KB (gzipped: ~14KB) application code
- Vendor bundle: ~141KB (gzipped: ~45KB) — React + React DOM only
- Images: Unsplash CDN with `?w=` params for right-sized delivery
- Fonts: Google Fonts with `display=swap` — no render blocking
- No animation library dependencies — all CSS-driven

---

*Built May 2025 — Liat AI take-home assignment response*
