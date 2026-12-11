# Bansamyaek School website

Website of โรงเรียนบ้านสามแยก (Bansamyaek School), อ.เกาะจันทร์ จ.ชลบุรี, สพป.ชลบุรี เขต 2.
Next.js 16 (App Router) + React 19 + Tailwind CSS v4, deployed on Vercel. Most content (ITA/OIT documents,
gallery, staff, e-learning) is published by staff in Google Drive folders and read through Google Apps Script
JSON endpoints (`lib/googleDrive.ts`).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run `tsc --noEmit` |
| `node scripts/design-tokens/themes.mjs` | Print light/dark theme tokens and check WCAG contrast |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, build and `npm audit` on pushes and pull requests to `main`.

## Project structure

```
app/                  Routes (App Router). URLs are public: do not rename route folders without redirects.
components/
  layout/             Header, Footer (every page)
  home/               Homepage sections
  ita/                ITA/OIT list, cards, document viewer, page header
  gallery/            Activity photo gallery and lightbox
  e-learning/         Lesson video player
  ui/                 Generic building blocks (ThemeToggle, buttonStyles)
hooks/                Client hooks (carousel autoplay, reduced motion)
lib/                  Data fetching, site config, SEO helpers, constants, utilities
types/                Shared TypeScript types
public/               Static files served as-is. Files in public/flash-player/ are loaded by the Flash
                      lesson by their exact (Thai) names: do not rename them.
scripts/design-tokens Palette generator and contrast checks for the design system
docs/                 Audit reports, design system, changelog
```

## Design system

Navy blue + pink school colors, light and dark themes, IBM Plex Sans Thai (headings) and Sarabun (body).
See [docs/design/DESIGN_SYSTEM.md](docs/design/DESIGN_SYSTEM.md). Use the semantic token classes
(`bg-surface`, `text-fg`, `text-heading`, `bg-primary text-primary-fg`, `border-border`, …) rather than raw
palette colors so that pages keep working in dark mode.
