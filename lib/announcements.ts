import { cache } from 'react';
import type { StaticImageData } from 'next/image';
import procurementPlan2570Page1 from '@/public/announcements/procurement-plan-2570-page-1.jpg';
import procurementPlan2570Page2 from '@/public/announcements/procurement-plan-2570-page-2.jpg';
import { driveImageUrl } from '@/lib/driveFiles';
import { isFacebookUrl, NEWS_CATEGORIES, sortNews, type NewsCategory, type NewsItem } from '@/lib/news';
import { SITE_URL } from '@/lib/siteConfig';
import type { SplashEvent } from '@/lib/splash';

/**
 * School announcements, managed by teachers in a Google Sheet (see docs/guides/announcements-setup.th.md):
 * - documents: official announcements published as PDF files or page images in Google Drive;
 * - alerts: short urgent / informational notices shown as a bar on every page;
 * - news: links to the school's Facebook posts, for /news and the homepage (lib/news.ts).
 *
 * The sheet's Apps Script web app (scripts/apps-script/announcements.gs) returns only public fields as
 * JSON. Until that URL is configured, or when it cannot be reached, the site shows FALLBACK_DOCUMENTS
 * (stored in this repository), no alerts and no news.
 */

/**
 * Web app URL of the announcements Apps Script (public read-only endpoint, no secrets). Deployed
 * 2026-12-15 from the sheet "ประกาศเว็บไซต์โรงเรียน" in the school's Drive.
 */
const ANNOUNCEMENTS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyJUHUeGiULgxzS_PDzTVO06M-UQCV9rFpMig8Pla7kdgpPItwyO-HfIgwC6_Jbtixy/exec';
/** Optional override, e.g. a local mock feed for testing. */
const FEED_URL = process.env.ANNOUNCEMENTS_FEED_URL || ANNOUNCEMENTS_SCRIPT_URL;

/** Teachers expect edits to appear within minutes. */
export const ANNOUNCEMENTS_REVALIDATE_SECONDS = 300;

export type DriveFileKindForDoc = 'pdf' | 'image' | 'other';

export type AnnouncementFile =
  | { source: 'drive'; id: string; kind: DriveFileKindForDoc; name: string }
  | { source: 'local'; kind: 'image'; image: StaticImageData; alt: string };

export interface Announcement {
  /** Stable id used in the URL: the Drive id of the first file (or a slug for repository items). */
  id: string;
  /** Official title, exactly as printed on the document. */
  title: string;
  /** Publication date (ISO yyyy-mm-dd, Gregorian). */
  date: string;
  /** Optional free-text category typed by teachers (categories are not fixed yet). */
  category: string;
  pinned: boolean;
  /** One PDF, or the pages of the document as images, in order. */
  files: AnnouncementFile[];
}

export type AlertLevel = 'urgent' | 'info';

export interface SiteAlert {
  id: string;
  level: AlertLevel;
  text: string;
  /** Optional "read more" link: https URL or a site path. */
  url?: string;
  /** First and last day to show (ISO yyyy-mm-dd, inclusive). */
  start?: string;
  end?: string;
}

export interface AnnouncementFeed {
  documents: Announcement[];
  alerts: SiteAlert[];
  /** Newest first. */
  news: NewsItem[];
  /** Splash images for special days (tab "หน้าต้อนรับ"), current and upcoming, in sheet order. */
  splash: SplashEvent[];
  /** 'sheet' when the data came from the Apps Script, 'fallback' otherwise. */
  source: 'sheet' | 'fallback';
}

/**
 * Shown until the sheet is set up (and if it cannot be reached). The images were downloaded from the
 * school's Google Drive folder on 2026-12-11; title and date are as printed on the document.
 */
const FALLBACK_DOCUMENTS: Announcement[] = [
  {
    id: 'procurement-plan-2570',
    title: 'ประกาศโรงเรียนบ้านสามแยก เรื่อง เผยแพร่แผนการจัดซื้อจัดจ้าง ประจำปีงบประมาณ พ.ศ. 2570',
    date: '2026-12-09',
    category: 'จัดซื้อจัดจ้าง',
    pinned: true,
    files: [
      {
        source: 'local',
        kind: 'image',
        image: procurementPlan2570Page1,
        alt: 'ประกาศโรงเรียนบ้านสามแยก เรื่อง เผยแพร่แผนการจัดซื้อจัดจ้าง ประจำปีงบประมาณ พ.ศ. 2570 ประกาศ ณ วันที่ 9 ธันวาคม พ.ศ. 2569 ลงนามโดยนางสาวอัญสุรียา นามเหลา ผู้อำนวยการโรงเรียนบ้านสามแยก (หน้า 1)',
      },
      {
        source: 'local',
        kind: 'image',
        image: procurementPlan2570Page2,
        alt: 'รายละเอียดแนบท้ายประกาศเผยแพร่แผนการจัดซื้อจัดจ้าง ประจำปีงบประมาณ พ.ศ. 2570: โครงการซ่อมแซมฝ้าเพดาน เปลี่ยนหลังคาอาคารเรียน องค์การบริหารส่วนจังหวัดชลบุรี งบประมาณ 1,712,000.00 บาท คาดว่าจะประกาศจัดซื้อจัดจ้าง เดือนธันวาคม 2569 (หน้า 2)',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Feed validation (external data is untrusted: drop malformed entries)
// ---------------------------------------------------------------------------

type UnknownRecord = Record<string, unknown>;
const isRecord = (value: unknown): value is UnknownRecord => typeof value === 'object' && value !== null;
const str = (value: unknown, max: number): string => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const DRIVE_ID = /^[-\w]{20,}$/;
const isoDate = (value: unknown): string | undefined => {
  const s = str(value, 10);
  return ISO_DATE.test(s) && !Number.isNaN(Date.parse(s)) ? s : undefined;
};

type DriveFile = Extract<AnnouncementFile, { source: 'drive' }>;

function toFile(value: unknown): DriveFile | null {
  if (!isRecord(value)) return null;
  const id = str(value.id, 100);
  const kind = value.kind === 'pdf' || value.kind === 'image' ? value.kind : 'other';
  return DRIVE_ID.test(id) ? { source: 'drive', id, kind, name: str(value.name, 200) } : null;
}

function toAnnouncement(value: unknown): Announcement | null {
  if (!isRecord(value)) return null;
  const files = Array.isArray(value.files) ? value.files.map(toFile).filter((f): f is DriveFile => f !== null) : [];
  const title = str(value.title, 300);
  const date = isoDate(value.date);
  if (!title || !date || files.length === 0) return null;
  return {
    id: files[0].id,
    title,
    date,
    category: str(value.category, 60),
    pinned: value.pinned === true,
    // Pages of a scanned document are all images; if the first file is an image, other kinds are dropped.
    files: files[0].kind === 'image' ? files.filter((f) => f.kind === 'image') : files,
  };
}

/** Hosts of this website: a link to one of them is shown as a site path (same tab, current language). */
const SITE_HOSTS = new Set([new URL(SITE_URL).host, 'bansamyaek-school.vercel.app']);

/** Links shown on the site: https URLs or site paths only (no javascript:, data:, etc.). */
function safeUrl(value: unknown): string | undefined {
  const url = str(value, 500);
  if (/^https:\/\/[^\s]+$/i.test(url)) {
    try {
      const parsed = new URL(url);
      return SITE_HOSTS.has(parsed.host) ? parsed.pathname + parsed.search + parsed.hash : parsed.href;
    } catch {
      return undefined;
    }
  }
  if (/^\/(?!\/)[^\s]*$/.test(url)) return url;
  return undefined;
}

function toAlert(value: unknown): SiteAlert | null {
  if (!isRecord(value)) return null;
  const id = str(value.id, 64);
  const text = str(value.text, 400);
  if (!/^[-\w]{4,64}$/.test(id) || !text) return null;
  return {
    id,
    level: value.level === 'urgent' ? 'urgent' : 'info',
    text,
    url: safeUrl(value.url),
    start: isoDate(value.start),
    end: isoDate(value.end),
  };
}

function toSplashEvent(value: unknown): SplashEvent | null {
  if (!isRecord(value)) return null;
  const id = str(value.id, 64);
  const start = isoDate(value.start);
  const end = isoDate(value.end);
  const driveId = str(value.image, 100);
  const alt = str(value.alt, 400).replace(/\s+/g, ' ');
  if (!/^[-\w]{4,64}$/.test(id) || !start || !end || end < start || !DRIVE_ID.test(driveId) || !alt) return null;
  const size = (v: unknown) => (typeof v === 'number' && Number.isInteger(v) && v > 0 && v <= 20000 ? v : 0);
  const width = size(value.width);
  const height = size(value.height);
  // Prefixed: built-in event ids are words, sheet ids are hex.
  return { id: `s-${id}`, start, end, driveId, alt, width: width && height ? width : 0, height: width && height ? height : 0 };
}

function toNewsItem(value: unknown): NewsItem | null {
  if (!isRecord(value)) return null;
  const id = str(value.id, 64);
  // Text pasted from a Facebook post often has line breaks: cards show it as one paragraph.
  const oneLine = (text: string) => text.replace(/\s+/g, ' ').trim();
  const title = oneLine(str(value.title, 300));
  const date = isoDate(value.date);
  const category = NEWS_CATEGORIES.find((c) => c === value.category) as NewsCategory | undefined;
  if (!/^[-\w]{4,64}$/.test(id) || !title || !date || !category) return null;
  const url = str(value.url, 500);
  const cover = str(value.cover, 100);
  return {
    id,
    title,
    date,
    category,
    summary: oneLine(str(value.summary, 300)),
    url: isFacebookUrl(url) ? new URL(url).href : undefined,
    cover: DRIVE_ID.test(cover) ? cover : undefined,
  };
}

async function fetchFeed(): Promise<Omit<AnnouncementFeed, 'source'> | null> {
  if (!FEED_URL) return null;
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: ANNOUNCEMENTS_REVALIDATE_SECONDS }, redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: unknown = await res.json();
    if (!isRecord(data) || !Array.isArray(data.documents) || !Array.isArray(data.alerts)) {
      throw new Error('unexpected response shape');
    }
    const documents = data.documents.map(toAnnouncement).filter((d): d is Announcement => d !== null);
    // Duplicate ids (the same file listed twice) would collide in URLs: keep the first.
    const seen = new Set<string>();
    const newsIds = new Set<string>();
    // `news` was added after the first deployment: a feed without it simply has no news yet.
    const news = Array.isArray(data.news) ? data.news.map(toNewsItem).filter((n): n is NewsItem => n !== null) : [];
    // `splash` likewise came later (tab "หน้าต้อนรับ").
    const splashIds = new Set<string>();
    const splash = Array.isArray(data.splash) ? data.splash.map(toSplashEvent).filter((e): e is SplashEvent => e !== null) : [];
    return {
      documents: documents.filter((d) => !seen.has(d.id) && seen.add(d.id)),
      alerts: data.alerts.map(toAlert).filter((a): a is SiteAlert => a !== null),
      news: news.filter((n) => !newsIds.has(n.id) && newsIds.add(n.id)),
      splash: splash.filter((e) => !splashIds.has(e.id) && splashIds.add(e.id)),
    };
  } catch (error) {
    console.error('Could not fetch announcements:', error);
    return null;
  }
}

/** Newest first; the sort is stable, so the sheet's order is kept for documents of the same day. */
const byDateDesc = (a: Announcement, b: Announcement) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1);

export const getAnnouncementFeed = cache(async (): Promise<AnnouncementFeed> => {
  const feed = await fetchFeed();
  if (!feed) return { documents: FALLBACK_DOCUMENTS, alerts: [], news: [], splash: [], source: 'fallback' };
  return {
    documents: [...feed.documents].sort(byDateDesc),
    alerts: feed.alerts,
    news: sortNews(feed.news),
    splash: feed.splash,
    source: 'sheet',
  };
});

/** School news, newest first (empty until teachers add rows, or if the sheet cannot be reached). */
export async function getNews(): Promise<NewsItem[]> {
  return (await getAnnouncementFeed()).news;
}

export async function getAnnouncements(): Promise<Announcement[]> {
  return (await getAnnouncementFeed()).documents;
}

export async function findAnnouncement(id: string): Promise<Announcement | undefined> {
  return (await getAnnouncements()).find((doc) => doc.id === id);
}

/** The pinned announcement (newest pinned), else the newest one. */
export function featuredAnnouncement(documents: Announcement[]): Announcement | undefined {
  return documents.find((doc) => doc.pinned) ?? documents[0];
}

/** Today's date in Thailand (ISO yyyy-mm-dd). */
export const bangkokToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date());

/** Alerts whose display window includes `today`; urgent ones first. */
export async function getActiveAlerts(today = bangkokToday()): Promise<SiteAlert[]> {
  const { alerts } = await getAnnouncementFeed();
  return alerts
    .filter((alert) => (!alert.start || alert.start <= today) && (!alert.end || today <= alert.end))
    .sort((a, b) => (a.level === b.level ? 0 : a.level === 'urgent' ? -1 : 1));
}

// ---------------------------------------------------------------------------
// Paths and file URLs
// ---------------------------------------------------------------------------

export const ANNOUNCEMENTS_PATH = '/announcements';
export const announcementPath = (id: string) => `${ANNOUNCEMENTS_PATH}/${id}`;

const driveView = (id: string) => `https://drive.google.com/file/d/${id}/view`;

/** Page image for previews: Drive renders images and the first page of a PDF. */
export function filePreview(file: AnnouncementFile, width: number): string | StaticImageData | null {
  if (file.source === 'local') return file.image;
  return file.kind === 'other' ? null : driveImageUrl(driveView(file.id), width);
}

export const driveFileLinks = (id: string) => ({
  view: driveView(id),
  embed: `https://drive.google.com/file/d/${id}/preview`,
  download: `https://drive.google.com/uc?export=download&id=${id}`,
});

/** What the document is made of, for labels: one PDF, N page images, or another file type. */
export function documentKind(doc: Announcement): { kind: DriveFileKindForDoc; pages: number } {
  const first = doc.files[0];
  return first.kind === 'image' ? { kind: 'image', pages: doc.files.length } : { kind: first.kind, pages: 1 };
}
