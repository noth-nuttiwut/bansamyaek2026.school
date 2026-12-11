import { createElement, type CSSProperties } from 'react';
import {
  Building2, ClipboardList, Headset, Megaphone, MessageCircleWarning, MessagesSquare, Package, Scale,
  ShieldCheck, Users, Vote, Wallet, type LucideIcon, type LucideProps,
} from 'lucide-react';

/** One icon per ITA section (index 0 = section 1), so sections never rely on color alone. */
const SECTION_ICONS: LucideIcon[] = [
  Building2, // 1 ข้อมูลพื้นฐาน
  Megaphone, // 2 การประชาสัมพันธ์
  MessagesSquare, // 3 การปฏิสัมพันธ์ข้อมูล
  Wallet, // 4 แผนดำเนินงานและงบประมาณ
  ClipboardList, // 5 การปฏิบัติงาน
  Headset, // 6 การให้บริการ
  Package, // 7 การจัดซื้อจัดจ้าง
  Users, // 8 การบริหารทรัพยากรบุคคล
  MessageCircleWarning, // 9 การจัดการเรื่องร้องเรียน
  Vote, // 10 การเปิดโอกาสให้มีส่วนร่วม
  ShieldCheck, // 11 การป้องกันการทุจริต
  Scale, // 12 มาตรการส่งเสริมความโปร่งใส
];

/** The icon of an ITA section (1–12). Decorative: hidden from screen readers. */
export function SectionIcon({ section, ...props }: { section: number } & LucideProps) {
  return createElement(SECTION_ICONS[section - 1] ?? Building2, { 'aria-hidden': true, ...props });
}

/**
 * Points the `sec`, `sec-on`, `sec-soft` and `sec-text` colors at one section's accent
 * (tokens --sec-<n>-* in app/globals.css). Children inherit it.
 */
export function sectionStyle(sectionNumber: number): CSSProperties {
  const n = sectionNumber >= 1 && sectionNumber <= 12 ? sectionNumber : 1;
  return {
    '--sec-solid': `var(--sec-${n}-solid)`,
    '--sec-on': `var(--sec-${n}-on)`,
    '--sec-soft': `var(--sec-${n}-soft)`,
    '--sec-text': `var(--sec-${n}-text)`,
  } as CSSProperties;
}
