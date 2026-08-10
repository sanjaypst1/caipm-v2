# AIPMM Case-Study Learning

Premium microsite for AIPMM **Certified Product Manager (CPM)** and **Certified AI Project Manager (CAIPM)** programmes—taught through industry case studies and strengthened with Professional Scrum Product Owner practices.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- React Three Fiber / Three.js
- Framer Motion
- Static export friendly (`output: "export"`) for GitHub Pages

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content editing

Most copy lives in `src/content/`. Topics, industries, journey, and outcomes can be updated there without touching layout components.

## Deploy (GitHub Pages)

Push to `main`. The workflow in `.github/workflows/pages.yml` builds and publishes to:

https://sanjaypst1.github.io/aipmm/

For other repos, set `NEXT_PUBLIC_BASE_PATH` to `/your-repo-name` during build.

## Design notes

- Light cool canvas, champagne + teal mist accents
- Glass panels for executive readability
- Subtle R3F learning-ecosystem orb in the hero
- GSAP scroll reveals on journey and section entries
- High-contrast text for stakeholder screenshare
