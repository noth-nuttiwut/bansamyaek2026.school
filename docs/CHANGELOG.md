# Changelog

## Splash text and poster dates (2026-12-16, owner request)

- Default splash: the line under the school name now shows the education service area office instead of the district (owner edit), taken from the footer's existing Thai and English text so /en shows it in English.
- The built-in royal cremation poster now ends on 20 Dec 2026 instead of 21 Dec, matching the owner's row in the "หน้าต้อนรับ" tab. With the same image and dates, the sheet's row replaces the built-in one once it is valid.
- After the owner's row went live, the built-in poster was removed (owner decision): the sheet is now the only place to set event splashes, so its hide checkbox and dates always apply. If the sheet cannot be reached, the default splash is shown.

## Splash images managed from the announcements sheet (branch `feat/splash-sheet`, 2026-12-16, approved by the owner)

- New tab "หน้าต้อนรับ" (guide ก7 and ข4): name, image (Drive link, or a Facebook image address saved to Drive as for news covers), start and end date, image description (required), hide. Every field is required; rows longer than 31 days and overlapping rows get a warning (on overlapping days the lower row wins). The feed's new `splash` key lists current and upcoming rows only.
- The script reads each image's pixel size from the file header (PNG, GIF, WebP, JPEG with EXIF rotation) once and remembers it, so the splash box is sized before the image loads. The website sizes that box from the proportions in CSS (it was collapsed to nothing until the image arrived, which could show only the button on a black screen).
- Website: `splash` is optional in the feed and validated (id, dates, Drive id, description); built-in events in `lib/splash.ts` still apply, and on a shared day the sheet's row wins. If the sheet cannot be reached, only the built-in events and the default are used.
- The menu item is now "เปิดการเก็บรูปจาก Facebook อัตโนมัติ" (same trigger function, so an existing trigger keeps working).
- Checks: Apps Script stub tests (news, announcements, covers, new splash tab incl. image sizes) pass; build against a mock feed: sheet row over the built-in event on 16 Dec, built-in on 18 Dec, upcoming row on 2 Jan, default otherwise, malformed rows dropped; image box reserved before load (960×640 at 150 ms); axe 0 violations on the visible splash (3 variants) and on /, /news (12 runs); smoke test 0 failures.

## Splash screen before the site (branch `feat/splash`, 2026-12-16, owner request)

- Shown once per browser session, on whichever page the visitor opens first; it closes by itself (4.5 s default, 5 s during an event) with a fade and blur, or at once with "เข้าสู่เว็บไซต์" / Escape. Focus stays on the button while it is open; with reduced motion it closes without animation; without JavaScript it is never shown.
- Default: school logo, Thai and English name and location on a pink background (pink as the main colour, owner request; names and location from the existing site text).
- Events in `lib/splash.ts` (dates inclusive, Thailand time): 16–21 Dec 2026 shows the school's royal cremation ceremony poster (Drive file from the news cover). The date is checked in the browser by an inline script before the first paint, so static and cached pages switch on the right day; no client bundle is added.
- Checks: tsc, lint, build clean; Chrome: both variants at 390 and 1440 px, Thai and English, auto close, Escape, Tab kept on the button, no repeat after reload in the same session, the default before the event (10 Dec simulated) and after it (25 Dec simulated), poster not downloaded while the default is shown before the event; axe 0 violations on the visible splash (4 runs) and on /, /news (12 runs); smoke test 0 failures (85 pages). Lighthouse mobile, home, local, median of 3: main 94 / LCP 2.4 s / TBT 210 ms, this branch 94 / LCP 2.4 s / TBT 220 ms (a first version with blurred entrances scored 82 / 3.7 s / 580 ms, so entrances animate opacity and position only).

## News page `/news` from the announcements sheet (branch `feat/news`, 2026-12-15, approved by the owner)

Teachers add school news (already posted on the school's Facebook page) as rows in a new "ข่าว" tab of the same sheet as announcements; guide section ก5 (one-time update) and ข3 in `docs/guides/announcements-setup.th.md`. Layout as in the mockups approved on 2026-12-15.

- `/news` (and `/en/news`, Thai content, noindex): category filter (กิจกรรม / ประกาศ / รางวัล–ผลงาน, with counts), the newest item as a large card, a 3-column grid, "ดูข่าวเพิ่มเติม" (10 items, then 9 more; focus moves to the first new card), the 6 latest "สารบ้านสามแยก" issues and a link to the Facebook page.
- Each card links to its Facebook post (new tab); the title is the only link and its area covers the card. No cover photo: a category-coloured panel with the school logo.
- Homepage: the 3 latest news cards replace the click-to-load Facebook box, newsletters move below them, announcements stay on the right; phones show compact rows. Until the sheet has news, the homepage looks as before (newsletters and Facebook box). Section title "ข่าวและกิจกรรมล่าสุด".
- Menu and footer "ข่าวสาร" now open `/news` (still highlighted on `/ita/O7`, the newsletter page). `/news` added to the sitemap and smoke test.
- Data: `lib/news.ts` (types, Facebook-host check, sorting), parsing in `lib/announcements.ts`: only https Facebook links and Drive file ids are kept; rows without a valid title, date or category are dropped. A feed without `news` (the deployed script until it is updated) means no news, not an error. Newsletter helper moved to `lib/newsletters.ts`.
- Apps Script: new tab "ข่าว" (category list, date check, hide checkbox) and status messages; it needs a new deployment version to serve `news`.
- Covers are cropped from the top (owner request, 2026-12-15), so portrait posters keep their heading.
- Covers from Facebook (owner request, 2026-12-15): Facebook post pages need a login and their image links (`*.fbcdn.net`) expire after some weeks, so the site never links to Facebook images. A teacher pastes the image address ("Copy image address") into the cover cell; the script downloads it once into the "รูปปกข่าว" folder, shares it "anyone with the link" and replaces the cell with the Drive link. It runs from the menu check and, after the owner turns it on (menu item, guide ก6), from an installable on-edit trigger that runs as the owner. Only Facebook CDN hosts are fetched, images only (JPEG/PNG/WebP/GIF, up to 15 MB); expired links, non-images and post links pasted as covers get a status message. New permissions on first run: external requests, Drive write, triggers.
- Checks: tsc, lint, build clean; Apps Script tested with stubbed Google services (with and without the tab); with a mock feed of 15 sample rows: smoke test 0 failures (85 pages, 222 requests), axe 0 violations on 30 runs (/news, /, /ita/O7, Thai/English, light/dark, desktop/phone), no overflow at 360–1440 px, filter and "more" tested in Chrome without console errors; empty-sheet state checked.

## Palette B: brighter pink, navy dark theme (branch `design/palette-b`, 2026-12-14, chosen by the owner)

- The owner compared four colour options on screenshots of the real site and chose B: the same pink and navy hues, brighter, with dark bands one step lighter (plum `#350024` → `#510039`). Details in `docs/design/DESIGN_SYSTEM.md` §7c.
- Dark theme is now tinted navy instead of plum, at the owner's request, so the site shows both school colours; pink stays for buttons, links and the photo bands.
- Highlighted motto words: `pink-300` (pink-400 would fail contrast on the lighter band).
- Only colour values changed: `app/globals.css`, `scripts/design-tokens/{build,themes}.mjs`, dark `themeColor` in `views/site-shell.tsx`.
- Checks: contrast script passes for all palettes; build, tsc, lint clean; smoke test 0 failures (81 pages, 212 requests); screenshots of /, /about at 1440 and 390 px, light and dark, reviewed.

## Homepage hero: school building photo (branch `feat/hero-building`, 2026-12-13, chosen by the owner)

- Hero photo is now "อาคารเรียน 5" from the school's Drive folder (`public/hero/building.jpg`, 1479×1109, EXIF stripped, no people in frame). It replaces the classroom photo (`public/hero/classroom.jpg`, removed); the owner compared six building photos and a slideshow, and chose one fixed photo.
- Crop `object-[70%_45%]` keeps the "บ้านสามแยก" balcony sign in the uncovered right side on desktop. Alt text: "อาคารเรียนโรงเรียนบ้านสามแยก" / "Bansamyaek School classroom building" (English draft, owner review).
- Source file is 1479 px wide, a little soft on large high-density screens; replace it if a full-resolution original turns up.
- Checks: build, tsc, lint clean; smoke test 0 failures (81 pages, 212 requests); axe 0 violations on / and /en; no overflow at 360–1440 px, light and dark.

## Teacher-managed announcements (branch `feat/announcements`, 2026-12-13, approved by the owner)

Teachers publish official announcements and short urgent notices themselves in a Google Sheet; setup and use in `docs/guides/announcements-setup.th.md` (Thai, for teachers).

- `/announcements` (and `/en/announcements`, Thai content, noindex): the pinned or newest announcement, then every announcement by year with search (ignores spaces, Thai digits match Arabic), year and category filters. Earlier announcements stay available.
- `/announcements/<id>`: a PDF opens in the page on large screens (Drive viewer, lazy) and as a tappable first-page preview on phones; documents made of page images show every page at full width. Unknown ids return 404.
- Homepage "ประกาศโรงเรียน" box: the pinned (else newest) announcement with a first-page preview, the next 3, and a link to all. "ประกาศ" added to the main menu and footer.
- Notice bar under the header on every page: "ด่วน" (pink, cannot be dismissed) and "แจ้งเพื่อทราบ" (blue, dismissible, remembered per device without a hydration change). Shown between optional start and end dates.
- Data: `lib/announcements.ts` validates the feed (Drive ids, ISO dates, https or site-path links only; text is rendered as text). Until the Apps Script URL is set, or if it cannot be reached, the 2570 procurement plan stored in the repository is shown and there are no notices. With the feed configured, pages revalidate every 5 minutes (was 10).
- Apps Script `scripts/apps-script/announcements.gs`: builds the JSON (public fields only), creates the two tabs with checkboxes and date checks, and writes a status per row (unshared or missing files, folder links, duplicates, bad dates). Converts Buddhist-era years.
- Checks: tsc, lint, build clean; smoke test 0 failures (83 sitemap pages, 218 requests); axe 0 violations on 90 runs (15 page types incl. the new pages, Thai/English, light/dark, desktop/phone); Apps Script logic tested with stubbed Google services; search, filters and notice dismissal tested in Chrome against a mock feed.
- 2026-12-15: connected to the school's sheet "ประกาศเว็บไซต์โรงเรียน" (Apps Script web app URL in `lib/announcements.ts`). First real rows: the e-bidding notice of 15 Dec 2569 and the 2570 procurement plan (moved from the repository fallback; its address is now `/announcements/<first Drive file id>`). setupSheets now sets the Thai locale: the sheet was created with the United States locale, where 9/12/2569 reads as 12 September. Checks against the live feed: build clean, smoke test 0 failures (84 pages, 219 requests), axe 0 violations on home, list and detail pages.
- 2026-12-15: alert links that use this site's full address (e.g. a URL copied from the browser) are turned into site paths, so they open in the same tab and in the reader's language. Checked with the live alert: link `/announcements/<id>` on Thai pages and `/en/announcements/<id>` on English pages, axe 0 violations (12 runs), smoke test 0 failures, dismiss button hides the bar and is remembered.

## Pink-primary palette (branch `design/theme-pink-primary`, 2026-12-12, chosen by the owner)

- Highlighted motto words on dark bands (homepage hero, /about vision) are `pink-400` (`--band-highlight`) instead of `navy-300`, at the owner's request: the light blue did not stand out from the white text.

- Refactor: dark-band, brand-mark and glow colours read tokens instead of raw palette classes (24 files). Computed colours of every element on 18 pages, light and dark, were compared before and after: identical except the icon on the homepage contact card's white chips (navy-800 → navy-900, like the other white chips).
- `scripts/design-tokens/themes.mjs` generates and contrast-checks both palettes; it reproduces all 67 navy values in use.
- `app/globals.css` carries the pink-primary values on this branch (see `docs/design/DESIGN_SYSTEM.md` §7b).
- Checks on the pink build: build, tsc, lint clean; smoke test 0 failures (81 pages, 212 requests); axe 0 violations on 96 runs; keyboard focus audit (real Tab, 32 URLs × 1280/390) clean.

## Phase 8 — QA (branch `qa/phase-8`, 2026-12-12)

Results, measurements and follow-ups in `docs/QA_REPORT.md`.

- axe (WCAG 2.2 AA): 0 violations on 96 runs (16 page types, Thai/English, light/dark, desktop/phone). Fixed: top bar outside landmarks (every page) and a play button hidden from screen readers (homepage video).
- Homepage video: own click-to-play player replaces `react-lite-youtube-embed` (one dependency less; YouTube is contacted only after pressing play).
- Visible keyboard focus on the language switch and on video posters (outlines were clipped or covered).
- Builds outside Vercel used a dead domain in canonical URLs and the sitemap; fallback now the production domain.
- New `npm run test:smoke` (routes, sitemap, SEO tags, redirects, 404s), also run in CI.
- Lighthouse mobile vs current production code (median of 3, lab): home LCP 5.4 s → 2.3 s, Flowchart lesson 12.9 MB → 0.4 MB, accessibility 100 on all measured pages.

## Phase 7 — E-Learning pages (branch `design/phase-7-elearning`, 2026-12-12)

Approved by the owner; details and measurements in `docs/design/PHASE7_ELEARNING_PROPOSAL.md` §4.

- Subject pages load nothing from Facebook until the visitor presses play (3 MB → 0 KB on arrival); every lesson has its own heading and link (`#lesson-N`); unknown subjects return 404.
- The Flowchart lesson (about 13 MB) starts with a button instead of downloading on arrival; player frame corrected to 16:9.
- 46 files the lesson does not use (Flash sources, a Windows `.exe`, a PowerPoint file, images and an unreachable standalone quiz) moved from `public/flash-player/` to `archive/flash-player/`: 170 MB → 7.3 MB published. Nothing deleted.
- `/e-learning` redesigned with subject cards; English E-Learning pages translated (lesson content stays Thai) and indexable.

## Phase 6 — Staff pages (branch `design/phase-6-staff`, 2026-12-12)

Approved by the owner; details and measurements in `docs/design/PHASE6_STAFF_PROPOSAL.md` §4.

- Staff data from the Drive staff folders only (`lib/staff.ts`), with positions from the official staff poster; the outdated names typed into `/staff` are gone.
- `/staff-gallery` rebuilt: director, everyone with position and departments, department cards and the official poster (resized; 24 MB → ~100–250 KB).
- `/staff/<department>` rebuilt with department switching; unknown departments return 404. `/staff` lists all departments from Drive.
- Slogans that are not from the school's documents removed.
- First load on phones: LCP 4.1–4.3 s → 0.53–0.57 s (empty image cache, local lab).
- English staff pages translated (names and positions stay Thai) and indexable.
- Grade levels changed to อนุบาล 2 – ประถมศึกษาปีที่ 6, as in the school's history document (owner, 2026-12-12).

## Phase 5 — Activity gallery (branch `design/phase-5-gallery`, 2026-12-12)

Approved by the owner; details and measurements in `docs/design/PHASE5_GALLERY_PROPOSAL.md` §4.

- `/gallery` redesigned as an album overview; new album pages `/gallery/<album>` (static, shareable, in the sitemap with hreflang).
- Accessible lightbox on a native `<dialog>` with swipe, keyboard, tap-outside-to-close and preloading of neighbouring photos.
- Photos named "album + position" instead of file names.
- Faster first load: the image optimizer starts from Google's resized copy instead of the full-size file (first album LCP 4.3 s → 0.56 s on an empty cache, local lab).
- English gallery pages translated (album names stay Thai) and indexable.

## Phase 4 follow-up (branch `design/phase-4-about`, 2026-12-11)

- Video band back to the original school video (the other one shows a former director).
- `/about`: classroom count and the unnumbered structure on the site plan removed (owner: no current data / not needed).
- Homepage vision and history cards now link to the matching `/about` sections.
- Homepage notices: ITA entry removed; procurement document pages shown as large previews.

## Phase 4 — About page, video and contact (branch `design/phase-4-about`, 2026-12-11)

Approved by the owner; answers and verification in `docs/design/PHASE4_ABOUT_CONTACT_PROPOSAL.md` §6.

- `/about` rebuilt from the school's history and vision PDFs: facts, philosophy and colours, vision, 9 missions, history timeline, service area, director and the original PDFs. Content lives in `lib/about.ts`.
- Interactive site plan (`components/about/SiteMap.tsx`), redrawn in SVG from the PDF plan; place 14 updated to the multipurpose building (dome) at the owner's request.
- Homepage: separate video band (the owner's chosen video, correct title, YouTube channel link) and a redesigned contact section with call / e-mail / directions tiles and a click-to-load map card.
- `lib/director.ts` shared by the homepage and /about; PDF links shared via `ABOUT_PDFS`.
- The video facade renders when scrolled near, keeping its thumbnail out of the first load (homepage images unchanged at 86/190 KB).

## Phase 3 — Homepage redesign and Thai/English (branch `design/phase-3-landing`, 2026-12-11)

Approved by the owner (answers recorded in `docs/design/PHASE3_LANDING_PROPOSAL.md` §10.1). Verified against a local production build in headless Chrome. Details and measurements: §10 of that document.

### Bilingual
- English at `/en/...`; every existing Thai URL is unchanged. `/th/...` redirects (308) to the unprefixed URL.
- Two static root layouts (`app/(th)`, `app/(en)`) with page code in `views/`. A first version using `app/[lang]` + rewrites was replaced because Next.js 16.5 client routing looped on 404 prefetches (~1,000 requests each for /gallery and /e-learning).
- Typed dictionaries (`dictionaries/th.ts`, `en.ts`); locale-aware links, dates (`th-TH` Buddhist calendar / `en-GB`), metadata, `og:locale` and JSON-LD.
- Homepage translated (hreflang th/en/x-default, both in the sitemap). Other English pages show Thai content with `lang="th"` and an "available in Thai" notice, and are `noindex, follow` until translated.
- Language switch in the top bar keeps the current page.
- English drafts for the motto, philosophy, affiliation, departments and footer are listed for owner review (§10.5).

### Homepage
- New order: top bar, header with 8 items, static hero photo with the school name as `h1`, quick links, latest newsletters (O7) + official notices + Facebook posts, director and philosophy, grade levels (อนุบาล 1 – ป.6) with vision/history and departments, activity mosaic, teacher achievements, contact.
- Facebook posts via the Page Plugin, loaded only on click (no token, no requests to Facebook before the click). The Google Map also loads only on click. Focus moves into the frame after loading.
- Mobile menu: Escape closes it and returns focus to the button.
- One phone format (038 209 086) everywhere; the footer aligns with the page content width.
- Removed both carousels, `framer-motion` and the carousel hooks.

### Measured (lab, local, no throttling)
- LCP 1,584 → ~190 ms (390px), 2,136 → ~195 ms (1440px). JS 192 → 161 KB / 201 → 165 KB. Images on first load 220 → 86 KB / 624 → 190 KB. CLS 0.
- Route check: 128 requests, 0 failures. Lint 0 problems, typecheck and build pass.

## Phase 2 — Design system and dark mode (branch `design/phase-2-design-system`, 2026-12-11)

Approved by the owner. Verified against a local production build in headless Chrome (light and dark, 390px and 1440px).

### Design
- Navy blue + pink school colors (from the logo) replace orange across every page. Gold is kept only for procurement/award badges.
- Semantic light/dark tokens in `app/globals.css`; generated and WCAG-checked by `scripts/design-tokens/`.
- **Dark mode:** follows the OS by default, header toggle saves the choice, applied before first paint (no flash).
- Fonts: IBM Plex Sans Thai (headings, 600/700) + Sarabun (body, 400/500/600, now with Latin glyphs). Dropped unused Sarabun 700/italic and fake 900 weights. Generated font files: 32 files / 300 KB → 20 files / 161 KB. Homepage downloads 10 font files (~109 KB, measured).
- CSS: 80.2 KB → 67.2 KB (build output, uncompressed).
- Emoji icons replaced with Lucide. Hover lift/scale and pulsing effects removed. Very large radii reduced.
- Shared `ItaPageHeader` (6 ITA pages) and `buttonStyles`.
- Footer: computed year, links to ITA and the privacy policy (O10), "E-Leaning" typo fixed. Header: "ทำเนียบบุคคลากร" typo fixed.
- Heading order fixed on `/ita` (h2 sections, h3 cards), and the O5/O8/O18 pages.

### ITA pages (owner-approved redesign)
- **Section colors:** each of the 12 sections has its own accent color and icon (96 contrast checks pass in light and dark). Color is never the only cue.
- **/ita:** sticky jump bar to the 12 sections, compact cards (page height at 1440px: ~7,600px → ~4,400px, measured), counts of sections/items/files, search also matches section names and announces the result count to screen readers. Hand-built items (O5, O8, O9, O18, O28) show "หน้าข้อมูล" instead of "0 ไฟล์". A failed Drive fetch shows a message instead of an empty page.
- **/ita/O… document viewer:** files grouped by Drive subfolder (O25 and O41 were flattened and mixed), file-type badges, a filter when there are more than 8 files, and a toolbar with file x/y, previous/next, open in new tab and download. Phones/tablets get a full-width list and a full-screen viewer (native `<dialog>`: Esc, arrow keys, focus returns to the list). Image-only folders (O7, 142 newsletters) are a newest-first thumbnail gallery with a full-size viewer; the old list put the oldest issue first. Google Docs links (the O27 .doc) now open in the Drive preview.
- Every ITA page header: breadcrumb (ITA › section › code), section icon and color.

### Structure
- `components/GeminiGen/` split into `components/{layout,home,ita,gallery,e-learning,ui}`; `libs/` → `lib/`; hooks moved to `hooks/`; unclear names fixed (`GetItaSearchFilter` → `ItaSearchFilter`, `Services` → `OnlineServices`). No route or public URL changed. README documents the structure.
- Removed 22 unreferenced top-level `public/` files (~39 MB: old banners, QR codes, icons, `logo.gif`, Next/Vercel starter SVGs), approved by the owner. Kept `logo.png`, `ITABanner/` (OG images), `announcements/`, and `public/flash-player/` (owner decision Q4).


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
- framer-motion removal, hero LCP work, design system (navy blue + pink), bilingual routing → later phases.
- Lighthouse / Core Web Vitals not yet measured.
