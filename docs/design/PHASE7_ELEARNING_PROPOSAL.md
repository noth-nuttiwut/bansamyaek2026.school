# Phase 7 proposal — E-Learning (`/e-learning`, `/e-learning/<subject>`, `/e-learning/flowchart`)

Status: **proposal, awaiting owner approval** (2026-12-12). Nothing in this document is implemented yet.

Roadmap order for page modernization: ITA (Phase 2) → About (Phase 4) → Gallery (Phase 5) → Staff (Phase 6) → **E-learning**, then QA.

## 1. Current pages

| URL | Linked from | Content source |
| --- | --- | --- |
| `/e-learning` "คลังบทเรียนออนไลน์" | Header menu, homepage quick links, footer | One card typed into the code ("นวัตกรรมและเทคโนโลยี" → Flowchart) + one card per Drive subject |
| `/e-learning/<subject>` | The hub cards | Drive e-learning list: lesson name, description and a Facebook Reel link |
| `/e-learning/flowchart` | The hub card | Flash lesson `public/flash-player/ตัวเปิด.swf`, played with Ruffle (Flash emulator, pinned version with an integrity hash) |

Drive content today (fresh fetch): **คณิตศาสตร์** 1 lesson, **ภาษาอังกฤษ** 2 lessons. All three lessons are Facebook Reels from the school's page.

### 1.1 Problems
1. **Facebook loads before anyone presses play.** Opening a subject page downloads about **3 MB from Facebook** (1.3 MB of Facebook scripts and a 1.6 MB video preload) and connects visitors' browsers to Facebook straight away. This is a privacy (PDPA) and data-cost issue for students on mobile data.
2. **The Flowchart lesson downloads 12.9 MB on arrival** (7.6 MB lesson file + 5.2 MB emulator), even for visitors who only look at the page.
3. **170 MB of files in `public/flash-player` are public downloads**, although the lesson only needs two of them (`ตัวเปิด.swf`, which loads `ก่อนเรียน.swf`). The others are a 15 MB Windows program (`ตัวเปิด.exe`), the Flash source files (`ตัวแก้ไข/*.fla`, 131 MB), a PowerPoint file, source images, and `แบบทดสอบก่อนเรียน.swf`, which the lesson never opens. Hosting a downloadable `.exe` on a school website is a security risk, and every deploy uploads all 170 MB.
4. **Structure and accessibility.** On subject pages:
   - the subject name is an `h2` placed before the page's `h1` (the lesson title);
   - the "now playing" bars animate even with reduced motion turned on;
   - the lesson list has a fixed 500px height, which leaves a large empty area on phones;
   - a lesson cannot be linked to directly;
   - an unknown subject shows "ไม่พบวิชา" with status 200 instead of 404.
5. **Labels.** The hub's "1 บทเรียนที่พร้อมเรียนรู้" for Flowchart is typed into the code. The English kicker "ONLINE LEARNING" appears on the Thai page. The Flowchart page's back link goes to the homepage, not to E-Learning. English pages are all Thai-only and `noindex`.
6. **Content notes (not changed by this proposal):**
   - The second English lesson is named only "2" in Drive.
   - The mathematics lesson description names a teacher who is not in the current staff folders. The description is the school's own post text, so it stays as written.

### 1.2 Measured (local production build, headless Chrome, 390px — lab data)

| Page | LCP | Downloaded on arrival |
| --- | --- | --- |
| `/e-learning` | 208 ms | ~0.4 MB (site only) |
| `/e-learning/ภาษาอังกฤษ` | 336 ms | ~0.4 MB site + **~3.0 MB Facebook** |
| `/e-learning/flowchart` | 216 ms | ~0.4 MB site + **7.6 MB lesson + 5.2 MB emulator** |

Load speed (LCP) is already good. The problem is the data downloaded before the visitor asks for it.

## 2. Proposal

### A. Hub `/e-learning`
- Same navy header as Gallery and Staff, with breadcrumb, a short introduction and a count ("3 วิชา · 4 บทเรียน").
- One card per subject: subject name, lesson count, the first lesson titles, and an arrow. The Flowchart lesson stays as its own card ("นวัตกรรมและเทคโนโลยี — สื่อการสอนแบบโต้ตอบ"), with its label moved out of the page code into the dictionary.

### B. Subject page `/e-learning/<subject>`
- Header with breadcrumb (หน้าแรก › E-Learning › subject). The subject name becomes the `h1`, and each lesson title an `h2`.
- **Click to play:** a school-branded poster shows the lesson title and a play button labelled "เล่นวิดีโอ (จาก Facebook)". Facebook loads only after it is pressed, then starts playing. This is the same approach as the homepage YouTube video, and it means 0 KB from Facebook until play.
- Lesson list beside the player on desktop and below it on phones. The list is only as tall as its content. The current lesson is marked for screen readers, and the animation stops when reduced motion is on.
- Each lesson gets its own link (`…/ภาษาอังกฤษ#lesson-2`), so teachers can send a specific lesson.
- An "เปิดใน Facebook" link under each video as a fallback.
- Unknown subject → proper 404 page.
- A lesson whose Drive name is only a number is shown as "บทเรียนที่ 2".

### C. Flowchart `/e-learning/flowchart`
- Same header and breadcrumb, back to E-Learning.
- **Start on request:** a "เริ่มบทเรียน" button with the file size noted (about 13 MB) loads the emulator and the lesson. Until then, nothing large is downloaded. Loading progress and errors are announced to screen readers.
- The usage notes are kept, without the emoji.

### D. Files in `public/flash-player`
- Keep the two files the lesson uses where they are (URLs unchanged).
- Move the other 46 files (about 166 MB) out of `public/` into `archive/flash-player/` in the repository. They stay in the project and in Git history, but are no longer served on the website or uploaded with each deploy. Nothing is deleted, in line with the owner's earlier instruction to keep this folder.

### E. English
- Labels translated. Subject names, lesson titles and descriptions stay in Thai (`lang="th"`), with a note.
- English pages indexable with hreflang, like Gallery and Staff.
- Proposed English name for the hub: "Online lessons" (draft for owner review).

## 3. Questions for the owner
1. Load Facebook videos only after the visitor presses play? (recommended: yes)
2. Start the Flowchart lesson with a button instead of loading 13 MB on arrival? (recommended: yes)
3. Move the 46 files the lesson does not use (including the 15 MB `.exe`, the `.fla` source files and the PowerPoint file) out of the public website into `archive/flash-player/` in the project? (recommended: yes; nothing is deleted)
4. `แบบทดสอบก่อนเรียน.swf` (pre-lesson quiz) cannot be reached from the lesson today. Should it be added as its own item on the E-Learning page if it plays correctly, or archived with the other files? (recommended: add it if it plays correctly)
