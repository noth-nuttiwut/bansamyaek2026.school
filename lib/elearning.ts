import { cache } from 'react';
import { getELearningData } from '@/lib/googleDrive';

/**
 * E-Learning lessons. Subjects and their video lessons come from the school's Drive (Apps Script);
 * the Flowchart lesson is a Flash file in public/flash-player. Subject names, lesson titles and
 * descriptions are the school's own Thai text and are shown as written on both languages.
 */

export interface Lesson {
  /** 1-based position in the subject; also the page anchor `#lesson-<n>`. */
  number: number;
  /** Title as written in Drive. Empty when Drive only gives a number (see `untitled`). */
  title: string;
  /** True when the Drive name is empty or only a number, so the page shows "บทเรียนที่ N" instead. */
  untitled: boolean;
  description: string;
  /** The lesson's video (a Facebook post), as given in Drive; empty unless it is an https address. */
  url: string;
}

export interface Subject {
  name: string;
  lessons: Lesson[];
}

/** The interactive Flash lesson, listed with the Drive subjects on the hub. Thai, as on the old page. */
export const FLOWCHART = {
  subject: 'นวัตกรรมและเทคโนโลยี',
  title: 'นวัตกรรมเรื่อง FlowChart',
  path: '/e-learning/flowchart',
  /** The lesson; it loads ก่อนเรียน.swf (pre-lesson quiz) from the same folder when asked. */
  file: '/flash-player/ตัวเปิด.swf',
  /** Ruffle (about 5.2 MB) + the lesson file (about 7.5 MB), rounded for the start button. */
  downloadMb: 13,
} as const;

/** The address if it is a valid https URL, else ''. Drive text is never used as a link otherwise. */
function httpsUrl(value: string): string {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

export const subjectPath = (name: string) => `/e-learning/${encodeURIComponent(name)}`;
export const lessonAnchor = (lesson: Pick<Lesson, 'number'>) => `lesson-${lesson.number}`;

export const getSubjects = cache(async (): Promise<Subject[]> => {
  const data = await getELearningData();
  return data
    .map((item) => ({
      name: item.subject.trim(),
      lessons: item.videos.map((video, i) => {
        const title = video.name.trim();
        return {
          number: i + 1,
          title,
          untitled: title === '' || /^\d+\.?$/.test(title),
          description: video.description.trim(),
          url: httpsUrl(video.url),
        };
      }),
    }))
    .filter((subject) => subject.name !== '' && subject.lessons.length > 0);
});

/** The subject for a route parameter, which may arrive encoded or decoded. */
export function findSubject(subjects: Subject[], param: string): Subject | undefined {
  let name = param;
  try {
    name = decodeURIComponent(param);
  } catch {
    // Not percent-encoded: use as is.
  }
  return subjects.find((subject) => subject.name === name.trim());
}

/**
 * Facebook's video player for a Facebook video or reel URL, or undefined for any other address,
 * so that only Facebook is ever framed. `autoplay` starts it right away: the visitor has just
 * pressed play on the page.
 */
export function facebookEmbedUrl(url: string): string | undefined {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return undefined;
  }
  if (parsed.protocol !== 'https:' || !/(^|\.)facebook\.com$|^fb\.watch$/.test(parsed.hostname)) return undefined;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true`;
}
