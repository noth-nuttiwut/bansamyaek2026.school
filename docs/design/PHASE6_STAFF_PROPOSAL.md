# Phase 6 proposal — Staff pages (`/staff-gallery`, `/staff`, `/staff/[dept]`)

Status: **proposal, awaiting owner approval** (2026-12-12). Nothing in this document is implemented yet.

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
