# Performance Audit — Phase 0

**Audit date:** 2026-12-11

> **Measurement status:** Lighthouse / PageSpeed / field (CrUX) data were **not collected** in this phase. Running Lighthouse required downloading a tool, and that was not permitted in this session. All numbers below are static measurements (file sizes, build output, HTML weight), not Core Web Vitals. **No LCP/INP/CLS claims are made.**

## 1. Measured static data

### JavaScript (production build, all routes combined)

| Metric | Value |
|---|---|
| Total client JS chunks | **753 KB** (uncompressed, all routes) |
| Largest chunks | 224 KB, 130 KB, 118 KB, 113 KB |
| CSS | 72 KB + 3 KB |
| `<script>` tags on homepage HTML | 34 |

Framework chunks (React/Next) are unavoidable. framer-motion (used only by `HeroCarousel`) is a likely contributor to one of the 100 KB+ chunks. This is **not yet attributed**; run `next experimental-analyze` or a bundle analyzer to confirm.

### HTML payload (local prod server, uncompressed)

| Route | HTML size |
|---|---|
| `/` | 95 KB |
| `/ita` | 143 KB |
| `/ita/O7` | 81 KB |
| `/gallery` | 74 KB |
| `/about` | 37 KB |

`/ita` is large because the full ITA dataset (all file names and URLs of all 43 items) is serialized into the page for the client-side search component.

### `public/` assets: 231 MB total

| Asset | Size | Referenced in code? |
|---|---|---|
| `flash-player/ตัวแก้ไข/*.fla` (4 Flash **source** files) | **137 MB** | No: authoring files, publicly downloadable |
| `flash-player/ตัวเปิด.exe` | **15.6 MB** | No: **a Windows executable served from the school domain** |
| `flash-player/ตัวเปิด.swf` | 7.5 MB | Yes (flowchart page) |
| `flash-player/ตัวอย่าง.pptx`, other `.swf`, `รูป/*` | ~12 MB | No |
| `BoardOfDirectors.jpg` | **30.7 MB** | No |
| `ITABanner/B-O*.jpg` (43 files) | 23 MB | Only via a broken OG URL |
| `director-profile.png` | 2.6 MB | Imported but unused |
| `NO (1).png`, `NO (2).png` | 4.8 MB | No |
| 15 other images (QR codes, icons, banners) | ~2 MB | No |
| `app/favicon.ico` | **270 KB** | Yes. A favicon should be about 5–15 KB |

Only `logo.png` (96 KB), `Banner-ITA.jpg` (import unused), and the SWF are used by the running site. **About 220 MB is dead weight** in the repo and deployment. (Removal needs owner approval, because files may be wanted as archives.)

## 2. Likely Core Web Vitals risks (source analysis; unverified)

| Metric | Risk | Cause |
|---|---|---|
| **LCP** (mobile) | High | The homepage hero image is selected in `useEffect` after hydration (`HeroCarousel`), so the LCP image cannot start downloading until JS runs. It is then fetched from `lh3.googleusercontent.com` through the Next image optimizer (cold-cache transforms are slow). The skeleton → image swap may also count as a late LCP |
| LCP | Medium | Random shuffle means a different, uncacheable-in-practice LCP image per visit |
| **CLS** | Low–Medium | Recent commit "Fixed BAD CLS". Carousel uses fixed heights (good). `Awards` renders a 400px placeholder, then a 40vh/50vh slider (height mismatch) |
| **INP** | Low | Little client logic. The `/ita` search filters on every keystroke without debounce (small dataset, OK) |
| Fonts | Medium | Sarabun: 4 weights × 2 styles = up to 8 font files; italic is barely used. `font-black` (900) used but not loaded. Body font set via inline `style` rather than the CSS variable |
| Third parties | Medium | Google Maps iframe on homepage (lazy, OK); YouTube lite embed (good); Drive preview iframes on ITA pages (heavy, unavoidable); Ruffle from unpkg on flowchart page |
| Carousels | Medium | `AwardsHero` mounts all slides as absolutely positioned images inside the viewport, so lazy loading does not defer them, and every award image downloads up front |

## 3. Caching

- All data routes use ISR `revalidate: 600` (10 min). Headers observed: `Cache-Control: s-maxage=600, stale-while-revalidate=31535400`. Appropriate.
- Comments say "every 24 hours" while the value is 600 s, so the comment is wrong. Consider 1 h for staff/awards and 10 min for news/ITA.

## 4. Recommendations (prioritized; awaiting approval)

1. **Server-render the first hero slide** (deterministic choice, e.g., newest image) with `priority`/`fetchPriority="high"`; hydrate the carousel afterwards. Remove framer-motion and use CSS.
2. **Remove unused `public/` assets** (≈220 MB), especially `.exe` and `.fla`. Archive them in Drive if needed.
3. Shrink favicon (270 KB → <15 KB) and provide `icon.png`/`apple-icon.png` via app conventions.
4. Load only the Sarabun weights actually used (e.g., 400/500/700, normal style); map `font-black` to 700 or add 800.
5. Render only the active and next slides in `AwardsHero`.
6. Pass a lightweight index (code, title, file count) to `/ita` search instead of the full file list.
7. **Measure** in Phase 5: Lighthouse (mobile + desktop) on `/`, `/ita`, `/ita/O7`, `/gallery`, plus PageSpeed Insights field data for the production URL, before/after each change.
