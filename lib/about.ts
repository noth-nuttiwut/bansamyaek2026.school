/**
 * Official school information shown on /about.
 *
 * Source: the school's two PDF documents (links below), transcribed word for word from the rendered
 * pages because the PDFs' text layer drops Thai vowels. Thai numerals are written as Arabic numerals,
 * as on the rest of the site. Deliberate differences from the PDFs, each confirmed by the owner
 * (2026-12-11):
 * - Grade levels: the history PDF says "อนุบาลปีที่ 2"; the owner confirmed อนุบาล 1 – ประถมศึกษาปีที่ 6.
 * - Student and staff counts (as of 10 June 2566) and the number of classrooms (8) are not shown:
 *   no current figures yet.
 * - The PDF's old e-mail address and its data.bopp-obec.info link (no longer resolves) are not shown;
 *   the current contact details come from lib/siteConfig.ts.
 * - An unlabelled list numbered 5–9 after the missions (items 1–4 missing) is not shown.
 *
 * This content is Thai only. Do not translate it without the school's verification.
 */

export const ABOUT_PDFS = {
  history: 'https://drive.google.com/file/d/1U5LdJd9xbfVaCs4AOShyqxjCwvGo7mtb/view?usp=drive_link',
  vision: 'https://drive.google.com/file/d/1J0CxquARL6pkzXKjnsVplJ72b7dMuXeC/view?usp=drive_link',
} as const;

export const AFFILIATION = 'สังกัดสำนักงานเขตพื้นที่การศึกษาประถมศึกษาชลบุรี เขต 2';

// Philosophy and vision text: dictionaries/th.ts (home.philosophy, home.hero.motto), shared with the homepage.

export const MISSIONS: string[] = [
  'ส่งเสริมผู้บริหารสถานศึกษา ครูและบุคลากรทางการศึกษา ผู้เรียนเป็นบุคคลแห่งการเรียนรู้และมีนวัตกรรม รวมถึงครูมีการจัดการเรียนรู้เชิงรุก Active Learning และพัฒนาตนเองอย่างต่อเนื่อง',
  'ส่งเสริมความปลอดภัยในสถานศึกษาทุกรูปแบบและพัฒนาแหล่งเรียนรู้ในโรงเรียน',
  'ส่งเสริมให้ผู้เรียนได้รับการศึกษาทุกระดับและมีระบบการดูแลช่วยเหลือนักเรียนที่สามารถดำเนินการได้อย่างเป็นระบบ',
  'ระดมทรัพยากรจากภาครัฐ/เอกชน หน่วยงานภายนอก ชุมชน บุคคล',
  'สนับสนุนให้คณะกรรมการสถานศึกษา ชุมชน ผู้ปกครองมีส่วนร่วมในการพัฒนาคุณภาพการศึกษา',
  'พัฒนาเด็กปฐมวัยให้มีพัฒนาการครบทั้ง 4 ด้าน สมวัย',
  'ยกระดับผลสัมฤทธิ์ทางการเรียนกลุ่มสาระการเรียนหลัก โดยใช้นวัตกรรมและจัดการเรียนรู้เชิงรุก และส่งเสริมผู้เรียนให้มีคุณลักษณะอันพึงประสงค์และดำรงชีวิตตามหลักปรัชญาของเศรษฐกิจพอเพียง ผู้เรียนใช้เทคโนโลยีในการเรียนรู้อย่างมีประสิทธิภาพ',
  'ส่งเสริมผู้เรียนมีทักษะด้านพหุปัญญา 8 ด้าน เพื่อการเรียนรู้ การดำเนินชีวิต รู้เท่าทันการเปลี่ยนแปลงในอนาคต',
  'จัดทำโครงสร้างการบริหารครอบคลุมอย่างเป็นระบบ โดยยึดหลักธรรมาภิบาลและการมีส่วนร่วม',
];

export const FACTS = {
  founded: { value: 'พ.ศ. 2502', label: 'เปิดทำการสอนครั้งแรก 2 มิถุนายน 2502' },
  levels: { value: 'อนุบาล 1 – ป.6', label: 'ระดับปฐมวัยและประถมศึกษา' },
  area: { value: '9 ไร่ 2 งาน 77\u00a0ตร.ว.', label: 'พื้นที่โรงเรียนทั้งหมด' },
} as const;

export const HISTORY = {
  intro:
    'ตั้งขึ้นด้วยความร่วมมือของชาวบ้านตลาดสามแยกที่เห็นความสำคัญของการศึกษา เปิดทำการสอนครั้งแรกเมื่อวันที่ 2 มิถุนายน พ.ศ. 2502',
  founding: [
    'โรงเรียนบ้านสามแยก ตั้งอยู่ในบริเวณที่เรียกว่า บ้านสามแยก หมู่ 5 ตำบลท่าบุญมี อำเภอเกาะจันทร์ จังหวัดชลบุรี ตั้งขึ้นด้วยความร่วมมือของชาวบ้านตลาดสามแยก ที่เห็นความสำคัญของการศึกษา โดยคุณสุดใจ เล็กคง ได้บริจาคที่ดิน 5 ไร่ 3 งาน 5 ตารางวา ประมาณ 90,000 บาท เพื่อทำการปลูกสร้างอาคารเรียน',
    'เปิดทำการสอนครั้งแรกชั้นประถมศึกษาปีที่ 1 – 4 เมื่อวันที่ 2 มิถุนายน พ.ศ. 2502',
  ],
  // Grade levels corrected to อนุบาลปีที่ 1 by the owner (the PDF says อนุบาลปีที่ 2); the PDF's
  // "รวมทั้งสิ้น 8 ห้องเรียน" is left out until the school has a current figure.
  present:
    'เปิดทำการสอนตั้งแต่ระดับชั้นอนุบาลปีที่ 1 จนถึงระดับชั้นประถมศึกษาปีที่ 6 มีพื้นที่ทั้งสิ้น 9 ไร่ 2 งาน 77 ตารางวา',
  serviceArea: 'หมู่ 10 และหมู่ 12 ตำบลท่าบุญมี อำเภอเกาะจันทร์ จังหวัดชลบุรี',
  landDonation: { donor: 'คุณสุดใจ เล็กคง', area: '5 ไร่ 3 งาน 5 ตารางวา' },
} as const;

/**
 * Numbered places of the school site plan ("ผังบริเวณโรงเรียนบ้านสามแยก" in the history PDF).
 * Place 14 was "พื้นหญ้า" in the PDF; the owner reported (2026-12-11) that it is now the multipurpose
 * building (dome) where students line up in the morning.
 */
export const SITE_PLACES: { n: number; name: string; note?: string }[] = [
  { n: 1, name: 'หอพระ' },
  { n: 2, name: 'ศาลา' },
  { n: 3, name: 'อาคารเรียน อบจ.ชลบุรี' },
  { n: 4, name: 'โรงอาหาร' },
  { n: 5, name: 'ห้องน้ำ' },
  { n: 6, name: 'สนามฟุตบอล' },
  { n: 7, name: 'สนามเด็กเล่น' },
  { n: 8, name: 'โรงจอดรถ' },
  { n: 9, name: 'บ้านพักครู' },
  { n: 10, name: 'ห้องสมุด' },
  { n: 11, name: 'เรือนพยาบาล' },
  { n: 12, name: 'อาคารเรียน' },
  { n: 13, name: 'สนามบาสเกตบอล' },
  { n: 14, name: 'อาคารอเนกประสงค์ (โดม)', note: 'ที่นักเรียนเข้าแถวตอนเช้า' },
];
