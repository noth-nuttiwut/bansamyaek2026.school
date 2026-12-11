# Phase 3 — Landing Page and Bilingual Proposal

Status: **approved and implemented** on branch `design/phase-3-landing` (2026-12-11). Section 10 records the owner's answers, what was built, and where the implementation differs from this proposal: the routing in §6 was replaced, see §10.2.
Visual mockup: `docs/design/landing-preview.html`. Open it in a browser; the bottom-right controls switch TH/EN, light/dark and the review notes. It uses the school's real photos, newsletter titles, director name and procurement notice from the Drive data. English text in it is a draft, and words that need owner review are flagged.

## 1. Current landing page (measured 2026-12-11, local production build, headless Chrome, no network throttling)

| Metric | 390px | 1440px |
|---|---|---|
| LCP (lab, localhost) | 1,584 ms | 2,136 ms |
| LCP element | random activity photo in the client carousel | same |
| CLS | 0 | 0.009 |
| JS transferred | 192 KB | 201 KB |
| Images transferred (first load) | 220 KB | 624 KB |
| Fonts | 109 KB | 109 KB |
| Page height | 8,037 px | 5,659 px |

Localhost numbers hide network cost; on a real phone connection the LCP will be slower. Lighthouse/PageSpeed is not measured yet.

Findings:

1. **The first screen is a random photo carousel** (`ActivityCarousel` → `HeroCarousel`). It renders a "loading" box on the server, then picks 12 random photos in the browser after hydration. The LCP image is therefore discovered late, changes on every visit, and needs `framer-motion` (the only use of that library).
2. **The page `h1` is the slogan**, not the school name. The first `h2` is the director's name.
3. **No news on the homepage** apart from the procurement notice, even though staff publish a newsletter (O7, 142 issues) in Drive.
4. **Two autoplay carousels** (activities and awards). They are pausable and respect reduced motion, but they hide content and cost JS.
5. **Awards have no titles.** Drive file names are `LINE_ALBUM_…`, so captions show file names.
6. **Navigation has 4 items** (หน้าแรก, ทำเนียบบุคลากร, ITA, ภาพกิจกรรม). There is no route to About, E-Learning or contact from the header, and no language switch.
7. **Not stated anywhere:** grade levels offered, vision text on the page (only a PDF), contact in the first screen.

## 2. Proposed structure (top to bottom)

| # | Section | Content source | Notes |
|---|---|---|---|
| 1 | Top bar + header | `siteConfig` | Phone, email, ITA link, ไทย/EN switch. Nav: หน้าแรก, เกี่ยวกับโรงเรียน, ข่าวสาร (→ /ita/O7), บุคลากร, ITA, ภาพกิจกรรม, E-Learning, ติดต่อ (→ /#contact). Mobile: menu button + language switch. |
| 2 | Hero | 1–3 owner-chosen photos (static, in `public/hero/`) | `h1` = school name; English name; affiliation; the existing slogan (unchanged wording); CTAs "รู้จักโรงเรียน" and "ข้อมูลสาธารณะ (ITA)". Server-rendered, `priority` image. |
| 3 | Quick links | static | ITA/OIT, สารบ้านสามแยก, E-Learning, ติดต่อ. Visible in the first screen on phones. |
| 4 | News & notices | O7 (Drive, newest 4) + `lib/announcements.ts` | Newsletter posters + official notices with dates. "ดูทั้งหมด" → /ita/O7. |
| 5 | Director | Drive staff folder | Photo, name, title, school philosophy. Optional 2–3 sentence message if the owner supplies it. |
| 6 | About the school | existing facts + PDFs | Philosophy, vision/mission (existing PDF), 4 administration departments, **grade levels (shown only when the owner provides them)**. |
| 7 | Activities | Drive gallery (5 photos) | Static mosaic with real folder names as captions; link to /gallery. |
| 8 | Achievements | Drive awards | Static grid. Captions only when real titles exist. |
| 9 | Visit & contact (`#contact`) | `siteConfig` | Video (loads on click, existing lite embed), address/phone/email, map that loads on click. |
| 10 | Footer | existing | Unchanged content; English labels in EN. |

Removed from the homepage: the random activity carousel and the awards carousel (content moves into sections 7–8). Nothing is deleted from the site.

## 3. Visual direction

Same design system (navy + pink, Plex Thai + Sarabun, light/dark). Additions: a full-bleed photographic hero with a navy gradient (text contrast does not depend on the photo), overlapping quick-link cards, section "kickers" with a short pink rule, a newsletter poster grid, a static photo mosaic. No new colors. Motion: hover states only; no autoplay.

## 4. Component architecture

- `components/home/`: `HomeHero`, `QuickLinks`, `LatestNews` (server: O7 via `getItaData`), `DirectorMessage`, `SchoolIdentity`, `ActivityMosaic`, `Achievements`, `VisitContact`. All Server Components. The only client pieces stay small: the video facade and the click-to-load map.
- `components/layout/`: `TopBar`, `Header` (adds `LanguageSwitch`), `Footer`.
- Delete after the switch: `ActivityCarousel`, `HeroCarousel`, `AwardsHero`, `Hero` and the `framer-motion` dependency. Do this only once nothing imports them.
- Shared data helpers: reuse `lib/driveFiles.ts` (`driveImageUrl`) for newsletter and gallery images.

## 5. Responsive strategy

Mobile-first. Quick links 2×2 on phones and 4 across from 900px. Hero is bottom-aligned on phones (text over the lower gradient) and left-aligned on desktop. The news grid is 2 columns on phones and 4 + a notice column on desktop. The mosaic is 2 columns on phones and 1 large + 4 small on desktop. Verify at 360/390/768/1024/1440, light and dark, TH and EN.

## 6. Bilingual architecture (recommended: native Next.js, no new dependency)

> Superseded in part: the `app/[lang]` + rewrite routing below was built first and then replaced by two static route trees. See §10.2.

- **Routing:** move pages under `app/[lang]/` (`th`, `en`). A `proxy.ts` **rewrites** unprefixed URLs to `/th/...` internally, so every current Thai URL stays exactly the same (`/`, `/ita/O7`, `/about` …). English lives at `/en/...`. `/th/...` redirects (308) to the unprefixed URL so there is one canonical Thai URL. This follows the bundled Next.js 16 internationalization guide (`app/[lang]` + Proxy).
- **Strings:** typed dictionaries `dictionaries/th.ts` and `dictionaries/en.ts`, loaded server-side with `getDictionary(lang)`. Components receive strings as props; no scattered conditionals.
- **`<html lang>`** comes from the `[lang]` root layout. Metadata per locale with `alternates.languages` (hreflang th, en, x-default → Thai) and canonical per locale. Sitemap lists both.
- **Language switch** keeps the current path (`/ita/O7` ↔ `/en/ita/O7`).
- **Fallback (predictable):** every page exists in English with English navigation, headings and labels. Content that exists only in Thai (Drive documents, file names, newsletters, official notices) is shown in Thai with `lang="th"` and a short "Available in Thai" note. **No machine-translated official content.**
- **Dates:** `Intl.DateTimeFormat` (`th-TH` with the Buddhist calendar, `en-GB` Gregorian).
- **Alternative:** `next-intl` 4.17 (supports Next 16, `localePrefix: 'as-needed'`). It is mature, but it adds a dependency for features this site does not need.
- **Owner review list (Q6):** official English school name, affiliation, director title, slogan translation, department names, ITA section/item titles. They are shown with a review flag until confirmed.

## 7. Performance plan (targets to verify after implementation, not claims)

- LCP image is a static, preloaded hero photo (no client shuffle). Expected earlier LCP; to be measured.
- Remove `framer-motion` and the two carousels; expected smaller JS; to be measured.
- Third-party embeds (YouTube, Google Maps) load only on click.
- Newsletter/gallery images through `next/image` with sized Drive renditions (as on /ita/O7).
- Measure before/after with the same method as §1, plus Lighthouse mobile.

## 8. Implementation order (after approval)

1. i18n foundation: `app/[lang]`, `proxy.ts`, dictionaries, `<html lang>`, hreflang, sitemap. All existing URLs must return the same pages (scripted check of every route).
2. Header/top bar/footer with the language switch.
3. Homepage sections 2–9.
4. English strings for shared chrome and the homepage. Other pages get English chrome + Thai content with the "Available in Thai" note (Phase 4 translates page by page).
5. QA: build, lint, typecheck, route check, 5 widths × 2 themes × 2 languages, keyboard, measurements.

## 9. Questions for the owner

1. **Hero photos:** use 1–3 photos chosen by the school (ideally including the school building or front gate; the gallery has none), or pick from the current gallery?
2. **Grade levels and key facts** to show (e.g. levels taught). The section stays hidden until provided.
3. **Official English name:** "Bansamyaek School" (current site) or "Ban Sam Yaek School" (Google Maps)?
4. **Director's message** (optional, 2–3 sentences), or keep only the philosophy.
5. **Award titles:** rename the Drive files with real titles, or show images without captions.

## 10. Implementation record (2026-12-11)

### 10.1 Owner answers (§9)

1. Hero: the school's own building photo was not suitable; pick from the gallery. Used "เรียน 10" from บรรยากาศการเรียนการสอน (Drive id `1zIq03yg65GbTjPIGNvtXC_QJb5dAE8-r`), stored as `public/hero/classroom.jpg` (1706×960) so it is a static, preloaded LCP image.
2. Grade levels: **อนุบาล 1 – ประถมศึกษาปีที่ 6** (owner corrected an earlier "ป.1–ป.6").
3. English name: **Bansamyaek School**.
4. Director: philosophy only (ปญฺญา นรนํ รตนํ), no personal message.
5. Awards: images only, no captions. The Drive folder is "ผลงานของครู", so the section is titled ผลงานของครู.
6. Added during implementation: the owner asked whether Facebook posts can appear on the site, because the Facebook page is updated more often. Implemented as the Facebook Page Plugin behind a click-to-load button (§10.4).

### 10.2 Routing: two static root trees instead of `[lang]` + rewrites

The first build followed §6 (`app/[lang]` with unprefixed URLs rewritten to `/th`). It passed every server-side route check, but in the browser Next.js 16.5's client-side "optimistic routing" broke it: after visiting `/en`, the router learned that `/<segment>` matches `[lang]` and predicted `/gallery` as `[lang]="gallery"`. The prefetch requests for that guess returned 404 and were retried about 1,000 times each for `/gallery` and `/e-learning`.

Final structure, with no rewrites, no proxy and no `[lang]` segment:

```
app/(th)/layout.tsx              Thai root layout (<html lang="th">), serves the existing unprefixed URLs
app/(th)/ita/[id]/page.tsx …     thin route files
app/(en)/layout.tsx              English root layout (<html lang="en">)
app/(en)/en/page.tsx             English homepage (translated)
app/(en)/en/(thai-content)/…     English chrome, Thai content: <div lang="th"> + "available in Thai" notice
views/*.tsx                      the page implementations, shared by both trees; take `lang` as a prop
dictionaries/th.ts, en.ts        typed UI strings (th.ts defines the Dictionary type)
lib/i18n.ts                      locales, localizePath, languageAlternates, formatDate
```

- Route files are generated wrappers (`import View, { metadata } from '@/views/x'`). They contain no logic.
- `next.config.ts` keeps only the redirects `/th` and `/th/*` → unprefixed (308).
- Unknown URLs: `[...rest]/page.tsx` in each tree with `generateStaticParams() { return [] }` and `notFound()`, so the response is a real 404 with the localized page. (A dynamic catch-all streamed behind `loading.tsx` and returned 200.)
- Switching language is a full page load because the two languages use different root layouts. Navigation within one language stays client-side.

**Adding an English translation of a page (Phase 4):** move its route folder from `app/(en)/en/(thai-content)/` to `app/(en)/en/`, put its strings in both dictionaries, and pass `translated: true` to `pageMetadata`. That turns on hreflang and removes `noindex`.

### 10.3 SEO policy

- Canonical is always the URL of the page's own language.
- The homepage (`/`, `/en`) is translated: hreflang th, en, x-default (→ Thai), and both URLs are in the sitemap.
- English pages whose content is still Thai only are `noindex, follow` with no hreflang, so search engines do not index a Thai page twice. Their links are still followed.
- `og:locale` is `th_TH` or `en_GB`. The JSON-LD School name follows the page language.

### 10.4 Homepage as built

Top bar (phone, email, ITA, language switch) → header (8 items, desktop from 1280px, a menu button below that; Escape closes it and returns focus) → hero (static photo, school name, affiliation, motto, 2 CTAs) → 4 quick links → newsletters (newest 4 from O7, sorted by issue number), official notices (procurement + ITA), Facebook posts → director and philosophy → grade levels, vision/history PDFs, 4 departments → activity mosaic (5 chosen photos) → teacher achievements (8 images, no captions) → contact (video, address, phone, email, map).

**Facebook posts:** the official Page Plugin in an iframe, loaded only when the visitor presses "แสดงโพสต์จาก Facebook". No app id, access token or Facebook JavaScript SDK is needed. Nothing is requested from Facebook before the click (no cookies or tracking on page load, PDPA). Width is measured on click (180–500px, the plugin's limits). The Graph API alternative was rejected: it needs a page access token, app review and a server to refresh the token. The Google Map uses the same click-to-load pattern. After either button is pressed, focus moves into the new frame.

Removed: both carousels, `framer-motion`, the carousel hooks.

### 10.5 English text for owner review

Drafted by Claude, not official. Shown on `/en` only. The school's official names are not translated: Thai names stay in Thai with `lang="th"`, and newsletter titles are not translated or romanized.

| Thai source | English draft |
|---|---|
| ขับเคลื่อนด้วยนวัตกรรม ทำโรงเรียนให้เหมือนบ้าน ประสานสัมพันธ์ชุมชน ยกระดับผลการเรียนรู้ สู่ทักษะในอนาคต | Driven by innovation, a school that feels like home, united with the community, raising learning outcomes, toward future skills |
| ปัญญาเป็นแก้วของนรชน | Wisdom is the jewel of humankind. |
| สพป.ชลบุรี เขต 2 | Chon Buri Primary Educational Service Area Office 2 |
| ผู้อำนวยการโรงเรียนบ้านสามแยก | Director of Bansamyaek School |
| งานวิชาการ / งบประมาณ / บุคลากร / บริหารทั่วไป | Academic / Budget / Personnel / General Administration |
| อนุบาล 1 – ประถมศึกษาปีที่ 6 | Kindergarten 1 – Primary 6 |
| ผลงานของครู | Teacher achievements |
| สารบ้านสามแยก (newsletter) | not named in English: "Latest school newsletters" |
| footer tagline | Quality education that develops learners to international standards, rooted in Thai identity. |
| อ.เกาะจันทร์ จ.ชลบุรี | Ko Chan District, Chon Buri |

### 10.6 Verification (local production build, headless Chrome)

- `npm run typecheck`, `npm run lint` (0 problems), `next build` (exit 0).
- Route script: 128 requests, 0 failures. Every existing URL and its `/en` counterpart return 200 with the right `<html lang>`; canonical/noindex/hreflang as in §10.3; `/th…` redirects 308; unknown URLs return 404.
- Client navigation: no failed requests and no console errors on the homepage, after SPA navigation to /ita and /ita/O7, or on /en/ita/O7. (This test found the optimistic-routing 404 loop in §10.2.)
- Screenshots: 360 (EN, dark), 390 (TH, light), 768 (TH, light), 1024 (TH, dark), 1440 (EN, light). No horizontal overflow at any width.
- Keyboard: skip link first, logical Tab order, a visible focus ring on every element tested (26 stops); the mobile menu closes on Escape and focus returns to the button.
- Facebook and map: 0 requests to Facebook or Google before the click; after the click the frames load at the measured width (Facebook 308px at 390, 500px at 1440) with no errors.

Measured with the method in §1 (lab, local, no throttling, 3 runs each, identical results within ±20 ms):

| | Before (390 / 1440) | After (390 / 1440) |
|---|---|---|
| LCP | 1,584 / 2,136 ms | ~190 / ~195 ms (the hero photo) |
| CLS | 0 / 0.009 | 0 / 0 |
| JS transferred | 192 / 201 KB | 161 / 165 KB |
| Images transferred (first load) | 220 / 624 KB | 86 / 190 KB |
| Fonts | 109 / 109 KB | 109 / 109 KB |

These are lab numbers on a local server without throttling. They show the direction of the change, not what visitors on mobile networks see. Lighthouse mobile and field data (Vercel Speed Insights / CrUX) were not run.

