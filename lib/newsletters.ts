import { getFileKind } from '@/lib/driveFiles';
import { getItaData } from '@/lib/googleDrive';
import { cleanFileName } from '@/lib/utils';
import type { ITAFile } from '@/types/ita';

/** All issues are listed on the ITA page for item O7 (the Drive folder staff already publish to). */
export const NEWSLETTERS_PATH = '/ita/O7';

const ISSUE_PATTERN = /^(ฉบับที่\s*(\d+)\.(\d+))\s*(.*)$/;

export interface Newsletter {
  file: ITAFile;
  /** "ฉบับที่ 75.68", or empty when the file name does not follow the pattern. */
  issue: string;
  title: string;
}

/**
 * Newest issues of the school newsletter "สารบ้านสามแยก" (infographic images in ITA item O7). Issues are
 * named "ฉบับที่ <number>.<year> <title>"; they are sorted by year then number, newest first, and fall
 * back to Drive order for names without that pattern.
 */
export async function getLatestNewsletters(count: number): Promise<Newsletter[]> {
  const o7 = (await getItaData()).find((group) => group.folder_name === 'O7');
  if (!o7) return [];
  const parsed = o7.files
    .filter((file) => getFileKind(file.file_name) === 'image')
    .map((file, order) => {
      const name = cleanFileName(file.file_name).trim();
      const match = name.match(ISSUE_PATTERN);
      return {
        file,
        order,
        issue: match ? match[1] : '',
        title: match ? match[4] || match[1] : name,
        key: match ? Number(match[3]) * 10000 + Number(match[2]) : -1,
      };
    });
  parsed.sort((a, b) => (b.key !== a.key && a.key >= 0 && b.key >= 0 ? b.key - a.key : a.order - b.order));
  return parsed.slice(0, count).map(({ file, issue, title }) => ({ file, issue, title }));
}
