# Phase 4 — About page and homepage contact/video proposal

Status: **approved and implemented** on branch `design/phase-4-about` (2026-12-11). Owner answers and the build record: §6.
Visual mockup: `docs/design/about-contact-preview.html` (open in a browser; bottom-right controls switch light/dark and the review notes).

Requested by the owner: the About page "looks too plain" and should show the content of its two PDFs directly; the homepage contact and video section should be redesigned.

## 1. Sources

All facts come from the school's own PDFs on Google Drive. They are transcribed from rendered page images, because the PDFs' text layer drops Thai vowels and tone marks:

- `ประวัติโรงเรียน.pdf` (`1U5LdJd9xbfVaCs4AOShyqxjCwvGo7mtb`): general information, history, staff/student counts as of 10 June 2566, and a site map image (extracted as `docs/design/assets/school-map.jpg`, 1010×597).
- `วิสัยทัศน์และพันธกิจ.pdf` (`1J0CxquARL6pkzXKjnsVplJ72b7dMuXeC`): vision and 9 missions.

Mission text is copied word for word. Only the Thai numerals are shown as Arabic digits, to match the rest of the site. The PDFs stay linked as the original documents.

## 2. About page structure

1. Photo header (gallery photo), breadcrumb, h1, a one-sentence introduction from the history text.
2. Four fact cards: founded 2502, grade levels, 8 classrooms, 9 rai 2 ngan 77 sq. wa.
3. A sticky in-page jump bar.
4. Philosophy (with the school seal), school colors (navy and pink, an owner decision), address and affiliation.
5. Vision on a navy band, with the five key words highlighted (the same text as the homepage hero).
6. Mission: nine numbered cards with icons.
7. History: a two-step timeline (2502 → today) and a dated box of student/staff counts plus the service area.
8. Site map: the image plus a 14-item text legend, so screen readers get the information.
9. Director card with a link to the staff directory, and the original PDFs.

## 3. Homepage: video and contact as two sections

- **Video band** (navy): it uses the video's real title. The current heading "วิดีโอแนะนำโรงเรียน" is wrong: the video is "คีตะมวยไทย 【SOFT POWER】โรงเรียนบ้านสามแยก" (YouTube oEmbed). It links to the school's YouTube channel. The player still loads only on click.
- **Contact:** a navy panel with the address and three large tap targets (call, email, directions in Google Maps), plus Facebook and YouTube. Beside it, the click-to-load map gets a decorative background, clearly not a real map, instead of the striped placeholder.

## 4. Open questions for the owner

1. Grade levels: the history PDF says teaching starts at **อนุบาลปีที่ 2**, but the owner said **อนุบาล 1**. Which one is correct? The homepage currently shows อนุบาล 1.
2. The vision PDF has a second, unlabeled list numbered 5–9 after mission 9. It looks like goals (เป้าประสงค์) with items 1–4 missing. It is left out until a complete version is provided.
3. Student/staff counts are from 10 June 2566. Should they be shown with that date, updated, or hidden?
4. The history PDF lists an old email (bansamyeak2502@gmail.com) and a data.bopp-obec.info link that no longer resolves. Both are left out; the current contact details are used instead.
5. The video blurb is drafted from the video title. Is there a real school introduction video to use instead?

## 5. Implementation notes (after approval)

- The content goes in a typed data module (Thai), the page in `views/about.tsx`, and the site map in `public/about/`.
- The page stays under `(thai-content)` for English until the content is translated. English drafts of the vision and missions would need owner review.
- Verify at 360/390/768/1024/1440, light and dark, with keyboard and screen-reader checks (heading order, the legend list).

## 6. Owner answers and implementation (2026-12-11)

### 6.1 Answers
1. Grade levels: **อนุบาล 1 – ประถมศึกษาปีที่ 6** (the PDF's "อนุบาลปีที่ 2" is out of date). The history text on the page uses อนุบาลปีที่ 1. *Superseded 2026-12-12: the owner asked to follow the PDF, อนุบาล 2 – ประถมศึกษาปีที่ 6 (see PHASE6_STAFF_PROPOSAL.md §4.1).*
2. The unlabelled 5–9 list in the vision PDF is left out.
3. Student/staff counts: no current figures yet, so the counts box is not shown.
4. Use the current e-mail; the PDF's old e-mail and dead BOPP link are not shown.
5. Video: https://www.youtube.com/watch?v=3qXQ8YKVGqc ("VTR โรงเรียนคุณธรรม สพฐ ระดับ 2 ดาว โรงเรียนบ้านสามแยก", from YouTube oEmbed).
6. The owner asked for the site plan to be redrawn with simple JavaScript instead of the PDF image.
7. Place 14 of the plan ("พื้นหญ้า" in the PDF) is now the multipurpose building (dome) where students line up in the morning: shown as "อาคารอเนกประสงค์ (โดม)" with that note. The owner wrote "เอนกประสงค์"; the page uses the standard spelling "อเนกประสงค์".

### 6.2 What was built
- `lib/about.ts`: official Thai content (facts, missions, history, service area, plan places, PDF links), with the differences from the PDFs listed at the top. Philosophy and vision text stay in `dictionaries/th.ts` and are shared with the homepage.
- `views/about.tsx`: photo hero with breadcrumb, fact cards, sticky in-page navigation, philosophy/colours/address, vision band, 9 mission cards, history timeline with land/area/service-area card, site plan, director card (from the Drive staff folder via `lib/director.ts`, also used by the homepage) and the two original PDFs. The English `/en/about` shows the same Thai content (still in `(thai-content)`, `noindex`).
- `components/about/SiteMap.tsx`: SVG redraw of the plan following the original layout (front road on top, field in the middle, north to the left). Hover or click a place, or use the numbered list (toggle buttons with `aria-pressed`), to highlight it and show its name; other places dim. Below 768px the plan scrolls sideways (focusable region) and the chosen place is scrolled into view. Colours are the `--map-*` variables in `globals.css` (light and dark). The drawing is not to scale; unnumbered items of the original (water tower, flagpole, trees) are decoration.
- Homepage: `VideoBand` (navy band, video title, YouTube channel link, pink play button) and a redesigned `VisitContact` (navy panel with address, call / e-mail / directions tiles and Facebook / YouTube; decorative map card whose button loads the real Google map). The video facade is only rendered when the section nears the viewport, so its 150 KB thumbnail is not part of the first load.
- Hero photo: `public/about/students-corridor.jpg` (Drive gallery file `1jBmc8GkmUl0tzCVzYLowQlTteeh-9aIu`, PDPA consent confirmed by the owner).

### 6.3 English drafts for owner review
| Key | Draft |
| --- | --- |
| `home.video.title` | Khita Muay Thai: Muay Thai to music (Soft Power) |
| `home.video.text` | A video presentation of Bansamyaek School, in Thai. More videos are on the school’s YouTube channel. |
| `home.visit.mapPlace` | Ban Sam Yaek, Tha Bun Mi, Ko Chan |
| `home.visit.directionsLabel` / `directionsAction` | Getting here / Directions in Google Maps |

### 6.4 Verification (local production build, headless Chrome)
- Typecheck and lint pass, `next build` exit 0, route check 128 requests / 0 failures.
- Screenshots of /about and the homepage sections at 360, 390, 768, 1024 and 1440px in light and dark: no horizontal page overflow.
- Site plan: legend toggle sets `aria-pressed`, shows the name, dims other places and scrolls the plan on a 390px screen; clicking a pin selects it.
- Video and map: no YouTube embed or Google Maps requests before interaction; the play button is named "เล่นวิดีโอ <title>"; iframes load on click, focus moves to the map.
- Keyboard (1440px): skip link, header, in-page navigation, plan region and the 14 list buttons in order, focus ring on every stop.
- Lab performance (local, no throttling): /about LCP ~184–208 ms, CLS 0, JS 164/171 KB, images 38/179 KB (390/1440px). Homepage LCP ~188–216 ms after warm-up, CLS 0, images 86/190 KB (unchanged from Phase 3), JS 167/170 KB (+6/+5 KB).

### 6.5 Open points (resolved 2026-12-11)
- Video: the owner went back to the original video (`c7u-j6fPDws`), because the other one shows a former director.
- The second pin "4" beside place 14: not to be shown; the small structure was removed from the drawing.
- "8 ห้องเรียน": no current figure, so the classroom fact card and the "รวมทั้งสิ้น 8 ห้องเรียน" phrase in the history text are not shown.

### 6.6 Follow-up changes (2026-12-11)
- Video band: original video "คีตะมวยไทย【SOFT POWER】โรงเรียนบ้านสามแยก" (title from YouTube oEmbed). The heading shows "คีตะมวยไทย (Soft Power)"; the full YouTube title names the player.
- `/about`: three fact cards (founded, grade levels, area); on phones the area card spans both columns.
- Homepage vision and history cards link to `/about#vision` and `/about#history` (localized) instead of the PDFs; the PDFs stay linked from `/about`.
- Homepage notices card: the ITA entry is removed and the two procurement document pages are shown as large A4 previews (two columns, about 190px wide at 1440px), each opening the full page.
- Verified on a local production build: typecheck, lint, build, route check 128/0; no horizontal overflow at 360/390/768/1024/1440 on `/`, `/about`, `/en`; anchors land below the sticky header; the video loads `c7u-j6fPDws` on play and nothing from YouTube before; homepage LCP 216–232 ms, CLS 0, images 90 KB at 390px.
