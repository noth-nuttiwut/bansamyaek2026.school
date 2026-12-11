# Changelog

## Phase 1 — Technical modernization (branch `chore/phase-1-modernization`, 2026-12-11)

All changes were verified against a local production build (`next build` + `next start`) and in headless Chrome. URLs, content, and Drive-based publishing are unchanged.

### Security
- **Next.js 16.1.4 → 16.5.1, React 19.2.3 → 19.3.1**, eslint-config-next 16.5.1, `npm audit fix`. `npm audit`: 17 vulnerabilities (2 critical) → **0**.
- Ruffle (Flash emulator) pinned to `@ruffle-rs/ruffle@0.8.0` with an SRI hash (was an unpinned CDN script). Removed the unused `FlashPlayer.tsx`.
- Baseline security headers (nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy). `X-Powered-By` removed. CSP deferred (needs a Report-Only rollout because of Google/YouTube embeds and Ruffle WASM).
- Removed unused remote image hosts from `next.config.ts`.

### Bug fixes
- ITA detail: the document list re-ordered on every click (props mutated by `reverse()`); empty folders crashed the page.
- Hooks after early returns (`VideoPlayerCard`, `GalleryViewer`); wrong e-learning lesson number (string concatenation).
- `/staff/general` junk route removed; unknown staff slugs return 404.
- `app/404.tsx` (unused) replaced by a real `app/not-found.tsx`; blank `loading.tsx` fixed.
- Dead buttons wired up (mobile "ติดต่อเรา" → `/ita/O5`; O8 "ตั้งคำถามใหม่" → Q&A form). No `<button>` inside `<a>`.

### Accessibility (WCAG 2.2 AA quick wins)
- Pinch-zoom re-enabled; skip link; one `<main>` and one `<h1>` per page; no skipped heading levels on the homepage.
- Carousels: pause/play control, pause on hover/focus, no autoplay with `prefers-reduced-motion`, labelled controls, 24 px dot targets. Homepage unnamed controls: 12 → 0.
- Gallery: image cards are buttons; lightbox is a modal dialog (Esc, arrow keys, focus trap and return).
- Mobile menu `aria-expanded`/`aria-controls`; `aria-current` on nav; iframe titles; ITA search label; improved alt text; Hero "เกี่ยวกับเรา" contrast; global reduced-motion CSS.

### SEO
- `metadataBase` from `VERCEL_PROJECT_PRODUCTION_URL` (fallback: previous og:url). Every route has its own title, description, canonical URL and Open Graph block. ITA titles no longer repeat the school name; broken OG image paths fixed.
- `robots.txt`, `sitemap.xml` (57 URLs), schema.org `School` JSON-LD.

### Code quality & tooling
- One validated Google Apps Script fetcher replaces six copies (malformed entries are dropped).
- ESLint: 85 problems (28 errors) → **0**. `npm run typecheck` added. GitHub Actions CI (lint, typecheck, build, audit).

### Content (owner decisions)
- School email → `bansamyaek68.school@gmail.com`.
- Homepage: latest procurement announcement section (FY2570 procurement plan, 9 Dec 2569).

### Not changed / deferred
- `public/flash-player/` and other unused `public/` assets kept (owner decision Q4).
- framer-motion removal, hero LCP work, design system (pink + light blue), bilingual routing → later phases.
- Lighthouse / Core Web Vitals not yet measured.
