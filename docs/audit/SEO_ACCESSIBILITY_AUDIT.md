# SEO & Accessibility Audit — Phase 0

**Audit date:** 2026-12-11 · Based on rendered HTML from a local production build plus source review. No automated a11y scanner (axe/Lighthouse) was run; findings are manual.

## Part A — SEO

### Measured (rendered HTML / HTTP)

| Check | Result |
|---|---|
| `robots.txt` | **404 (missing)** |
| `sitemap.xml` | **404 (missing)** |
| `<html lang>` | `th` (correct; Thai only) |
| Title template | `%s \| โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์`. **ITA pages duplicate the school name** because their title already contains it: `O1 โครงสร้าง \| ITA โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ \| โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์` |
| Meta description | Homepage yes; ITA, staff, and e-learning pages yes; `/about`, `/gallery`, `/ita`, `/staff-gallery` inherit the homepage description (duplicates) |
| Canonical | **None on any page** |
| hreflang | None (no EN version yet) |
| `metadataBase` | **Not set**. `og:image` renders as `http://localhost:3000/logo.png` in the build |
| OG image | `logo.png` (square 1000×1000) declared as 1200×630. Mismatched dimensions |
| ITA OG image | `http://localhost:3000/@/public/ITABanner/B-O1.jpg`: **broken** |
| Structured data | None. Recommended: `School` / `EducationalOrganization` (name, address, telephone, logo, sameAs) |
| Headings | **Two `<h1>` per page**: the header logo text is an `<h1>` on every page. `/ita` main title is an `<h2>` |
| Keywords meta | Present (ignored by Google); contains a typo "เกาะจันทร์์" |
| URL structure | Clean, stable (`/ita/O1`, `/gallery`). Thai-encoded slugs for e-learning subjects (acceptable) |
| Production domain | `bansamyaek2026-school.vercel.app` (Vercel subdomain). **Does the school have an official domain** (e.g., `.ac.th` / `.go.th`)? Affects canonical and sitemap |

### SEO recommendations

1. Add `metadataBase` (production URL) and `alternates.canonical` per page.
2. Add `app/robots.ts` and `app/sitemap.ts` (include ITA O1–O43, staff, e-learning).
3. Per-page `title`/`description` for `/about`, `/gallery`, `/ita`, `/staff-gallery`, `/e-learning`.
4. Remove the school name from ITA page titles (the template already appends it).
5. Make the header school name a `<p>`/`<span>` and give each page exactly one `<h1>`.
6. Proper 1200×630 OG image; per-ITA OG via `opengraph-image` or correct `/ITABanner/...` path.
7. JSON-LD `School` schema in the root layout.
8. Publish vision/mission/history as HTML text on `/about` (currently PDF-only, not indexable as page content).
9. When EN is added: `/th` + `/en` with `hreflang` (`th`, `en`, `x-default`) and preserved redirects from current URLs.

## Part B — Accessibility (target WCAG 2.2 AA)

### Failures / high-severity

| # | WCAG | Finding | Location |
|---|---|---|---|
| A1 | 1.4.4 Resize Text | Pinch-zoom disabled (`maximum-scale=1, user-scalable=no`) | `app/layout.tsx:46-51` |
| A2 | 4.1.2 Name, Role, Value | **12 of 16 buttons on the homepage have no accessible name** (icon-only arrows, carousel dots) | HeroCarousel, AwardsHero |
| A3 | 2.2.2 Pause, Stop, Hide | Two auto-advancing carousels (5 s, 6 s) with no pause control; not paused on hover/focus | HeroCarousel, AwardsHero |
| A4 | 2.3.3 / reduced motion | No `prefers-reduced-motion` handling (Ken Burns zoom, slide autoplay, hover scales, `animate-pulse`, bouncing bars) | global |
| A5 | 1.4.3 Contrast | Hero "เกี่ยวกับเรา" button: white text on `white/15` over a light gradient, nearly invisible (visually confirmed). Also likely low contrast: `text-gray-400` body text on white (Services, ITA), `text-stone-500` on `stone-900`, `text-orange-400` labels | Hero, Services, O28, Awards |
| A6 | 4.1.2 / 1.3.1 | Mobile menu toggle has no `aria-label`/`aria-expanded`/`aria-controls`; text glyphs ☰/✕ | `Header.tsx:68` |
| A7 | 2.1.1 / 2.4.3 | Gallery lightbox is not a dialog: no `role="dialog"`, no Esc to close, no focus trap/return, no arrow keys | `GalleryViewer.tsx` |
| A8 | 4.1.2 | Iframes without `title` (Google Map, Drive preview, Google Forms, video player) | Location, ItaDetailContent, O8, O28, VideoPlayerCard |
| A9 | 2.5.8 Target Size | Carousel dots are 8–12px tall | HeroCarousel, AwardsHero |
| A10 | 1.1.1 Non-text content | Carousel images all share alt "Bansamyaek Activity"; award alt = raw file name; director alt prefixed with `"ddd__"`; staff alts = file names incl. extension | various |
| A11 | 4.1.1 / 1.3.1 | Nested landmarks: layout `<main>` wraps page `<main>`; homepage has **3 `<main>`** elements | layout + pages |
| A12 | 2.4.1 Bypass Blocks | No "skip to content" link | layout |
| A13 | 1.3.1 | Heading hierarchy skips (h1 → h4 in footer before content; h3/h4 without h2 in Services) | Footer, Services |
| A14 | 4.1.2 | `<button>` nested inside `<a>` (Hero CTAs) | `Hero.tsx` |
| A15 | 2.4.4 / 3.2.5 | Links open in new tabs without warning (all Services, incl. internal) | Services, O9, O18, Footer |
| A16 | 3.1.2 Language of Parts | English fragments (e.g., "Bansamyaek School", "Philosophy") not marked `lang="en"` (minor) | Header, About |
| A17 | 2.4.7 Focus Visible | Default focus rings exist; search input removes outline (`outline-none`) and replaces it with a faint `ring-orange-500/10` | GetItaSearchFilter |
| A18 | 1.3.1 Labels | ITA search input has only a placeholder, no `<label>`/`aria-label` | GetItaSearchFilter |

### Positive

- `lang="th"` set; Sarabun is highly legible; all `<img>` have an `alt` attribute (quality varies); semantic `<nav>`, `<footer>`, `<section>` used; YouTube uses a lite facade.

### Accessibility recommendations (priority order)

1. Remove the zoom lock; add a skip link; fix nested `<main>`; one `<h1>` per page.
2. Accessible names for all icon buttons; `aria-expanded` on the mobile menu.
3. Carousels: pause button, pause on hover/focus, no autoplay when `prefers-reduced-motion: reduce`.
4. Accessible dialog for the lightbox (native `<dialog>` or Radix Dialog).
5. `title` on all iframes; a `<label>` on ITA search.
6. Contrast pass with the new design tokens (target 4.5:1 body, 3:1 large text/UI).
7. Run axe + Lighthouse a11y in Phase 5 and keyboard-only walkthroughs.
