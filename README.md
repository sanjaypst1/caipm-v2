# CAIPM Agent Workshop

Premium consulting microsite for a **2-day, case-study-driven CAIPM workshop** based on the business team's requested use cases:

1. Project BRD Creation  
2. Project Knowledge Agent  
3. Change Impact Assessment  
4. Executive Deck Generation  

Hands-on with **Microsoft Copilot Studio** and **Atlassian Rovo Studio Agents** (Jira, Confluence, JSM).

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- React Three Fiber / Three.js
- Framer Motion
- Static export friendly (`output: "export"`) for GitHub Pages, Vercel, or Netlify

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content editing

Editable workshop copy lives in `src/content/`:

| File | Purpose |
|------|---------|
| `site.ts` | Meta, nav, hero, overview, stakeholder value, deliverables, CTA |
| `objectives.ts` | Learning objectives |
| `agenda.ts` | Day 1 / Day 2 sessions |
| `useCases.ts` | Case-study learning engine + four use cases |
| `industries.ts` | Industry adaptation packs |
| `activities.ts` | Workshop activities |
| `scoping.ts` | Talk track + scoping question bank |

Full workshop strategy (Part 1) is documented in `WORKSHOP_STRATEGY.md`.

## Deploy

### Vercel / Netlify

Connect the repo and deploy. No base path required for root-domain hosting.

### GitHub Pages

```bash
# example for project pages
NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build
```

Push the `out/` directory (or use the included workflow pattern if present).

## Design notes

- Dark elegant canvas with teal / blue / champagne accents
- Glass panels for executive readability
- Subtle R3F learning-ecosystem orb in the hero
- GSAP scroll reveals on agenda timeline and section entries
- Built for Sales, SME, and sponsor walkthroughs
