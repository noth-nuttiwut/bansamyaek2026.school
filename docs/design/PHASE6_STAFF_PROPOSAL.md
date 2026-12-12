# Phase 6 proposal — Staff pages (`/staff-gallery`, `/staff`, `/staff/[dept]`)

Status: **approved and implemented** (2026-12-12). Answers and verification in §4.

Roadmap order for page modernization: ITA (done, Phase 2) → About (Phase 4) → Gallery (Phase 5) → **Staff** → E-learning, then QA.

## 1. Current pages

| URL | Linked from | Content source |
| --- | --- | --- |
| `/staff-gallery` "ทำเนียบบุคลากร" | Header menu "บุคลากร", footer | One poster image (Drive "board" folder) |
| `/staff` "บุคลากรแยกตามกลุ่มงาน" | Sitemap only (kept at the owner's request, Q-answer 2026-12-11) | **Names typed into the code** (`views/staff.tsx`), no photos |
| `/staff/[dept]` (4 departments) | Homepage department cards | Drive staff folders (photo + file name) |

### 1.1 Content problems
1. **`/staff` disagrees with Drive and with the official staff poster.** In Drive and on the poster ("ผังบุคลากรโรงเรียนบ้านสามแยก") the current staff are:

   | Department (Drive folder) | Head | Assistants |
   | --- | --- | --- |
   | งานวิชาการ | นางสาวสุพัตรา ลัมวุฒิ | นางสาวสุภัทรา ชื่นบาน |
   | งานงบประมาณ | นางสาวนันทกา สนิทใจรักษ์ | ว่าที่ร้อยตรีหญิงอริศ รุ่งเอนก |
   | งานบุคลากร | ว่าที่ร้อยตรีหญิงอริศ รุ่งเอนก | นางสาวนันทกา สนิทใจรักษ์ |
   | งานบริหารทั่วไป | นางสาวอรอนงค์ ศรีณรงค์ | นายสุทัศน์ เอนกนวล, นางสาวสุภัชชา บูรณะ, นางสาวอัยรินทร์ ธันยจิตรานนท์, นางสาวสุพรรษา ปานเพ็ชร |

   `/staff` instead lists, for example, "อุไรวรรณ แพทย์มด" (งบประมาณ), "ปวิชญา ธิมะดี" as head of งานบริหารทั่วไป, and "วิชัย โชคพิทักษ์สมบัติ" — names that are in neither Drive nor the poster. It also labels heads "HEAD" in English and has no photos.
2. **Text not from the school.** Every department page shows the same quote "ปฏิบัติหน้าที่ด้วยความมุ่งมั่น เพื่อพัฒนาคุณภาพการศึกษาของโรงเรียนบ้านสามแยกอย่างยั่งยืน" under the head's name, and `/staff-gallery` shows "ร่วมแรง ร่วมใจ เพื่ออนาคตของศิษย์ บ้านสามแยก" on hover. Neither appears in the school's documents reviewed so far.
3. Positions (e.g. ครู ชำนาญการพิเศษ, ครูผู้ช่วย, พนักงานราชการ) are printed on the poster but not available in Drive.
4. A missing department folder redirects to the homepage instead of showing "not found"; English labels ("Head", department slugs) appear on Thai pages; "No image found" in English.

### 1.2 Measured (local production build, headless Chrome, empty image cache, 390px — lab data)
| Page | LCP |
| --- | --- |
| `/staff-gallery` | 4,136 ms |
| `/staff/academic-affairs-administration` | 4,300 ms |
| `/staff/general-administration` | 4,276 ms |
| `/staff` | 192 ms (no photos) |

Causes: the poster's original file is a **24 MB PNG** (3000 × 3000+), and portraits are full-size phone photos; the optimizer downloads each original first (same issue as the gallery before Phase 5). The poster is also marked `loading="lazy"` although it is the main content.

## 2. Proposal

### A. One source of truth
- Staff data from the Drive staff folders only (the folders staff already maintain; they match the poster). `/staff` stops using names typed into the code.
- New `lib/staff.ts`: director, departments (head first, then assistants, Drive order), and the list of people across departments (a person in two departments appears once, with both roles).
- Positions: a small map in `lib/staff.ts` keyed by name, transcribed from the poster (§3 Q2), shown only for names in it. Update when the poster changes.

### B. Pages
1. **`/staff-gallery` — ทำเนียบบุคลากร** (menu "บุคลากร"):
   navy header with breadcrumb and "10 คน · 4 กลุ่มงาน" → director card (photo, name, ผู้อำนวยการโรงเรียนบ้านสามแยก) → grid of all staff (portrait, name, position, role chips such as "หัวหน้างานวิชาการ") → four department cards linking to `/staff/<dept>` → the official poster as a figure (resized copy, about 200–400 KB instead of 24 MB, with a link to open it full size).
2. **`/staff/<dept>`**: same header style with breadcrumb (หน้าแรก › บุคลากร › งานวิชาการ), department chips to switch departments (like the gallery albums), head card, member grid. No quote. Unknown or empty department → 404.
3. **`/staff`** (URL kept): the four departments on one page, from Drive, compact (head + members with photos), linking to each department page. Alternatively a permanent redirect to `/staff-gallery#departments` (§3 Q4).

### C. Speed
Same method as the gallery: the optimizer starts from Google's resized copy (`=w800` portraits, `=w2000` poster); first portraits load immediately, the rest lazily; fixed 3:4 portrait boxes (no layout shift).

### D. English
Labels translated; names stay in Thai (`lang="th"`); department names use the English drafts already on the homepage (owner review pending); positions shown in Thai. English pages become indexable like the gallery.

## 3. Questions for the owner
1. Use the Drive staff folders (which match the poster) as the only source, and drop the names currently typed into `/staff`? (recommended: yes)
2. Show each person's position, transcribed from the poster? (recommended: yes) Please confirm the transcription:

   | Name | Position on the poster |
   | --- | --- |
   | นางสาวอัญสุรียา นามเหลา | ผู้อำนวยการโรงเรียนบ้านสามแยก |
   | นางสาวนันทกา สนิทใจรักษ์ | ครู ชำนาญการพิเศษ |
   | ว่าที่ร้อยตรีหญิงอริศ รุ่งเอนก | ครู ชำนาญการ |
   | นางสาวสุพัตรา ลัมวุฒิ | ครู |
   | นางสาวอรอนงค์ ศรีณรงค์ | ครู |
   | นางสาวอัยรินทร์ ธันยจิตรานนท์ | ครู |
   | นางสาวสุภัทรา ชื่นบาน | ครูผู้ช่วย |
   | นางสาวสุภัชชา บูรณะ | พนักงานราชการ |
   | นางสาวสุพรรษา ปานเพ็ชร | ครูอัตราจ้าง |
   | นายสุทัศน์ เอนกนวล | ลูกจ้างชั่วคราว |
3. Remove the two slogans that are not in the school's documents ("ปฏิบัติหน้าที่ด้วยความมุ่งมั่น…" and "ร่วมแรง ร่วมใจ เพื่ออนาคตของศิษย์ บ้านสามแยก")? (recommended: yes, unless either is an official school slogan)
4. `/staff`: keep as a page listing the departments (recommended), or redirect it to `/staff-gallery`?

## 4. Owner answers and implementation (2026-12-12)

### 4.1 Answers
All recommendations accepted: Drive staff folders are the only source; positions shown, and the transcription in §3 Q2 is confirmed correct; both slogans removed; `/staff` kept as a departments page.

Also requested at the same time: grade levels follow the history PDF, **อนุบาล 2 – ประถมศึกษาปีที่ 6** (replaces the earlier อนุบาล 1). Changed on the homepage (both languages, plus the English meta description) and on `/about` (fact card and history text, which now matches the PDF wording).

### 4.2 What was built
- **Data** (`lib/staff.ts`): director, departments (head from the "หัวหน้า" sub-folder, assistants in Drive order) and a de-duplicated list of people with all their roles; positions map from the poster (`POSITIONS`, poster order sets the list order); `portraitSrc` (`=w800`) and `posterSrc` (`=w2000-rj`, JPEG ~1 MB instead of the 24 MB PNG).
- **`/staff-gallery`**: navy header with breadcrumb and "10 คน · 4 กลุ่มงาน", director card, staff grid (photo, name, position, links to each role's department page), department cards (head and headcount), the official poster as a figure with a link to the full-size file in Drive.
- **`/staff/<department>`**: breadcrumb หน้าแรก › บุคลากร › department, department chips (`aria-current`), head card with position and role, assistants grid. Unknown or empty department → 404 (was a redirect to the homepage).
- **`/staff`**: the four departments from Drive on one page with small photos, positions and roles, each linking to its department page. The names previously typed into the code are gone.
- Removed: the two slogans, the English "Head" badge and department slugs shown as text, the loading skeleton (`views/staff-gallery-loading.tsx` and both `loading.tsx`; the pages are static).
- Thai names keep each part (title + first name, last name) on one line where it fits (`PersonName`), so narrow cards no longer split names inside a word.
- Shared header: `components/gallery/GalleryHero.tsx` became `components/ui/PageHero.tsx` (gallery and staff pages).
- **English**: `/en/staff-gallery`, `/en/staff` and `/en/staff/<department>` moved out of the Thai-only group, translated labels, names and positions in Thai (`lang="th"`) with a note; indexable with hreflang pairs; sitemap lists both languages.

### 4.3 English drafts for owner review
| Key | Draft |
| --- | --- |
| `staff.title` | Staff directory |
| `staff.intro` | The leadership, teachers and staff of Bansamyaek School. |
| `staff.headOf` / `staff.assistantOf` | Head, <department> / Assistant, <department> |
| `staff.namesNote` | Names and positions are shown in Thai, as in the school's records. |
| `staff.posterTitle` | Bansamyaek School staff chart |

### 4.4 Verification (local production build, headless Chrome — lab data)
- Typecheck, lint, `next build` pass; route check 132 requests / 0 failures (expects the English staff pages to be indexable; `/staff/nope` and `/en/staff/toString` return 404).
- Screenshots: `/staff-gallery` 1440 light / 390 dark / 360 light, department page 1440 light and English 390 dark, `/staff` 1440 / 390. No horizontal overflow on the three pages in both languages at 360, 390, 768, 1024 and 1440px.
- Keyboard: breadcrumb and department chips reachable in order with a visible focus ring.
- Speed at 390px:

| Page | LCP before (empty image cache) | LCP after (empty image cache) | After, warm |
| --- | --- | --- | --- |
| `/staff-gallery` | 4,136 ms | 568 ms | 192 ms |
| `/staff/academic-affairs-administration` | 4,300 ms | 572 ms | — |
| `/staff/general-administration` | 4,276 ms | 528 ms | 188 ms |
| `/staff` | 192 ms | 164 ms | — |

  CLS 0 on all. Poster delivered as AVIF: 105 KB at 1080px, 246 KB at 1920px (first optimization 0.8–1.6 s, then cached), instead of the 24 MB original.
