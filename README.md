# AIPMM Case-Study Learning Walkthrough

Premium scoping-call microsite for walking Sales teams and SMEs through a **case-study-driven** learning proposal based on:

- **AIPMM Certified Product Manager (CPM)**
- **AIPMM Certified AI Project Manager (CAIPM)**

This is not a generic marketing site. It is a live walkthrough tool: section-by-section narrative, talk tracks, industry adaptation, scoping questions, topic-to-case mapping, and learner journey storytelling.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger
- React Three Fiber / Three.js
- Framer Motion
- Static export friendly (`output: "export"`) for GitHub Pages

## Suggested GitHub repo structure

```text
aipmm-case-study-learning-walkthrough/
├── public/
├── src/
│   ├── app/                 # routes, layout, global styles
│   ├── components/
│   │   ├── animations/      # GSAP reveal helpers
│   │   ├── hero/            # hero + 3D scene
│   │   ├── layout/          # header / footer
│   │   ├── sections/        # walkthrough sections
│   │   └── ui/              # glass cards, buttons, headings
│   ├── content/             # editable copy + structured data
│   └── lib/                 # utilities
├── next.config.ts           # static export + optional basePath
├── package.json
└── README.md
```

Edit almost all call content in `src/content/` without touching layout components.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Production static export to `out/` |
| `npm run start` | Not used for static hosting; prefer `out/` deploy |
| `npm run lint` | ESLint |

## How to use this during a scoping call

1. Open on **Start Walkthrough** and share your screen.
2. Stay on **Proposal Snapshot** for the first 3–5 minutes (dual tracks, audience, outcomes).
3. Use **Talk Track** beats as your spoken narrative; ask the Sales / SME questions shown.
4. Demonstrate adaptability with **Case Studies** + **Industries** tabs.
5. Run discovery using **Scoping Guide** clusters.
6. Align on depth via **Topic Map**.
7. Close with **Learner Journey**, **Stakeholder Value**, and **Call Output** checklist.

## Content sources

Curriculum structure is derived from the AIPMM CPM and CAIPM standard training tables of contents (modules, workshops, case studies, certification prep). Delivery framing emphasises industry-specific case immersion for enterprise environments (insurance, healthcare, banking, financial services, retail, public sector, and adjacent sectors).

## Deploy publicly (GitHub Pages)

### Option A — Project site (`username.github.io/repo-name/`)

1. Create a GitHub repo and push this project.
2. In GitHub Actions or local build, set the base path to your repo name:

```bash
# Windows PowerShell
$env:NEXT_PUBLIC_BASE_PATH="/your-repo-name"
npm run build
```

```bash
# macOS / Linux
NEXT_PUBLIC_BASE_PATH=/your-repo-name npm run build
```

3. Publish the generated `out/` folder to GitHub Pages (deploy from `out`, or use an Action that uploads `out`).

Example GitHub Actions workflow (`.github/workflows/pages.yml`):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
        env:
          NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. In the repo **Settings → Pages**, set source to **GitHub Actions**.

### Option B — User/org root site

If hosting at `username.github.io` with no subpath, build without `NEXT_PUBLIC_BASE_PATH` and deploy `out/`.

### Other static hosts

Any static host works (Netlify, Cloudflare Pages, Azure Static Web Apps, S3 + CloudFront). Point the publish directory at `out/`.

## Design notes

- Light cool canvas, champagne + teal mist accents
- Glass panels for executive readability
- Subtle R3F learning-ecosystem orb in the hero
- GSAP scroll reveals on journey and section entries
- High-contrast text for stakeholder screenshare

## License / usage

Internal enablement / client walkthrough asset. Update branding and legal attribution as required by your organisation and AIPMM programme agreements.
