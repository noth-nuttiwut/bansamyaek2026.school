# Project Architecture — Phase 0 Audit

**Audit date:** 2026-12-11 · **Branch:** `main` @ `9192310` · **Scope:** read-only inspection

## 1. Overview

Bansamyaek School (โรงเรียนบ้านสามแยก, อ.เกาะจันทร์ จ.ชลบุรี, สพป.ชลบุรี เขต 2) public website.

| Item | Value |
|---|---|
| Framework | Next.js 16.1.4 (App Router, Turbopack build) |
| UI | React 19.2.3, Tailwind CSS 4.1.18 (CSS-first, no `tailwind.config`) |
| Language | TypeScript 5.9 (`strict: true`) |
| Hosting | Vercel (inferred from `og:url` `bansamyaek2026-school.vercel.app`, commit messages) |
| Content source | 6 Google Apps Script web apps returning Google Drive folder listings (JSON) |
| Database / CMS | None |
| API routes / Server Actions / middleware | None |
| Tests | None |
| Localization | None — Thai only, `<html lang="th">` hard-coded |
| Source size | ~1,230 lines in components, ~20 route files, 171 tracked files, 187 MiB git pack |

## 2. Directory layout

```
app/                      Routes (App Router)
  layout.tsx              Root layout: Sarabun font, metadata, Header/Footer
  page.tsx                Homepage (7 sections)
  loading.tsx             Root loading UI (uses daisyUI classes that are not installed)
  404.tsx                 Unused — App Router expects not-found.tsx
  favicon.ico             270 KB
  about/                  Static page, links to 2 PDFs on Google Drive
  e-learning/             Subject list (Apps Script) + [subject] video player + flowchart (Flash via Ruffle)
  gallery/                Activity photo gallery (Apps Script → Drive)
  ita/                    OIT / ITA transparency portal: index + [id] + 5 hand-built pages (O5, O8, O9, O18, O28)
  staff/                  /staff (hard-coded mock data, not linked) + /staff/[dept]
  staff-gallery/          Single group photo of all staff
components/GeminiGen/     All UI components (folder name reflects AI-generated origin)
  Header.tsx Footer.tsx ImageCard.tsx
  Homepage/ Elearning/ GalleryPage/ Ita/
libs/
  getGoogleDriveData.ts   6 near-identical fetchers, revalidate 600 s
  constants.ts            ITA section + O1–O43 item titles
  siteConfig.ts           Contact, social links, ITA year
  utils.ts                Drive URL → lh3.googleusercontent.com URL, embed helpers
types/                    ita.ts (shared data types), ruffle.d.ts
public/                   231 MB of assets (see PERFORMANCE_AUDIT.md)
```

## 3. Routes (from production build)

| Route | Render | Data source | Linked from nav |
|---|---|---|---|
| `/` | Static + ISR 10 min | gallery, awards, staff scripts | yes |
| `/about` | Static | — | Hero CTA only |
| `/ita` | Static + ISR | ITA script | yes |
| `/ita/[id]` (O1–O43) | SSG + ISR | ITA script | from `/ita` |
| `/ita/O5`, `O8`, `O9`, `O18`, `O28` | Static | siteConfig / Google Forms embeds | from `/ita` |
| `/gallery` | Static + ISR | gallery script | yes |
| `/staff-gallery` | Static + ISR | board script | yes (label "ทำเนียบบุคคลากร") |
| `/staff/[dept]` | SSG + ISR | all-staff script | homepage "Departments" |
| `/staff` | Static + ISR | **hard-coded names** | **not linked** (orphan) |
| `/e-learning` | Static + ISR | e-learning script | footer, Services |
| `/e-learning/[subject]` | SSG + ISR | e-learning script | from `/e-learning` |
| `/e-learning/flowchart` | Static (client) | `/public/flash-player/ตัวเปิด.swf` via Ruffle CDN | from `/e-learning` |

Build output: 61 prerendered pages; build succeeded.

## 4. Data flow

```
Google Drive folders ──► Google Apps Script (6 web apps, public /exec URLs)
                                │  JSON: [{ folder_name, files: [{ file_name, folder_name, url }] }]
                                ▼
                libs/getGoogleDriveData.ts  (fetch, next.revalidate = 600)
                                ▼
          Server Components (pages) ──► Client Components (carousels, viewers)
                                ▼
 Images: Drive URL → https://lh3.googleusercontent.com/u/0/d/<id> → next/image optimizer
 PDFs:   Drive URL /view → /preview inside <iframe>
```

Characteristics:

- School staff maintain content by placing files in Drive folders. **This is a strength** (no CMS for non-technical staff) and must be preserved in any redesign.
- File names double as display titles (people's names, document titles), so naming conventions in Drive are effectively the content model.
- On fetch failure every function returns `[]`, so pages silently render empty rather than erroring.
- `getItaData()` appends 5 placeholder groups (O5, O8, O9, O18, O28) so hand-built pages appear in the list; they show "เอกสารรวม 0 ไฟล์".
- The `lh3.googleusercontent.com/u/0/d/<id>` image URL pattern is an undocumented Google endpoint and could stop working without notice.

## 5. Rendering model

- Server Components by default — good.
- Client Components: Header, HeroCarousel (framer-motion), AwardsHero, GalleryViewer, ImageCard, ItaSearchFilter, ItaDetailContent, VideoPlayerCard, VideoPresentation, FlashPlayer, flowchart page.
- `HeroCarousel` picks its images in `useEffect` after hydration, so the homepage's first visual is client-only.

## 6. Configuration

- `next.config.ts`: image `remotePatterns` for `api.dicebear.com`, `images.unsplash.com` (both unused), `drive.google.com`, `lh3.googleusercontent.com`; formats AVIF/WebP; `qualities` allow-list.
- No security headers, redirects, or `metadataBase`.
- `eslint.config.mjs`: Next core-web-vitals + TypeScript presets (flat config).
- `tsconfig.json`: standard Next template; `@/*` alias to repo root.
- `.gitignore`: standard; `.env*` ignored (no env files exist; Apps Script URLs are hard-coded).

## 7. Git state

- Branch `main`, clean except untracked `CLAUDE.md`. Remote: GitHub `noth-nuttiwut/bansamyaek2026.school`.
- 21 commits, 2026-01-21 → 2026-01-25. Recent work focused on CLS, YouTube performance, AVIF images.
- Repository pack is 187 MiB, mostly due to Flash source files and large images in `public/`.

## 8. Key architectural risks

1. **Single undocumented image endpoint** (lh3 `/u/0/d/`) for all Drive images.
2. **No tests or CI checks** — lint currently fails (28 errors), so it cannot gate deploys.
3. **No i18n foundation** — every string is inline Thai in JSX.
4. **Duplicated fetch logic** (6 copies) and duplicated ITA page headers (6 copies).
5. **Orphan and mock content** (`/staff`, `app/404.tsx`, unused assets).
6. **Outdated Next.js with critical advisories** (see DEPENDENCY_AUDIT.md).
