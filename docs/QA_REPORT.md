# QA report — Phase 8 (branch `qa/phase-8`, 2026-12-12)

Final quality pass over Phases 1–7 (roadmap "Phase 5 — QA"). Everything below was measured on a
local production build (`next build` + `next start`) in headless Chrome on the developer's
Windows machine. These are **lab results, not field data**: the preview deployments require a
Vercel login, so PageSpeed Insights could not reach them, and the production domain still serves
the old version.

## 1. Checks and results

| Check | Scope | Result |
| --- | --- | --- |
| `npm run build` | whole app | pass, no warnings |
| `tsc --noEmit` / `eslint .` | whole repo | pass / pass |
| `npm audit` | dependencies | 0 vulnerabilities |
| `npm run test:smoke` (new) | 81 sitemap URLs + 102 fixed routes (th + en), files, redirects, 404s | 212 requests, 0 failures |
| axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A + AA, best practice) | 16 page types × th/en × (1280 light, 1280 dark, 390 light) = 96 runs | 0 violations (before fixes: `region` on every page, `nested-interactive` + `aria-allowed-role` on the homepage) |
| Keyboard focus visibility (real Tab presses, every focusable element) | 32 pages × 1280/390 | no hidden or clipped focus outline (before fixes: language switch on every page, Facebook lesson posters, homepage video) |
| Horizontal overflow | 32 pages × 360/390/768/1024/1440 = 160 runs | 0 |
| One `<h1>`, no skipped heading levels, every `<img>` has `alt` | same 160 runs | all pass |
| SEO tags | every sitemap URL | unique titles, descriptions 50–200 characters, canonical = own URL, hreflang both ways and matching the sitemap, `og:*`, `lang`, JSON-LD parses |
| Visual check | 768 px: home, about, en/staff-gallery, e-learning; video player at 1280/390 (light/dark) | no layout problems seen |

The smoke test also runs in CI now (after the build; CI runs on pushes and pull requests to `main`).
Against the current production code (`main`) it reports 66 failures and exits 1, as expected.

## 2. Fixes made in this phase

1. **Homepage video** (`components/home/VideoPresentation.tsx`): `react-lite-youtube-embed` put its play button inside
   `role="img"`, hiding it from screen readers; 3.7.0 still has a related problem. Replaced by a small facade of our own
   with the same look; one dependency less. The thumbnail now comes through the image optimizer, so visitors contact
   YouTube only after pressing play. Verified: Enter on the button loads the player, the player takes focus and plays.
2. **Top bar** is a labelled region (`ติดต่อและลิงก์ด่วน` / "Contact and quick links"), so no content is outside landmarks.
3. **Focus rings** drawn inside the language switch links and inside both video posters (pink outline over a white ring).
4. **Fallback site URL** for builds outside Vercel was a dead domain (404); now the production domain. Vercel builds were
   already correct.
5. **Smoke test** `scripts/smoke-test.mjs`, `npm run test:smoke`, and a CI step.

## 3. Lighthouse 13.8 (mobile, simulated throttling): current production code vs this branch

Median of 3 interleaved runs per page, same machine and conditions; `main` = what production serves today.

| Page | Perf main → new | Access. main → new | LCP main → new | TBT main → new | Page weight main → new |
| --- | --- | --- | --- | --- | --- |
| Home | 80 → 96 | 93 → 100 | 5.4 s → 2.3 s | 107 → 168 ms | 1,191 → 652 KB |
| About | 97 → 89 | 96 → 100 | 2.5 s → 2.3 s | 72 → 378 ms | 454 → 490 KB |
| ITA | 98 → 99 | 95 → 100 | 0.9 s → 0.9 s | 158 → 104 ms | 434 → 442 KB |
| Gallery | 95 → 98 | 96 → 100 | 2.8 s → 2.3 s | 85 → 70 ms | 562 → 640 KB |
| Staff gallery | 95 → 99 | 96 → 100 | 2.9 s → 2.0 s | 101 → 64 ms | 550 → 569 KB |
| Flowchart lesson | 71 → 100 | 91 → 100 | 0.8 s → 0.9 s | 2,248 → 50 ms | 12,916 → 407 KB |

Best practices and SEO: 100 on every page in both versions. CLS: 0.000 everywhere on the new
version (ITA was 0.026 on `main`). Single runs on more pages (subject page: 3,478 → 409 KB;
`/ita/O1`: best practices 77 → 100, 3,214 → 403 KB) agree.

**Total Blocking Time varies a lot on this machine**: the same page ranged from 64 to 469 ms
between runs, and from 175 to 1,383 ms on About. Traces with 4× CPU throttling show:

- The new version runs less JavaScript at start-up. Script evaluation is about 210–270 ms against 330–390 ms on `main`
  (throttled), and home-page JavaScript dropped from 636 KB to 168 KB.
- The remaining long tasks are style and layout work: About is mostly long Thai text from the school's documents, and
  `main` has a 541 ms layout task there too. Some tasks are not attributed to the page at all.
- Turning off visual effects one at a time (backdrop blur, shadows, gradients, filters, images) made no consistent
  difference.

About's higher median TBT is therefore not explained by code added in this project. It is recorded as a follow-up below.

## 4. Not verified / follow-ups

- **Field data (CrUX/PSI)**: not available until the new version is on the production domain; re-measure then.
- **Real devices**: phone/tablet hardware, screen readers (NVDA/VoiceOver) and Windows high-contrast mode were not
  tested. Facebook lesson autoplay after the click is still unverified on devices (the YouTube player did play after
  Enter in headless Chrome).
- **About page layout cost**: `content-visibility: auto` on the long sections below the fold could cut first-load layout
  work; measure before adopting (it can affect in-page anchor scrolling).
- **English drafts** from Phases 3–7 still await the owner's review (deferred by the owner), plus the new top-bar label
  "Contact and quick links".
- The QA helper scripts (axe sweep, focus audit, overflow matrix, Lighthouse runner) were run from a scratch folder and
  are not part of the repository; the smoke test is.
