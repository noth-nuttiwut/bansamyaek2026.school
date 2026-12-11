# Modernization Roadmap

**Prepared:** 2026-12-11 (end of Phase 0) · **Status:** AWAITING OWNER APPROVAL

See the detailed findings in the other reports in this folder.

## 0. Questions for the owner (blocking or shaping later phases)

| # | Question | Affects |
|---|---|---|
| Q1 | Which school e-mail is correct: `bansamyaek2502@gmail.com` (footer) or `bansamyeak2502@gmail.com` (config/ITA O5)? | Contact, ITA O5 |
| Q2 | Official school colors (สีประจำโรงเรียน) and any official identity guidelines? | Design system |
| Q3 | Is there an official domain (e.g., `.ac.th`), or is `bansamyaek2026-school.vercel.app` the production URL? | SEO canonical, sitemap |
| Q4 | May we delete unused `public/` files (≈220 MB, including a 15.6 MB `.exe` and 137 MB `.fla` sources)? Should they be archived in Drive first? | Performance, security |
| Q5 | Is the `/staff` page (hard-coded names) still needed, or can it be removed / redirected to `/staff-gallery`? | Content accuracy |
| Q6 | Who will provide/verify the English translations (official English school name, director title, OIT item names)? | Bilingual phase |
| Q7 | Is there consent coverage (PDPA) for publishing student photos in the gallery/carousel? | Privacy |
| Q8 | Are OIT item titles current for ITA 2569 (e.g., O12/O13 years 2566/2565, "มาตราฐาน")? | ITA compliance |

### Owner answers (received 2026-12-11)

| # | Answer | Consequence |
|---|---|---|
| Q1 | Use **`bansamyaek68.school@gmail.com`** | Applied in `libs/siteConfig.ts`; footer now reads from `SITE_CONFIG` (branch `feat/procurement-announcement`) |
| Q2 | School colors are **navy blue and pink** (corrected by the owner on 2026-12-11; an earlier answer said pink + light blue) | Design system palette must be built on navy blue + pink (replaces the orange accent proposal in §2 Phase 2) |
| Q3 | No official domain | Production URL needs confirming: `og:url` uses `bansamyaek2026-school.vercel.app`, the owner referenced `bansamyaek-school.vercel.app` |
| Q4 | Do not delete `public/flash-player/` (needed by `/e-learning/flowchart`) | Keep all files. Note: the page loads only `ตัวเปิด.swf`; `.exe`/`.fla` are not loaded by the site. Revisit only with owner agreement |
| Q5 | `/staff` is still in use | Keep the route; treat its hard-coded data as content to maintain |
| Q6 | Claude may verify English translations | Still flag official names/titles in a review list for transparency |
| Q7 | Consent for student photos has been obtained | No change needed to gallery/carousel publication |
| Q8 | OIT item titles are current | Keep `libs/constants.ts` titles as-is |

## 1. Priorities

| Priority | Item | Phase | Effort | Risk if deferred |
|---|---|---|---|---|
| **P0** | Upgrade `next` 16.1.4 → 16.5.1 (+ React 19.3, eslint-config-next) | 1 | S | **Critical CVEs incl. image-optimizer RCE** |
| **P0** | Remove publicly served `.exe` and `.fla` files (after Q4) | 1 | S | Trust/security; 150 MB deploy weight |
| **P0** | Pin + SRI (or self-host) the Ruffle script | 1 | S | Supply-chain |
| P1 | Fix React bugs: ITA list reverse mutation, hooks-after-return, empty-group crash | 1 | S | Broken ITA UX |
| P1 | Make lint pass; add `typecheck` script; CI (GitHub Action: `npm ci`, lint, tsc, build) | 1 | S | Regressions |
| P1 | Accessibility quick wins: zoom lock, button labels, iframe titles, skip link, single `<h1>`, nested `<main>` | 1 | S | WCAG failures |
| P1 | SEO foundation: `metadataBase`, canonical, `robots.ts`, `sitemap.ts`, fix OG images, JSON-LD | 1 | S | Search/social previews |
| P1 | Consolidate Apps Script fetchers + runtime validation (Zod) + remove dead code/assets | 1 | M | Maintainability |
| P2 | Design system: tokens in `@theme`, typography scale, Container/Section/Button/Card/PageHeader | 2 | M | Inconsistent UI |
| P2 | Landing page redesign (proposal first) | 3 | L | First impression |
| P2 | Bilingual architecture: `next-intl`, `/th` + `/en`, dictionaries, hreflang, redirects | 1–3 | L | EN requirement |
| P3 | ITA document UX: compact lists, download links, file type, mobile-friendly preview | 4 | M | Usability for auditors |
| P3 | News/announcements listing (from O7 Drive folder) on homepage + `/news` | 4 | M | Discoverability |
| P3 | Flash lesson replacement (video/HTML5) | 4 | M | Mobile support |
| P3 | Performance measurement and tuning (Lighthouse/PSI before/after) | 5 | M | Unverified CWV |

Effort: S ≤ 0.5 day, M 1–3 days, L > 3 days.

## 2. Proposed phase plan

### Phase 1 — Technical modernization (small, separate commits on a branch, e.g. `chore/phase-1`)

1. `security:` upgrade Next/React group → build/lint/tsc/smoke test.
2. `security:` `npm audit fix` (no `--force`).
3. `chore:` remove unused assets (after approval) and unused remote image patterns (`dicebear`, `unsplash`).
4. `fix:` React bugs B1–B5, B11, B12 (see TECHNOLOGY_AUDIT.md).
5. `refactor:` single `fetchDriveGroups()` + Zod schemas; move script URLs to `libs/siteConfig.ts` or env.
6. `fix(a11y):` quick wins list above.
7. `feat(seo):` metadataBase, canonical, robots, sitemap, JSON-LD, OG fixes, `not-found.tsx`, real `loading.tsx`.
8. `chore:` add CI workflow and `typecheck` script.

Behavior and URLs are preserved throughout.

### Phase 2 — Design system (proposal → approval → implement)

Direction to propose: **"Modern Institutional"**, derived from the logo:
- Primary deep navy (from the logo's blue ring), accent refined gold/saffron (from the outer rings), warm ivory background, neutral slate text; orange used sparingly as a heritage accent.
- Typography: keep **Sarabun** for body text (proven Thai legibility); evaluate **IBM Plex Sans Thai** or **Noto Sans Thai** for headings and Inter for Latin. Decide with a visual specimen page.
- Consistent radius scale (e.g., 8/12/20px), shadow scale, spacing scale, 2 container widths.
- Components: Header (with TH/EN switch), PageHeader, Section, Button, Card, DocumentRow, NewsCard, StatTile, Footer.

### Phase 3 — Landing page (proposal → approval → implement)

Proposed order: Header → Hero (server-rendered photo + school name + one-line identity + CTAs) → Quick links (ITA/OIT, ข่าว, E-Service, ติดต่อ) → News & announcements → Director message → School overview (levels, philosophy, vision) → Awards (verified only) → Gallery preview → Video + Map/Contact → Footer.

### Phase 4 — Page modernization

ITA (highest public-accountability value) → About → Staff → Gallery → E-learning.

### Phase 5 — QA

Build/lint/tsc/tests; Playwright smoke tests; responsive matrix 360/390/768/1024/1440; axe; Lighthouse + PSI.

## 3. Bilingual strategy (to confirm before Phase 1 step on i18n)

- `next-intl` with App Router `[locale]` segment; Thai default.
- Keep existing Thai URLs working: either `localePrefix: 'as-needed'` (Thai at `/`, English at `/en/...`) **(recommended: no URL changes, no SEO loss)**, or move Thai to `/th/...` with 308 redirects.
- Drive-sourced content (documents, file names) remains Thai-only; English pages show the Thai title with a clear "Thai document" label. **No machine-translated official content.**
- All English institutional strings flagged for owner review (Q6).

## 4. Not recommended

- Framework rewrite or CMS migration: the Drive workflow works for staff.
- Adding shadcn/ui wholesale: little interactive UI to justify it.
- Upgrading TypeScript 7 / ESLint 10 / lucide 1.x now: no user value yet.
