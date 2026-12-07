# 180 Degrees Consulting — IIT (ISM) Dhanbad (Official Website)

Official multi-page website for **180 Degrees Consulting, IIT (ISM) Dhanbad**—a student-led, non-profit consulting organisation established in 2025.

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** (180DC forest green editorial design system)
- **Framer Motion** (scroll-triggered animations with `prefers-reduced-motion` support)
- **React Router** (`BrowserRouter` across 13 dedicated routes)
- **Lucide React** icons

## Getting Started

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Updating Chapter Content

All chapter content is structured in modular TypeScript files under `src/data/` so future Executive Boards can update records without modifying UI components:

- `src/data/siteConfig.ts` — Contact emails, LinkedIn links, form endpoint, and recruitment cycle status/links.
- `src/data/statistics.ts` — Branch-level figures and Global 180DC network datasets (kept separate by source document).
- `src/data/team.ts` — Current Executive Board, Season 1 Founding Team, Passing Batch reflections, and Mentors.
- `src/data/projects.ts` — Client case studies, metrics, methodologies, and deliverables.
- `src/data/achievements.ts` — Hosted flagship competitions (`Nexus '25`, `Consultrix 2025`) and national case competition results.
- `src/data/events.ts` — Official Orientation, Consultant Training Workshops, and Executive Training modules.
- `src/data/services.ts` — Six practice areas, five consulting stages, eight industry domains, and engagement models.
- `src/data/gallery.ts` — Categorised chapter photo archive (`public/images/gallery/`).
