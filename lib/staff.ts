import { cache } from 'react';
import type { Dictionary } from '@/dictionaries';
import { STAFF_DEPARTMENTS } from '@/lib/constants';
import { getDriveFileId } from '@/lib/driveFiles';
import { getAllStaffImages } from '@/lib/googleDrive';
import { cleanFileName } from '@/lib/utils';

/**
 * Staff data for /staff-gallery, /staff and /staff/<department>.
 *
 * Source: the Drive staff folders only ("1. ผู้บริหาร", "2. งานวิชาการ" … "5. งานบริหารทั่วไป"; inside a
 * department, the sub-folder "หัวหน้า" holds the head and "ผู้ช่วย" the assistants). Photo file names
 * are the person's full name. These folders match the official staff poster ("board" folder).
 * Owner decision 2026-12-12 (docs/design/PHASE6_STAFF_PROPOSAL.md).
 */

export type DepartmentSlug = keyof typeof STAFF_DEPARTMENTS;
type DepartmentKey = keyof Dictionary['home']['about']['departments'];

/** Dictionary key (home.about.departments) of each department, in display order. */
export const DEPARTMENT_KEYS: Record<DepartmentSlug, DepartmentKey> = {
  'academic-affairs-administration': 'academic',
  'budget-finance-administration': 'budget',
  'personnel-administration': 'personnel',
  'general-administration': 'general',
};

/**
 * Positions, transcribed from the staff poster ("ผังบุคลากรโรงเรียนบ้านสามแยก") and confirmed by the
 * owner on 2026-12-12; Drive has names only. The order is the poster's and sets the order of the
 * staff list. Update this map when the poster changes; a name missing here is shown without a position.
 */
const POSITIONS: Record<string, string> = {
  'นางสาวอัญสุรียา นามเหลา': 'ผู้อำนวยการโรงเรียนบ้านสามแยก',
  'นางสาวนันทกา สนิทใจรักษ์': 'ครู ชำนาญการพิเศษ',
  'ว่าที่ร้อยตรีหญิงอริศ รุ่งเอนก': 'ครู ชำนาญการ',
  'นางสาวสุพัตรา ลัมวุฒิ': 'ครู',
  'นางสาวอรอนงค์ ศรีณรงค์': 'ครู',
  'นางสาวอัยรินทร์ ธันยจิตรานนท์': 'ครู',
  'นางสาวสุภัทรา ชื่นบาน': 'ครูผู้ช่วย',
  'นางสาวสุภัชชา บูรณะ': 'พนักงานราชการ',
  'นางสาวสุพรรษา ปานเพ็ชร': 'ครูอัตราจ้าง',
  'นายสุทัศน์ เอนกนวล': 'ลูกจ้างชั่วคราว',
};
const POSITION_ORDER = Object.keys(POSITIONS);

export interface StaffMember {
  /** Full name with title, in Thai. */
  name: string;
  /** Drive file id of the photo. */
  photo: string;
  /** Position from the poster (Thai), if known. */
  position?: string;
}

export interface StaffDepartment {
  slug: DepartmentSlug;
  key: DepartmentKey;
  head: StaffMember | null;
  assistants: StaffMember[];
}

export interface StaffRole {
  slug: DepartmentSlug;
  key: DepartmentKey;
  head: boolean;
}

/** A person across all departments: one entry even when they work in two departments. */
export interface StaffPerson extends StaffMember {
  roles: StaffRole[];
}

export interface StaffData {
  director: StaffMember | null;
  /** Departments that have a Drive folder with at least one photo, in DEPARTMENT_KEYS order. */
  departments: StaffDepartment[];
  /** Everyone except the director, in poster order (names not on the poster last, in Drive order). */
  people: StaffPerson[];
}

// Some file names contain a double space between first and last name.
const personName = (fileName: string) => cleanFileName(fileName).replace(/\s+/g, ' ').trim();

function toMember(file: { file_name: string; url: string }): StaffMember | null {
  const name = personName(file.file_name);
  const photo = getDriveFileId(file.url);
  if (!name || !photo) return null;
  return { name, photo, position: POSITIONS[name] };
}

export const getStaff = cache(async (): Promise<StaffData> => {
  const folders = await getAllStaffImages();

  const directorFile = folders.find((folder) => folder.folder_name.includes('ผู้บริหาร'))?.files[0];
  const director = directorFile ? toMember(directorFile) : null;

  const departments: StaffDepartment[] = [];
  for (const slug of Object.keys(DEPARTMENT_KEYS) as DepartmentSlug[]) {
    const folder = folders.find((item) => item.folder_name.includes(STAFF_DEPARTMENTS[slug]));
    if (!folder) continue;
    let head: StaffMember | null = null;
    const assistants: StaffMember[] = [];
    for (const file of folder.files) {
      const member = toMember(file);
      if (!member) continue;
      if (!head && file.folder_name.includes('หัวหน้า')) head = member;
      else assistants.push(member);
    }
    if (head || assistants.length > 0) departments.push({ slug, key: DEPARTMENT_KEYS[slug], head, assistants });
  }

  const byName = new Map<string, StaffPerson>();
  for (const dept of departments) {
    const entries = [...(dept.head ? [{ member: dept.head, head: true }] : []), ...dept.assistants.map((member) => ({ member, head: false }))];
    for (const { member, head } of entries) {
      if (member.name === director?.name) continue;
      const person = byName.get(member.name) ?? { ...member, roles: [] };
      person.roles.push({ slug: dept.slug, key: dept.key, head });
      byName.set(member.name, person);
    }
  }
  const rank = (name: string) => {
    const i = POSITION_ORDER.indexOf(name);
    return i === -1 ? POSITION_ORDER.length : i;
  };
  // Array.prototype.sort is stable, so people missing from the poster keep their Drive order.
  const people = [...byName.values()].sort((a, b) => rank(a.name) - rank(b.name));

  return { director, departments, people };
});

/** Unprefixed path of a department page. */
export const departmentPath = (slug: DepartmentSlug) => `/staff/${slug}`;

export const isDepartmentSlug = (value: string): value is DepartmentSlug => Object.hasOwn(DEPARTMENT_KEYS, value);

/**
 * Source URL of a staff photo for next/image: Google's resized copy (about 200 KB) instead of the
 * full-size phone photo, so the optimizer's first download is fast (same method as lib/gallery.ts).
 */
export const portraitSrc = (id: string) => `https://lh3.googleusercontent.com/d/${id}=w800`;

/** The staff poster: JPEG copy 2000 px wide (about 1 MB) instead of the 24 MB PNG original. */
export const posterSrc = (id: string) => `https://lh3.googleusercontent.com/d/${id}=w2000-rj`;
