# Design System

**Status:** Approved by the owner on 2026-12-11 (all §7 questions: yes; pink hue 345°; dark mode added). Implemented on branch `design/phase-2-design-system`.
**Date:** 2026-12-11
**Visual preview:** open [`design-system-preview.html`](design-system-preview.html) in a browser. It is a standalone review file. It loads fonts from Google Fonts for convenience only; the site itself will self-host fonts via `next/font`.

## 0. Inputs and constraints

| Input | Source |
|---|---|
| School colors: **navy blue + pink** | Owner, 2026-12-11 (corrects an earlier "pink + light blue" answer) |
| Logo colors (sampled from `public/logo.png`) | blue ring `#0107FE` = `oklch(0.453 0.311 264)`, pink ring `#FF00F7` = `oklch(0.697 0.318 330)`, yellow ring `#FED601` = `oklch(0.884 0.181 95)`, orange ring, OBEC emblem |
| Current UI (UI_UX_AUDIT.md) | orange-600/amber everywhere (≈170 class uses), radii up to 4rem, `font-black` (900) used 50× but never loaded, emoji icons, rainbow section colors on `/ita` |
| Accessibility target | WCAG 2.2 AA |
| Stack | Tailwind CSS v4 (CSS-first `@theme`, no config file), Next 16 `next/font` |

Design intent: "modern institutional". Navy carries trust and structure. Pink is the school's own accent and is used sparingly, for emphasis, focus and the single most important action. Gold from the logo's outer ring is kept as a small support color for awards and procurement badges. The current orange is retired. It also appears in the logo, but it is not one of the school colors the owner named.

## 1. Color

The logo's colors are fully saturated print colors. They are too loud for large UI areas and fail contrast as text. Each brand scale keeps the logo's **hue** and varies lightness and chroma in OKLCH, so every step reads as "the same color". The pink hue is moved from the logo's 330° (magenta) to 345°, so that it reads as ชมพู rather than purple. The darker steps stay recognisably related to the logo.

### 1.1 Scales

Values of palette B (§7c, 2026-12-14): chroma 0.23 (navy) and 0.25 (pink). The Phase 2 values (chroma 0.20 and 0.21) are kept in `scripts/design-tokens/themes.mjs` as `V1`.

| Step | navy (H 266) | pink (H 345) | gold (H 88) | ink (neutral, H 266) |
|---|---|---|---|---|
| 50 | `#f3f7ff` | `#fef3f9` | `#fcf6e9` | `#f6f7fa` |
| 100 | `#e5edff` | `#fee4f2` | `#f7ecd3` | `#e9edf6` |
| 200 | `#c8d9ff` | `#fec6e4` | `#ecd7a7` | `#d4d9e3` |
| 300 | `#a0bdfe` | `#ff96d3` | `#daba6c` | `#b8bec9` |
| 400 | `#7199fe` | `#f45bbc` | `#c2981d` | `#999eab` |
| 500 | `#4573fa` | `#dc0fa1` | `#9e7b03` | `#7a808e` |
| 600 | `#2851e7` | `#b20281` | `#7f6201` | `#5f6675` |
| 700 | `#1734cb` | `#8d0166` | `#644c01` | `#49505e` |
| 800 | `#0f26a1` | `#6f004f` | — | `#373d4b` |
| 900 | `#081a77` | `#510039` | — | `#252b38` |
| 950 | `#040f4f` | `#350024` | — | `#151a26` |

Surfaces: `ivory #fbfaf7` (page background, close to the current `#FDFBF7`), `white` (cards).

### 1.2 Semantic roles

| Role | Token |
|---|---|
| Body text | `ink-900` on ivory/white |
| Secondary text, dates, captions | `ink-600` (minimum for any text) |
| Headings | `navy-900` |
| Links | `navy-700`, underline on hover |
| Primary action | `navy-800` bg / white text |
| Accent action (max one per section) | `pink-600` bg / white text |
| Focus ring | `pink-500`, 3px outline, 2px offset |
| Active nav indicator | `pink-500` 3px underline |
| Dark surfaces (footer, top bar, hero overlay) | `navy-900` / `navy-950` |
| Category badges | procurement = gold-100/gold-700, news = navy-100/navy-800, academic = pink-100/pink-700 |
| Borders, dividers | `ink-100` / `ink-200` |

### 1.3 Contrast (computed with the WCAG 2.x relative-luminance formula)

| Pair | Ratio | Result |
|---|---|---|
| ink-900 on ivory | 13.58 | AAA |
| ink-700 on ivory | 7.76 | AAA |
| ink-600 on white | 5.76 | AA |
| white on navy-800 | 11.47 | AAA |
| white on navy-700 | 8.63 | AAA |
| navy-600 on white | 6.07 | AA |
| white on pink-600 | 6.51 | AA |
| pink-700 on white | 8.98 | AAA |
| pink-700 on pink-50 | 8.32 | AAA |
| pink-300 on navy-900 | 7.36 | AAA |
| gold-300 on navy-900 | 7.78 | AAA |
| pink-500 (focus ring) on white | 4.42 | ≥ 3:1 non-text ✓ |
| ink-500 on white | 3.96 | **not for text**: icons/borders only |

## 2. Typography

| Use | Font | Weights | Notes |
|---|---|---|---|
| Headings, nav, buttons, badges | **IBM Plex Sans Thai** | 600, 700 | Modern, structured, with matching Thai and Latin glyphs. Gives headings an institutional voice distinct from body text |
| Body, long text, documents | **Sarabun** | 400, 500, 600 | Kept from the current site. It is the Thai-government standard family and highly readable |

Changes vs. today:
- Sarabun is currently loaded with the `thai` subset only, so Latin text falls back to a system font. Add the `latin` subset.
- Drop weight 700 and italic from Sarabun (italic is used in 8 files and can be replaced by weight/color). Headings move to Plex.
- Remove `font-black` (900, used 50×). It is not loaded, so browsers synthesize a fake bold. Map it to Plex 700.
- Font payload must be measured before and after (Network panel, woff2 bytes). It is **not measured yet**. Budget: no more than 5 font files on first load.

Type scale (fluid with `clamp`, Thai needs generous line-height for stacked vowels and tone marks):

| Token | Size | Line height | Weight |
|---|---|---|---|
| display | clamp(2rem → 3.25rem) | 1.25 | Plex 700 |
| h1 | clamp(1.75rem → 2.5rem) | 1.3 | Plex 700 |
| h2 | clamp(1.5rem → 2rem) | 1.3 | Plex 700 |
| h3 | 1.25rem | 1.4 | Plex 600 |
| body | 1.0625rem (17px) | 1.75 | Sarabun 400 |
| small | 0.9375rem | 1.6 | Sarabun 400 |
| meta / caption | 0.875rem | 1.5 | Sarabun 400, ink-600 |

Body measure: max 68ch.

## 3. Layout, spacing, breakpoints

- **Container:** max-width 1200px. Side padding is 20px (mobile) and 32px from 768px up. One container component replaces today's mix of `max-w-6xl/7xl` values.
- **Grid:** 4 columns on mobile, 8 on tablet, 12 on desktop. Card grids use 1 → 2 (≥640px) → 3 (≥1024px) columns.
- **Spacing:** Tailwind's 4px base. Section rhythm is `py-14` on mobile and `py-20` from 1024px up. Card padding is 20px; gaps are 20–24px.
- **Breakpoints:** keep Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). Test at 360/390/768/1024/1440 as CLAUDE.md requires.
- **Radius:** sm 6px (badges, codes), md 10px (buttons, inputs), lg 16px (cards), xl 24px (hero media only). This replaces today's 2.5–4rem radii.
- **Elevation:** two navy-tinted shadows: `card` (resting) and `raised` (hover, menus). No heavy drop shadows.

## 4. Components

| Component | Spec |
|---|---|
| **Top bar** | navy-950. Shows the affiliation (สพป.ชลบุรี เขต 2), phone and the TH/EN switch (`aria-current` on the active language). The switch ships with the bilingual phase |
| **Header / navigation** | White and sticky, with logo + Thai name and the English name below. Desktop nav (≥1024px) uses Plex 600 and a pink-500 3px underline for the current page. Mobile has a 44×44 menu button with `aria-expanded`, opening a full-width panel. Proposed IA (needs approval, Phase 3/4): หน้าแรก · เกี่ยวกับโรงเรียน · ข่าวสาร · ITA · บริการ · ภาพกิจกรรม · ติดต่อ |
| **Button** | Variants: `primary` (navy-800), `accent` (pink-600), `outline` (white, navy-200 border), `ghost` (link style), plus on-dark versions. Min height 44px, Plex 600, radius md, focus ring pink-500. Renders as `<a>` for navigation and `<button>` for actions; never nested |
| **Card** | White, radius lg, `card` shadow, ink-100 border. Media is 16:10 and uses `next/image`. Variants: news, service (icon + title + description), stat |
| **Badge** | Pill, Plex 600 12px, category colors from §1.2 |
| **News / announcement item** | Badge, title (h3, 2–3 lines), `<time datetime>` formatted with `Intl.DateTimeFormat('th-TH')`. The whole card is clickable via one link on the title (stretched link), so screen readers hear the title once |
| **Document row** (ITA/OIT, official documents) | O-code chip, title, meta line (file type, page count or size, publication date), and separate "ดูเอกสาร" and "ดาวน์โหลด" actions. Actions sit on the right on desktop and wrap below the title on mobile. Dates and file data are shown only when the Drive data actually provides them; nothing is invented |
| **Page header** | Breadcrumb, h1, optional lead paragraph. Replaces per-page ad-hoc banners |
| **Form field** | Visible label (Plex 600), 44px input, ink-300 border, hint text in ink-600, error text in pink-700 with `aria-describedby` |
| **Footer** | navy-950 with a navy→pink 3px rule (the only gradient in the system). Contains address, phone, email from `SITE_CONFIG`, ITA link, privacy policy link (O10) and the affiliation link. Copyright year is computed |
| **Icons** | Lucide only, 20–24px, `aria-hidden` when decorative. Replaces emoji icons |

## 5. Motion

- Durations of 150–250ms, ease-out, used for hover, focus and menu open.
- Allowed: fade/slide-in of the mobile menu, image reveal on load, card shadow on hover.
- Removed: Ken Burns zoom, hover scale/translate on every card, pulsing icons.
- `prefers-reduced-motion` is already honored globally (Phase 1). Carousels already respect it.
- Goal: remove `framer-motion` in Phase 3 if the landing page no longer needs it, which saves client JS (size to be measured).

## 6. Implementation plan (after approval)

1. `style:` add tokens to `app/globals.css` under `@theme` (colors, fonts, radius, shadows). Additive: existing classes keep working.
2. `perf:`/`style:` fonts via `next/font`: Sarabun (thai + latin, 400/500/600) and IBM Plex Sans Thai (600/700) as CSS variables. Measure woff2 bytes before and after.
3. `feat:` primitives in `components/ui/`: `Container`, `Section`, `Button`, `Card`, `Badge`, `PageHeader`, `DocumentRow`. Server Components, no new dependencies (no shadcn/Radix needed for these).
4. `style:` migrate shared chrome first (Header, Footer, skip link, 404, loading), then verify screenshots at 5 widths.
5. Phase 3 (landing page) and Phase 4 (ITA, gallery, staff, about) consume the primitives. Orange classes are removed page by page.

Tailwind v4 token sketch:

```css
@theme {
  --color-navy-50: oklch(0.975 0.020 266); /* … through navy-950 */
  --color-pink-50: oklch(0.975 0.025 345); /* … through pink-950 */
  --color-gold-50: oklch(0.975 0.019 88);  /* … */
  --color-ink-50: oklch(0.976 0.004 271);  /* hand-tuned (#f6f7fa) so it differs from navy-50; … */
  --color-ivory: #fbfaf7;
  --font-heading: var(--font-plex-thai), system-ui, sans-serif;
  --font-sans: var(--font-sarabun), system-ui, sans-serif;
  --radius-card: 1rem;
  --shadow-card: 0 1px 2px rgb(12 32 109 / .06), 0 4px 16px rgb(12 32 109 / .06);
}
```

Exact OKLCH values come from `scripts/design-tokens/build.mjs`, the script that produced §1.1 (ink-50 is the one hand-tuned step), so the hex values in this document and the CSS stay identical.

## 7. Dark mode (added at the owner's request)

- **Selection:** the inline script in `app/layout.tsx` runs in `<head>` before first paint. It applies the visitor's saved choice (`localStorage.theme`), otherwise the OS preference, and follows OS changes until the visitor chooses. It sets `<html data-theme="light|dark">`, so there is no light flash on dark devices. Without JavaScript the site is light.
- **Toggle:** `components/ui/ThemeToggle.tsx` in the header (desktop and mobile), 44×44px, Thai `aria-label`.
- **Tokens:** pages use semantic utilities (`bg-surface`, `bg-surface-raised`, `text-fg`, `text-fg-muted`, `text-heading`, `text-brand`, `bg-primary text-primary-fg`, `bg-accent text-accent-fg`, `border-border`, …). Their light and dark values live in `app/globals.css` and are generated and contrast-checked by `scripts/design-tokens/themes.mjs` (all 46 text/UI pairs pass AA in both themes).
- **Rule for new code:** never pair a raw palette color with `text-white` on a semantic background. In dark mode `bg-primary` is light navy, so its text must be `text-primary-fg`. Use `dark:` only for decorative brand-palette details.
- **Not themed (by design):** embedded Google Forms, Maps, Drive PDF previews and photos keep their own colors. Document previews sit on a white panel in both themes.

## 7c. Palette B: "original pink, brighter" (chosen by the owner 2026-12-14)

The owner felt the pink-primary palette (§7b) looked dull: its dark bands were near-black plum and navy hardly showed. Four options were compared on screenshots of the real site (current, B "original pink, brighter", C logo magenta, D logo magenta with royal-blue bands). The owner chose **B**, with a **navy dark theme** so that both school colours show.

- **Scales:** same hues (pink 345°, navy 266°), higher chroma: pink 0.21 → 0.25, navy 0.20 → 0.23 (`build.mjs`). Pink 500–600 and every navy step are visibly brighter; the darkest pink steps are limited by the sRGB gamut and barely change.
- **Dark bands one step lighter:** `--band-deep`/`--band-to`/`--surface-inverse` (light) = `pink-900` (was 950), `--band-from` = `pink-800`, `--band-mid` = `pink-600`; the hero photo overlay (`--rgb-overlay`) follows `--band-deep`.
- **Highlighted motto words:** `--band-highlight` = `pink-300` (7.5:1 on the band). `pink-400` reaches only 3.95:1 on the lighter `pink-800` band.
- **Dark theme tinted navy** (hue 266) instead of plum: page, cards, borders, top bar, footer and video band are dark navy; `--on-inverse*` are `navy-100/200`. Pink stays for buttons, links, headings' brand tints (`--brand-soft` keeps the pink hue) and the dark bands, which are the same in both themes. Mobile browser bar colour (`themeColor`, `views/site-shell.tsx`) is the new dark surface `#101727`.
- **Unchanged:** layout, components, content, fonts, ITA section accents, site-plan colours (its pins follow the new `pink-600`).
- **Source:** `node scripts/design-tokens/themes.mjs b` (default). The script checks all three palettes (25 pairs per theme plus 14 band pairs); all pass. `themes.mjs pink` and `themes.mjs navy` still print the earlier values exactly.

## 7b. Pink-primary palette (chosen by the owner 2026-12-12)

Offered at the owner's request (2026-12-12) as an alternative to the navy-primary palette, and chosen the same day. Only token values changed; layout, components and content are the same. The navy-primary values remain reproducible with `themes.mjs navy`.

- **Roles swap:** pink is the primary (buttons, links, headings `pink-900`, brand tints `pink-50`, dark bands `pink-950` plum); navy is the secondary (accent buttons and text, kickers on dark bands `navy-300`, focus ring).
- **Focus ring:** `navy-500` in light mode (3.9:1 on ivory, 4.4:1 on the plum bands; `navy-600` fails at 2.94:1 on the bands), `navy-400` in dark mode.
- **Dark mode:** surfaces tinted towards plum (hue 350) instead of navy.
- **Highlighted motto words** on dark bands (homepage hero, /about vision) use `--band-highlight` = `pink-400` (6.1:1 on the plum band). The owner found the earlier `navy-300` too close to the white text around it (1.9:1 apart); `pink-400` is 2.9:1 apart from white and more saturated. Kickers keep `navy-300`.
- **Unchanged in both palettes:** the call-to-action pink, the small brand marks (`--mark`, `--mark-2`), the "สีประจำโรงเรียน" tiles on /about, ITA section accents, the site-plan colours.
- **Source:** `node scripts/design-tokens/themes.mjs pink` (or `navy`) prints the values; it checks both palettes (25 pairs per theme plus 11 dark-band pairs) and exits 1 on any failure. All pass.
- Band, mark and glow colours are tokens (`--band-*`, `--mark*`, `--rgb-*`) since commit "band, mark and glow colours as theme tokens", so switching palettes touches only `app/globals.css` and the dark `themeColor` in `views/site-shell.tsx`.

## 7a. ITA section accents (approved 2026-12-11)

The 12 ITA sections (หมวด) each have an accent color so visitors can tell them apart. Mockup: `docs/design/ita-redesign-preview.html`.

- **Palette:** 12 hues at equal OKLCH lightness and chroma, 30° apart, starting from the school navy (265°) for section 1. Section 7 (procurement) lands on gold, matching the homepage procurement badge. Generated and checked by `scripts/design-tokens/ita-sections.mjs`: 96 checks pass (text ≥ 4.5:1 on the raised surface and on its tint, accent ≥ 3:1 against the card, content on the solid accent ≥ 4.5:1), light and dark.
- **Tokens:** `--sec-<n>-solid|on|soft|text` in `app/globals.css`. An element picks a section with `style={sectionStyle(n)}` (`components/ita/itaSections.ts`), and its children use `bg-sec`, `text-sec-on`, `bg-sec-soft`, `text-sec-text`, `border-sec`.
- **Where color goes:** the section icon chip, the left stripe of each card, the O-code badge and the line under the section title. Card backgrounds stay neutral. These accents are for ITA only; do not reuse them as general UI colors.
- **Never color alone:** every section also shows its number, title and its own Lucide icon (`SectionIcon`).
- **Document viewer:** file list grouped by Drive subfolder; inline Drive preview with a toolbar (file x/y, previous/next, open in new tab, download) on desktop; a full-screen `<dialog>` viewer on phones and tablets; image-only folders (O7) are a newest-first thumbnail gallery (Drive images through `next/image`).

## 8. Implementation status

| Item | Status |
|---|---|
| Tokens, fonts, dark mode, ThemeToggle | Done |
| Every page migrated off orange/raw grays to tokens | Done |
| Shared pieces: `buttonStyles`, `ItaPageHeader` | Done |
| ITA section accents, /ita jump bar, document viewer (§7a) | Done |
| Radii and shadows reduced per §3 | Done where pages were touched; full layout work is Phase 3/4 |
| `Card`, `Badge`, `DocumentRow`, `PageHeader` components | Deferred to Phase 3/4, where they will be used (no unused code now) |
| Top bar with TH/EN switch, new main navigation | Phase 3 (needs bilingual routing) |
