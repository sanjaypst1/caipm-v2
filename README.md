# AIPMM CPM & CAIPM 2-Day Learning Programmes

Select **CPM** or **CAIPM** on the site to view the matching 2-day learning plan.

## Source documents

- **CPM:** Certified Product Manager® (CPM) – AIPMM programme (AI Product Management focus + hands-on case studies)
- **CAIPM:** CAIPM.docx (four project agent use cases with Copilot Studio / Rovo)

## Course selector behaviour

Choosing a course updates:

- Overview
- Curriculum
- Focus areas / use cases
- Learning objectives
- 2-day agenda
- Labs
- Outputs

## Stack

- Next.js + React + TypeScript + Tailwind CSS
- GSAP + React Three Fiber + Framer Motion
- Static export for GitHub Pages

## Local setup

```bash
npm install
npm run dev
```

## Content editing

| File | Purpose |
|------|---------|
| `src/content/cpmCourse.ts` | Full CPM 2-day programme |
| `src/content/caipmCourse.ts` | Full CAIPM 2-day programme |
| `src/content/courses.ts` | Course registry |
| `src/content/site.ts` | Shared shell / SEO |

## Deploy

GitHub Pages workflow publishes to `/caipm-v2`.
