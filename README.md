# uzairsalim.vercel.app

Personal portfolio for Uzair Salim. Next.js (Pages Router), TypeScript and Tailwind CSS, deployed on Vercel.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm run lint
```

## Updating content

All copy and facts live in `content/`; components and pages only handle layout.

| File | What it holds |
| --- | --- |
| `content/site.ts` | Name, links (LinkedIn, GitHub, optional email), navigation, homepage hero, homepage metrics, education, contact text |
| `content/about.ts` | About page intro, capabilities ("Applied" vs "Learning"), interests and books |
| `content/experience.ts` | Experience entries: Professional experience, and Entrepreneurship & leadership |
| `content/projects.ts` | Case studies (`/projects/<slug>`), featured homepage projects and "earlier projects" links |
| `content/types.ts` | Types for the above |

- Adding a case study: add an object to `projects` in `content/projects.ts`; its page at `/projects/<slug>` is generated automatically.
- Demo links only appear when `demo.verified` is `true`.
- Every metric has a `scope`; keep clinic-specific numbers tied to the clinic.
- Setting `links.email` in `content/site.ts` adds an "Email me" button to the contact sections.

Shared components: `components/ui.tsx` (container, section, buttons, status badge, metric grid, page header), `SiteHeader`, `SiteFooter`, `ProjectCard`, `FlowDiagram` (before/after and step diagrams), `ExperienceItem`, `ContactBlock`, `Seo`.

## Before publishing

- Confirm the PulseStack AI start date (site shows Co-Founder, Part-time, May 2025 – Present).
- Confirm the Rapid Access Pediatrics title and start month (site shows "Operations & Process Improvement Analyst", May 2025 – August 2026; LinkedIn shows June 2025).
- Confirm the Aura-Chart and teaching assistant demo videos are public, current and free of patient data, then set `verified: true`.
- Confirm which Aura-Q features already work versus planned.
