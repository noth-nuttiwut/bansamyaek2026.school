# Phase 4 — About page and homepage contact/video proposal

Status: **proposal, awaiting owner approval** (2026-12-11).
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
