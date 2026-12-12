# Phase 7 proposal — E-Learning (`/e-learning`, `/e-learning/<subject>`, `/e-learning/flowchart`)

Status: **approved and implemented** (2026-12-12). Answers and verification in §4.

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

## 4. Owner answers and implementation (2026-12-12)

### 4.1 Answers
The owner approved all four recommendations ("ตามที่แนะนำทุกข้อ").

1. Facebook videos load only after the visitor presses play — **done**.
2. The Flowchart lesson starts with a button — **done**.
3. The 46 unused files moved to `archive/flash-player/` — **done** (`git mv`; nothing deleted).
4. `แบบทดสอบก่อนเรียน.swf`: add it if it plays correctly, otherwise archive it — **archived**, because it does not play correctly on its own:
   - Played in Ruffle 0.8.0 (the version the site uses), its start screen works, but the question and answer text is blank. The text uses the device font "Arial", and Ruffle's built-in font has no Thai letters.
   - With Ruffle's browser-font renderer (`deviceFontRenderer: "canvas"`), the text appears and the quiz works (start, choose, check, next question), but long questions wrap onto a second line that is cut off. Two of the questions seen were cut ("สีใดต่อไปนี้ไม่ได้อยู่ใน วรรณะสีเย็น?", "การเขียน Flowchart แบบโครงสร้างมีกี่รูปแบบ?"); judging by length, about half of the 10 questions would be (estimate).
   - Ruffle 0.8.0 only accepts extra fonts as SWF files, so supplying a Thai font file is not a simple fix.
   - The main lesson (`ตัวเปิด.swf`) already has its own pre-lesson quiz in its menu (it loads `ก่อนเรียน.swf`); its first question and answers match the standalone file, and it displays correctly with the default renderer.
   - The archived file can be restored by moving it back (see `archive/flash-player/README.md`).

### 4.2 What was built
- `lib/elearning.ts`: subjects and lessons from Drive (`getSubjects`, cached per request), lesson numbers and anchors, the Flowchart entry, and `facebookEmbedUrl` (only https Facebook addresses are framed; any Drive link must be https to be shown).
- `lib/googleDrive.ts`: a lesson name that arrives as a number (Drive's "2") is kept instead of dropped.
- `/e-learning` (`views/e-learning.tsx`): navy page header with breadcrumb and "3 วิชา · 4 บทเรียน", one card per subject with lesson count and the first three lesson titles, and the Flowchart card ("สื่อการสอนแบบโต้ตอบ").
- `/e-learning/<subject>` (`views/e-learning-subject.tsx`):
  - The subject is the `h1`; every lesson is an `article` with its own `h2` and anchor (`#lesson-1`, `#lesson-2`).
  - All lessons of the subject are shown on the page one after another (instead of one player with a switching list). The lesson list beside them on desktop (above them on phones) is plain anchor links, so the page needs no client state, every lesson is linkable and visible to search engines, and nothing animates. This replaces the "current lesson" marker in the proposal: the anchor is the current lesson.
  - `components/e-learning/FacebookVideo.tsx`: school-branded poster with "เล่นวิดีโอ (จาก Facebook)"; the Facebook player is created only when pressed and then takes keyboard focus.
  - "เปิดวิดีโอใน Facebook" link under each video; a lesson named only with a number is shown as "บทเรียนที่ 2".
  - Unknown subjects return 404.
- `/e-learning/flowchart` (`views/flowchart.tsx` + `components/e-learning/FlashLesson.tsx`):
  - Page header with breadcrumb back to E-Learning.
  - "เริ่มบทเรียน" button with the download size; Ruffle (pinned 0.8.0 with SRI, unchanged) and the lesson load only after it is pressed. Loading, ready and error messages are in a `role="status"` line; a retry button appears on failure.
  - The player frame is 16:9, the lesson's real size (1280×720); it was 4:3 before.
  - Usage notes kept, without the emoji.
- English pages moved out of the Thai-only group: labels translated, subject names, lesson titles and descriptions marked `lang="th"`, indexable with hreflang and listed in the sitemap.
- `public/flash-player/` now holds only `ตัวเปิด.swf` and `ก่อนเรียน.swf` (7.3 MB); the rest is in `archive/flash-player/` with a README. `.vercelignore` excludes `archive/` from Vercel uploads.
- Removed: `components/e-learning/VideoPlayerCard.tsx`, `views/flowchart-meta.tsx`, `getEmbedUrl` in `lib/utils.ts`.

### 4.3 English drafts for owner review
| Thai | English draft |
| --- | --- |
| คลังบทเรียนออนไลน์ | Online lessons |
| เรียนรู้ได้ทุกที่ ทุกเวลา กับคุณครูโรงเรียนบ้านสามแยก | Learn anywhere, any time, with the teachers of Bansamyaek School. |
| นวัตกรรมเรื่อง FlowChart (page title) | Flowchart lesson |
| สื่อการสอนแบบโต้ตอบ | Interactive lesson |

Subject names and lesson titles are not translated.

### 4.4 Verification (local production build, headless Chrome — lab data)
| Check | Result |
| --- | --- |
| `npm run build`, `tsc --noEmit`, `eslint .` | pass, no warnings |
| Route check (pages th/en, files, redirects, 404s) | 140 requests, 0 failures; `/e-learning/nope` and an unknown English subject return 404; archived files (`ตัวเปิด.exe`, `.pptx`, `.fla`, `แบบทดสอบก่อนเรียน.swf`, `2.jpg`) return 404; both lesson files return 200 |
| Sitemap | 8 E-Learning URLs (th + en) with hreflang |
| Horizontal overflow | none on the 3 pages × th/en × 360/390/768/1024/1440 |
| Keyboard | logical tab order (breadcrumb → lesson list → play → Facebook link), focus ring on every stop |

Data downloaded on arrival:

| Page | Before | After |
| --- | --- | --- |
| `/e-learning/ภาษาอังกฤษ` (390px) | ~0.4 MB site + ~3.0 MB Facebook | 412 KB site, **0 KB Facebook** |
| `/e-learning/flowchart` | ~0.4 MB + 7.6 MB lesson + 5.2 MB emulator | 409 KB site; lesson and emulator only after "เริ่มบทเรียน" |

After pressing play, Facebook's player loads (about 3 MB) and takes focus. In headless Chrome it then shows Facebook's own play button, so the video did **not** start by itself; with a real click it may differ (not verified). After "เริ่มบทเรียน", the lesson loaded in 16:9 and the status read "บทเรียนพร้อมแล้ว" (about 13 MB, as noted on the button); headless Chrome showed Ruffle's "Click to unmute" because a scripted click does not count as a user gesture.

Not verified: real devices, Facebook playback with sound, and whether Vercel's Git deployments honour `.vercelignore` (the archived files are not served either way, because they are outside `public/`).
