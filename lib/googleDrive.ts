import type { ElearningSubject, ElearningVideo, ImageInfo, ITAFile, ITAGroup } from '@/types/ita';
import { HAND_BUILT_ITA_ITEMS } from '@/lib/constants';

/**
 * Content is published by school staff into Google Drive folders. Each Google Apps Script
 * web app below lists one folder tree as JSON. These URLs are public endpoints (no secrets).
 */
const SCRIPT_URLS = {
  ita: "https://script.google.com/macros/s/AKfycbwIVxywlJZz-p0xFc3BSiZyKPkYob3BF7iid5vyByhiyBiGVAg2H_NUd_RE2P_ukzl6/exec",
  gallery: "https://script.google.com/macros/s/AKfycbwyL7-JVEWUmB49gSc1j91pjfwyhscRpuyxAANYeU73lROAdSwj5XNhhBZobKztEE5C3g/exec",
  awards: "https://script.google.com/macros/s/AKfycbzkQ9xlgbM_y2VSfy1gWKRGyWwQloxHTSJ6xV5k7u2x8hhiIhoF8cG2sLEmymQy49tsjg/exec",
  board: "https://script.google.com/macros/s/AKfycbxvCKngK5zq7RwWk4Sn-8T6CovyRZMDPRJiv5HpsNAbzeSm6p85y_4WOfu4RXK5vzRZ/exec",
  allStaff: "https://script.google.com/macros/s/AKfycbzolkeXrYA5YGFgjd9sl9sWGSdwIPn5AQWng-o-wOxlYJZ-na_0oRvBdELYOY8k7pUE/exec",
  eLearning: "https://script.google.com/macros/s/AKfycbwO97ROWokgf69L18FbWGk37-mOjuOwpPKWrERCzO8reTo2DolsIUCY1r8MnQLBeHnG/exec",
} as const;

/** Re-fetch Drive listings at most every 10 minutes (ISR). */
const REVALIDATE_SECONDS = 600;

// ---------------------------------------------------------------------------
// Fetching
// ---------------------------------------------------------------------------

/**
 * Fetch a JSON array from an Apps Script endpoint. Never throws: on any failure it logs and
 * returns [] so pages render (empty) instead of crashing.
 */
async function fetchJsonArray(url: string, label: string): Promise<unknown[]> {
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS }, redirect: 'follow' });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const data: unknown = await res.json();
    if (!Array.isArray(data)) {
      console.error(`${label}: API did not return an array:`, data);
      return [];
    }
    return data;
  } catch (error) {
    console.error(`Could not fetch ${label}:`, error);
    return [];
  }
}

// ---------------------------------------------------------------------------
// Runtime validation (external data is untrusted: drop malformed entries)
// ---------------------------------------------------------------------------

type UnknownRecord = Record<string, unknown>;
const isRecord = (value: unknown): value is UnknownRecord => typeof value === 'object' && value !== null;
const asString = (value: unknown): string | undefined => (typeof value === 'string' ? value : undefined);

function toITAFile(value: unknown): ITAFile | null {
  if (!isRecord(value)) return null;
  const file_name = asString(value.file_name);
  const url = asString(value.url);
  if (!file_name || !url) return null;
  return { file_name, url, folder_name: asString(value.folder_name) ?? '' };
}

function toITAGroup(value: unknown): ITAGroup | null {
  if (!isRecord(value)) return null;
  const folder_name = asString(value.folder_name);
  if (!folder_name) return null;
  const files = Array.isArray(value.files)
    ? value.files.map(toITAFile).filter((file): file is ITAFile => file !== null)
    : [];
  return { folder_name, files };
}

function toImageInfo(value: unknown): ImageInfo | null {
  if (!isRecord(value)) return null;
  const name = asString(value.name);
  const url = asString(value.url);
  return name !== undefined && url ? { name, url } : null;
}

function toElearningVideo(value: unknown): ElearningVideo | null {
  if (!isRecord(value)) return null;
  const url = asString(value.url);
  if (!url || (typeof value.id !== 'string' && typeof value.id !== 'number')) return null;
  return {
    id: String(value.id),
    // A lesson titled only with a number arrives as a JSON number (e.g. 2).
    name: asString(value.name) ?? (typeof value.name === 'number' ? String(value.name) : ''),
    description: asString(value.description) ?? '',
    url,
  };
}

function toElearningSubject(value: unknown): ElearningSubject | null {
  if (!isRecord(value)) return null;
  const subject = asString(value.subject);
  if (!subject) return null;
  const videos = Array.isArray(value.videos)
    ? value.videos.map(toElearningVideo).filter((video): video is ElearningVideo => video !== null)
    : [];
  return { subject, videos };
}

function parseList<T>(items: unknown[], parse: (value: unknown) => T | null): T[] {
  return items.map(parse).filter((item): item is T => item !== null);
}

/**
 * Order groups by their O-code number (O1, O2, ... O43). Groups whose names are not O-codes
 * (e.g. gallery folders) compare as equal, so their original order is kept.
 */
const oCodeNumber = (group: ITAGroup) => parseInt(group.folder_name.replace('O', ''));
const byOCode = (a: ITAGroup, b: ITAGroup) => oCodeNumber(a) - oCodeNumber(b) || 0;

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export async function getELearningData(): Promise<ElearningSubject[]> {
  return parseList(await fetchJsonArray(SCRIPT_URLS.eLearning, 'e-learning data'), toElearningSubject);
}

export async function getAllStaffImages(): Promise<ITAGroup[]> {
  return parseList(await fetchJsonArray(SCRIPT_URLS.allStaff, 'staff images'), toITAGroup);
}

export async function getBoardImage(): Promise<ImageInfo[]> {
  return parseList(await fetchJsonArray(SCRIPT_URLS.board, 'board image'), toImageInfo);
}

export async function getAwardsUrls(): Promise<ITAGroup[]> {
  return parseList(await fetchJsonArray(SCRIPT_URLS.awards, 'awards'), toITAGroup).sort(byOCode);
}

export async function getGalleryUrls(): Promise<ITAGroup[]> {
  return parseList(await fetchJsonArray(SCRIPT_URLS.gallery, 'gallery'), toITAGroup).sort(byOCode);
}

export async function getItaData(): Promise<ITAGroup[]> {
  const items = await fetchJsonArray(SCRIPT_URLS.ita, 'ITA data');
  // A failed (or empty) response yields an empty list rather than only the placeholders below.
  if (items.length === 0) return [];

  const groups = parseList(items, toITAGroup);
  // Hand-built pages (no Drive folder) are added so they appear on /ita.
  for (const code of HAND_BUILT_ITA_ITEMS) {
    groups.push({ folder_name: code, files: [] });
  }
  return groups.sort(byOCode);
}
