/**
 * Splash screen shown before the site, once per browser session (components/layout/Splash.tsx).
 *
 * Outside every event below the default splash is shown (school logo and name). During an event
 * (dates inclusive, Thailand time) its image is shown instead. Both close by themselves after a few
 * seconds, or at once with the button or Escape.
 *
 * Events come from the "หน้าต้อนรับ" tab of the announcements sheet (lib/announcements.ts) and from
 * SPLASH_EVENTS below. The choice is made in the browser by an inline script before the first paint, so
 * static and cached pages pick the right splash on the right day. If the sheet cannot be reached only
 * SPLASH_EVENTS and the default are used.
 */

import { getAnnouncementFeed } from '@/lib/announcements';

export interface SplashEvent {
  /** Unique, used in a CSS selector: letters, digits and dashes only. */
  id: string;
  /** First and last day shown, yyyy-mm-dd in Thailand time (inclusive). */
  start: string;
  end: string;
  /** Google Drive image file, shared "anyone with the link". */
  driveId: string;
  /** Pixel size of the image, for layout before it loads; 0 if unknown (laid out as 3:4). */
  width: number;
  height: number;
  /** Thai description of the image (shown on Thai and English pages, as the image is in Thai). */
  alt: string;
}

/** Built-in events, kept in code. Teachers add theirs in the sheet; on a shared day the sheet's wins. */
export const SPLASH_EVENTS: SplashEvent[] = [
  {
    // Royal cremation ceremony; poster from the school's Facebook post (owner request, 2026-12-16).
    id: 'royal-cremation-2569',
    start: '2026-12-16',
    end: '2026-12-20',
    driveId: '1mOW3alpSDgOYVmJRCzS0joGq1GZPLgmC',
    width: 1055,
    height: 1491,
    alt: 'โปสเตอร์โรงเรียนบ้านสามแยก น้อมถวายความอาลัย พระราชพิธีถวายพระเพลิงพระบรมศพ สมเด็จพระนางเจ้าสิริกิติ์ พระบรมราชินีนาถ พระบรมราชชนนีพันปีหลวง วันพุธที่ 16 ธันวาคม พุทธศักราช 2569 ณ พระเมรุมาศ ท้องสนามหลวง',
  },
];

/**
 * Events not yet over (Thailand time), whose splash is put in the page HTML: built-in first, then the
 * sheet's in sheet order. The script uses the last one that covers today, so a sheet row wins over a
 * built-in event and a lower row over a higher one (the sheet's status column says the same).
 */
export async function getSplashEvents(today = splashToday()): Promise<SplashEvent[]> {
  const { splash } = await getAnnouncementFeed();
  const seen = new Set<string>();
  // The same image and dates in code and in the sheet: keep the sheet's.
  const key = (e: SplashEvent) => `${e.driveId}|${e.start}|${e.end}`;
  splash.forEach((e) => seen.add(key(e)));
  return [...SPLASH_EVENTS.filter((e) => !seen.has(key(e))), ...splash].filter((e) => e.end >= today);
}

/** Today's date in Thailand (yyyy-mm-dd). */
export function splashToday(now = Date.now()): string {
  return new Date(now + 7 * 3600_000).toISOString().slice(0, 10);
}

/** How long each splash stays before the site appears by itself. */
export const SPLASH_DEFAULT_MS = 4500;
export const SPLASH_EVENT_MS = 5000;
/** Length of the fade-and-blur exit; matches `.splash` in app/globals.css. */
export const SPLASH_EXIT_MS = 700;
const SESSION_KEY = 'splash-seen';

/**
 * Inline script for <head>. Unless this session has seen it, it sets
 * <html data-splash="default|event-id"> (CSS then shows that splash at the first paint), focuses
 * its button, keeps keyboard focus on it, and closes it after the delay, on the button or on Escape:
 * <html data-splash-leaving> starts the exit, then both attributes are removed. Only <html>
 * attributes change, so React hydration is not affected. Without JavaScript nothing is shown.
 */
export function splashScript(events: SplashEvent[]): string {
  const ranges = JSON.stringify(events.map((e) => [e.id, e.start, e.end]));
  return `(function(){try{var d=document.documentElement,s=sessionStorage;if(s.getItem("${SESSION_KEY}"))return;s.setItem("${SESSION_KEY}","1");var t=new Date(Date.now()+252e5).toISOString().slice(0,10),v="default",ms=${SPLASH_DEFAULT_MS};${ranges}.forEach(function(e){if(t>=e[1]&&t<=e[2]){v=e[0];ms=${SPLASH_EVENT_MS}}});d.dataset.splash=v;d.style.setProperty("--splash-ms",ms+"ms");var end=performance.now()+ms;var b,done=0,close=function(){if(done)return;done=1;d.dataset.splashLeaving="";setTimeout(function(){delete d.dataset.splash;delete d.dataset.splashLeaving;d.style.removeProperty("--splash-ms");if(b&&document.activeElement===b)b.blur()},${SPLASH_EXIT_MS})},start=function(){var r=document.querySelector('[data-splash-variant="'+v+'"]');if(!r){done=1;delete d.dataset.splash;return}b=r.querySelector("button");if(b){b.addEventListener("click",close);b.focus({preventScroll:true})}document.addEventListener("keydown",function(e){if(done)return;if(e.key==="Escape")close();else if(e.key==="Tab"&&b){e.preventDefault();b.focus()}});setTimeout(close,Math.max(1500,end-performance.now()))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",start):start()}catch(e){}})()`;
}
