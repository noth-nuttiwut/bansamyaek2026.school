# Responsive Audit — Phase 0

**Audit date:** 2026-12-11

## 1. Verification status

| Viewport | Method | Status |
|---|---|---|
| 1440px | Headless Chrome screenshot of local prod build | **Visually checked** (homepage) |
| 768px | Headless Chrome screenshot | Captured; layout reflows to single column as expected |
| 360 / 390px | Headless Chrome screenshot | **INCONCLUSIVE.** Headless Chrome enforces a minimum window width, so the page was laid out wider than 360/390px and cropped. The right-side cut-off seen in those images is a tool artifact, not proof of overflow |
| 1024px | — | Not tested |

**Update 2026-12-11:** Re-tested the homepage with Chrome DevTools Protocol device emulation (`Emulation.setDeviceMetricsOverride`) at 360×780, 390×844, 768×1024 and 1440×900: `documentElement.scrollWidth === innerWidth` at all four, so **no horizontal overflow on the homepage**. Other pages are still untested at mobile widths (Phase 5).

## 2. Source-level findings

| # | Area | Finding | Risk |
|---|---|---|---|
| R1 | `app/layout.tsx` viewport | `maximumScale: 1, userScalable: false` disables pinch-zoom | **WCAG 1.4.4 failure**; hurts older parents/teachers on phones |
| R2 | Header | `h-20` fixed bar + logo + 2-line name; mobile menu toggled by glyph ☰. Fine structurally; no focus management | Low |
| R3 | `HeroCarousel` | Fixed `h-[500px] md:h-[650px]`; on short landscape phones it fills more than the screen and pushes all content below the fold | Medium |
| R4 | `Hero.tsx` | Fixed `h-[600px]` with a 5-line `text-4xl` heading. On 360px each forced `<br/>` line must fit within about 328px; long Thai lines may wrap into 7–8 lines and be clipped by `overflow-hidden` | Medium. **Verify on device** |
| R5 | `AwardsHero` | `h-[40vh]` with `object-contain` → small image with large empty bands on mobile; arrow buttons (`p-4` + 32px icon) cover a large share of a 360px image | Medium |
| R6 | `/ita` cards | `p-10` + `rounded-[3rem]` + `text-2xl` → about 1 card per screen on mobile; 43 items means very long scrolling | Medium (UX) |
| R7 | `/ita/[id]` | File list height `h-[15vh]`/`h-[30vh]` on mobile → only 1–3 items visible in a nested scroll area; PDF iframe `aspect-[1/1.4]` | Medium |
| R8 | `/ita/O8`, `/ita/O28` | Google Form iframes `h-[65–70vh]` nested inside a scrolling page: double scrolling on mobile | Low–Medium |
| R9 | `/ita/O5` | `section` adds `px-6` inside an already `px-6` container; map label absolutely positioned over the map at small widths | Low |
| R10 | `/e-learning/[subject]` | Re-declares `viewport` (inconsistent with root); sticky sub-nav `top-0` collides with the sticky site header (`top-0 z-50`) | Medium. **Verify** |
| R11 | Gallery lightbox | Prev/next buttons `p-4` + 32px over the image on small screens; no swipe support | Low |
| R12 | Footer | `grid-cols-1 md:grid-cols-4` fine | — |
| R13 | Touch targets | Carousel dots are 8–12px tall (`h-2`, `h-3`), below the WCAG 2.2 target size of 24×24 CSS px | **WCAG 2.5.8** |

## 3. Breakpoint usage

Tailwind defaults (`sm 640`, `md 768`, `lg 1024`). Content max-widths vary per page: `max-w-4xl`, `5xl`, `6xl`, `7xl`. No consistent container component. Recommendation: a single `Container` with two widths (content 72rem, prose 48rem).

## 4. Recommendations (for Phase 2/3, awaiting approval)

1. Remove the zoom lock (1-line change, high accessibility value).
2. Use `svh`/`min-h` with clamps for hero heights instead of fixed pixel heights.
3. Compact list layout for ITA on mobile (rows instead of large cards).
4. Replace nested scroll areas with full-height document views plus an "open in new tab / download" action.
5. Test matrix in Phase 5: 360, 390, 768, 1024, 1440 using Chrome DevTools device mode or Playwright with real viewport emulation.
