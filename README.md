# CAIPM Hands-On Agent Programme

Two-day CAIPM training microsite based on the business team’s requested use cases:

1. Project BRD Creation  
2. Project Knowledge Agent  
3. Change Impact Assessment  
4. Executive Deck Generation  

Hands-on with **Copilot Studio** and **Rovo Studio Agents** (Jira, Confluence, JSM).

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- React Three Fiber / Three.js
- Framer Motion
- Static export (`output: "export"`)

## Local setup

```bash
npm install
npm run dev
```

## Content editing

Editable copy lives in `src/content/`:

| File | Purpose |
|------|---------|
| `site.ts` | Meta, nav, hero, overview, outputs, CTA |
| `useCases.ts` | Four business-requested use cases |
| `objectives.ts` | Learning objectives mapped to use cases |
| `agenda.ts` | Day 1 / Day 2 agenda |
| `activities.ts` | Hands-on labs |

Programme design notes: `WORKSHOP_STRATEGY.md`.

## Deploy

GitHub Pages workflow builds with `NEXT_PUBLIC_BASE_PATH=/caipm-v2` and publishes the `out/` folder.
