import type { StaticImageData } from 'next/image';
import procurementPlan2570Page1 from '@/public/announcements/procurement-plan-2570-page-1.jpg';
import procurementPlan2570Page2 from '@/public/announcements/procurement-plan-2570-page-2.jpg';

export interface AnnouncementPage {
  image: StaticImageData;
  /** Text alternative describing the page content (transcribed from the official document). */
  alt: string;
}

export interface Announcement {
  /** Official document title, as printed on the document. */
  title: string;
  /** Publication date of the document (ISO 8601, Gregorian). */
  publishedAt: string;
  pages: AnnouncementPage[];
}

/**
 * Latest procurement announcement shown on the homepage.
 *
 * To publish a new announcement: add the page images to `public/announcements/`,
 * import them above, and update this object. Keep the title and date exactly as
 * printed on the official document.
 *
 * Source: Google Drive folder provided by the school (files owned by the school account),
 * uploaded 2026-12-11.
 */
export const LATEST_PROCUREMENT_ANNOUNCEMENT: Announcement = {
  title:
    'ประกาศโรงเรียนบ้านสามแยก เรื่อง เผยแพร่แผนการจัดซื้อจัดจ้าง ประจำปีงบประมาณ พ.ศ. 2570',
  publishedAt: '2026-12-09',
  pages: [
    {
      image: procurementPlan2570Page1,
      alt: 'ประกาศโรงเรียนบ้านสามแยก เรื่อง เผยแพร่แผนการจัดซื้อจัดจ้าง ประจำปีงบประมาณ พ.ศ. 2570 ประกาศ ณ วันที่ 9 ธันวาคม พ.ศ. 2569 ลงนามโดยนางสาวอัญสุรียา นามเหลา ผู้อำนวยการโรงเรียนบ้านสามแยก (หน้า 1)',
    },
    {
      image: procurementPlan2570Page2,
      alt: 'รายละเอียดแนบท้ายประกาศเผยแพร่แผนการจัดซื้อจัดจ้าง ประจำปีงบประมาณ พ.ศ. 2570: โครงการซ่อมแซมฝ้าเพดาน เปลี่ยนหลังคาอาคารเรียน องค์การบริหารส่วนจังหวัดชลบุรี งบประมาณ 1,712,000.00 บาท คาดว่าจะประกาศจัดซื้อจัดจ้าง เดือนธันวาคม 2569 (หน้า 2)',
    },
  ],
};
