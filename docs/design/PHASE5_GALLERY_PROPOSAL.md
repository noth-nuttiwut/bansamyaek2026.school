# Phase 5 proposal — Activity gallery (`/gallery`)

Status: **proposal, awaiting owner approval** (2026-12-11). Nothing in this document is implemented yet.

## 1. Current page

Source: `views/gallery.tsx`, `components/gallery/GalleryViewer.tsx`, `components/gallery/ImageCard.tsx`. Photos come from the Drive gallery folder through the Apps Script JSON (`getGalleryUrls`, ISR 600 s).

Content at the time of writing: 6 albums, 74 photos (กิจกรรมลูกเสือ 13, บรรยากาศการเรียนการสอน 32, สวดมนต์และนั่งสมาธิ 6, อนามัย 15, อาหารกลางวัน 6, อื่นๆ 2).

### 1.1 Measured (local production build, headless Chrome, no throttling — lab data)
| | 390px, first visit | 1440px, second visit |
| --- | --- | --- |
| LCP | **4,320 ms** | 752 ms |
| Thumbnail request time (median / max) | 1,772 / 2,388 ms | 1,002 / 1,473 ms |
| Images transferred (first album) | 77 KB | 144 KB |
| CLS | 0 | 0 |

The bytes are small; the delay is the round trip. Every thumbnail goes through the Next.js image optimizer, which first downloads the **full-size original** from Google (`lh3.googleusercontent.com/u/0/d/<id>`) and then resizes it. Until the optimizer cache is warm, each photo waits for that download. The lightbox requests a 1920px version through the same path (116 KB for the sample photo) and does not preload the next photo.

### 1.2 Design and usability
- The header does not follow the design system used on `/` and `/about` (no breadcrumb, a different hero).
- Album buttons work, but the album is not in the URL: it cannot be shared or reached with the back button.
- File names are used as text: alt text, the button label ("เปิดภาพขนาดใหญ่: ลูกเสือ 12.jpg") and the lightbox caption. Names such as `LINE_ALBUM_เวรวันศุกร์_260122_1.jpg` are shown to visitors.
- The loading effect (blur + grayscale + 110% zoom) and hover zoom are heavier than the rest of the site.
- No swipe between photos on touch screens; the lightbox does not close by tapping the backdrop.
- The empty-state text is English ("No data available") on the Thai page; the English page shows Thai labels.

## 2. Proposal

### A. Speed
1. **Request photos already resized by Google.** Google's image server resizes on request (`=w<width>`, already used by the homepage via `driveImageUrl`). A small custom `next/image` loader for Drive photos would ask Google for the exact width instead of passing the original through the optimizer. Both approaches will be measured side by side; the faster one is kept. This also stops using Vercel image-optimization quota for the gallery.
2. **Render the grid on the server**; only the lightbox stays a client component. The first row loads immediately, the rest lazily.
3. **Lightbox:** a photo sized to the screen, the thumbnail shown at once while the larger version loads, and the next/previous photos preloaded.
4. Replace the blur/grayscale effect with a light fade; keep fixed-ratio boxes (CLS 0).

### B. Design
1. Header in the site's style: breadcrumb, title, and the number of albums and photos.
2. Album selector as cards with a cover photo and photo count (horizontal scroll on phones), with the album in the URL (`/gallery?album=…`) so it can be shared and the back button works.
3. A uniform 2 / 3 / 4-column grid. Text uses the album name and position ("กิจกรรมลูกเสือ ภาพที่ 3 จาก 13") instead of file names.
4. Lightbox: swipe on touch screens, close by tapping the backdrop or Esc, arrow keys, focus kept inside, counter, `prefers-reduced-motion` respected.
5. English page: labels translated; album names stay Thai (`lang="th"`) unless the school provides English names.

### C. Out of scope
`/staff-gallery`, the homepage activity mosaic and the Drive folder structure stay as they are.

## 3. Questions for the owner
1. Album in the URL (shareable links): yes / no? (recommended: yes)
2. Hide file names and use "album + photo number" instead? (recommended: yes)
3. Photo order: as in Drive (current), or newest first? Newest-first needs dates in the file names or from Drive.
4. Album names in English: keep Thai on the English page, or will the school provide translations?
