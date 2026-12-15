/**
 * School news (/news and the homepage). Teachers post news on the school's Facebook page, then add a
 * row to the "ข่าว" tab of the announcements sheet (docs/guides/announcements-setup.th.md): title,
 * date, category, link to the post, optional summary and cover photo. The sheet's Apps Script returns
 * these rows in the same feed as announcements; lib/announcements.ts validates them.
 */

export const NEWS_CATEGORIES = ['activity', 'notice', 'award'] as const;
export type NewsCategory = (typeof NEWS_CATEGORIES)[number];

export interface NewsItem {
  /** Stable id from the sheet (hash of date, title and link). */
  id: string;
  title: string;
  /** Date of the news (ISO yyyy-mm-dd, Gregorian). */
  date: string;
  category: NewsCategory;
  summary: string;
  /** Link to the Facebook post (https, Facebook hosts only), if given. */
  url?: string;
  /** Drive file id of the cover photo (an image shared "anyone with the link"), if given. */
  cover?: string;
}

export const NEWS_PATH = '/news';

/** Hosts a news link may point to: the school posts its news on Facebook. */
const FACEBOOK_HOSTS = /^((www|m|web|business)\.)?(facebook\.com|fb\.watch|fb\.me)$/i;

export function isFacebookUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && FACEBOOK_HOSTS.test(parsed.hostname);
  } catch {
    return false;
  }
}

/**
 * Newest first. Teachers add rows at the bottom of the sheet, so for news of the same day the lower
 * row (added later) comes first.
 */
export function sortNews(items: NewsItem[]): NewsItem[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => (a.item.date === b.item.date ? b.index - a.index : a.item.date < b.item.date ? 1 : -1))
    .map(({ item }) => item);
}
