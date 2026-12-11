# UI / UX Audit — Phase 0

**Audit date:** 2026-12-11 · Based on source review plus headless-Chrome screenshots of a local production build at 1440px and 768px. Mobile screenshots were inconclusive (see RESPONSIVE_AUDIT.md).

## 1. Current visual identity

| Aspect | Current state |
|---|---|
| Palette | Tailwind `orange-600`/`amber` accents, `#FDFBF7`/`#FFFDF9` ivory backgrounds, `gray-950` footer; ad-hoc emerald/blue/indigo/pink/purple per section |
| Official logo | Orange + yellow outer rings, blue + magenta inner rings, OBEC (สพฐ.) emblem. Text "โรงเรียนบ้านสามแยก สพป.ชบ.เขต 2" |
| Typography | Sarabun (400–700) via `next/font`; many headings use `font-black` (900), which is not loaded, so the browser synthesizes it |
| Shape language | Very large radii (`rounded-[2.5rem]`–`[4rem]`), heavy shadows, emoji icons mixed with Lucide icons |
| Motion | framer-motion Ken Burns carousel, autoplay carousels, hover scale/translate everywhere |

**Assessment:** warm and friendly, but reads as a generic template rather than an institution. Inconsistent radii, colors, and icon styles reduce credibility. The orange/yellow do match the logo's outer rings; the logo's **blue** is unused. That gives a natural, identity-respecting route to the "navy + gold" direction in CLAUDE.md. **Official school colors (สีประจำโรงเรียน) need owner confirmation.**

## 2. Homepage analysis (current order)

| # | Section | Observations |
|---|---|---|
| 1 | Activity carousel (full-bleed photo) | First thing visitors see is a random photo with **no school name, headline, or context**. Image is chosen client-side after hydration (skeleton first). 12 dot indicators without labels |
| 2 | Orange gradient hero with 5-line slogan | Strong orange, but the slogan as 5 stacked lines in h1 is hard to scan. "เกี่ยวกับเรา" secondary button is **white text on a near-white gradient** and is almost invisible (visually confirmed at 1440px) |
| 3 | Director card | Good content. Quote is the school philosophy, not a director's message |
| 4 | Awards slideshow | Certificate images with `object-contain` on a gradient. Large empty side areas on desktop; autoplay with no pause; no title/caption (date field is always empty) |
| 5 | Departments (4 cards) | Emoji icons; links to staff pages per department, labelled "โครงสร้างการบริหารงาน" |
| 6 | Video + Map | Fine; heading glyphs are emoji |
| 7 | Services (4 cards) | Mixes social, gallery, news, and e-learning. All open in a new tab, even internal links |

**Missing compared with a government school landing page:** news/announcements list with dates, quick links to ITA/OIT and official documents, school facts (levels taught, location), admissions info, contact block before the footer.

## 3. Navigation & information architecture

- Main nav: หน้าแรก · ทำเนียบบุคคลากร (**misspelled**, should be บุคลากร) · ITA · ภาพกิจกรรม. About, E-learning, contact, and news are not in the nav.
- "News" is reached via `/ita/O7` (สารบ้านสามแยก, 142 files). News lives inside a compliance section, so it is hard to find.
- Mobile menu: text glyphs ☰/✕, no `aria-expanded`, dead "ติดต่อเรา" button.
- No breadcrumbs; ITA pages have a "❮ กลับหน้าหลัก ITA" link.
- `/staff` (hard-coded mock) is orphaned and contradicts `/staff/[dept]` (live Drive data).

Suggested top-level IA (for later approval): **หน้าแรก · เกี่ยวกับโรงเรียน (ประวัติ/วิสัยทัศน์/ผู้บริหาร/บุคลากร) · ข่าวสาร · ITA/OIT · บริการ (E-learning, E-Service) · ภาพกิจกรรม · ติดต่อ**, plus a TH/EN switch.

## 4. Page-level findings

| Page | Findings |
|---|---|
| `/ita` | Clear grouping by 12 sections and a search box (good). Very large cards (one per screen on mobile), 12 rainbow section colors, page title is `h2`. Placeholder items show "เอกสารรวม 0 ไฟล์" although they have content |
| `/ita/[id]` | PDF preview in Drive iframe plus file list (good concept). List order flips on each click (bug B1, TECHNOLOGY_AUDIT). No download link, publication date, or file type/size. The `/view → /preview` replace is fragile |
| `/ita/O8` | Embedded Google Form. "ตั้งคำถามใหม่ ↗" button does nothing |
| `/ita/O28` | Complaint channel. Pulsing red icon is alarming; the phone number is hard-coded instead of using `SITE_CONFIG` |
| `/about` | Only philosophy + 2 PDF buttons. Vision/mission/history are not shown as text (not searchable, no SEO value) |
| `/gallery` | Folder tabs + grid + lightbox (good). Lightbox has no Esc/keyboard support, no focus trap. File names shown as captions |
| `/staff/[dept]` | Good structure (head + members). Generic quote attributed to every department head |
| `/e-learning` | Clean card grid. The hard-coded "นวัตกรรมและเทคโนโลยี" card duplicates card markup |
| `/e-learning/flowchart` | Flash emulation. Heavy (7.5 MB SWF), poor on mobile |
| 404 / loading | Default Next 404 (not branded); loading screen is blank |

## 5. Content & copy issues (owner verification needed)

- Footer email `bansamyaek2502@gmail.com` vs config `bansamyeak2502@gmail.com`: **which is correct?**
- `constants.ts`: "มาตราฐาน" (O15) is likely a typo of "มาตรฐาน". O12/O13 titles hard-code years 2566/2565 while `itaYear` is 2569. **Verify against the current official OIT item list.**
- Keyword "เกาะจันทร์์" has a duplicated tone mark; footer "E-Leaning" typo.
- Footer copyright "© 2026": should be dynamic.
- No privacy policy link in footer (O10 exists in ITA).

## 6. Strengths to preserve

- Drive-folder publishing workflow that staff already use.
- Complete OIT O1–O43 structure with search.
- Director, staff, gallery, and video content is real and current.
- Sarabun is an appropriate, highly readable Thai typeface (government-standard family).
- Recent performance work (AVIF, lite YouTube embed, CLS fixes).
