import type { Dictionary } from '@/dictionaries';
import { announcementPath, documentKind, type Announcement } from '@/lib/announcements';
import { formatDate, localizePath, type Locale } from '@/lib/i18n';
import type { AnnouncementRowData } from './AnnouncementRow';

/** Serializable list data for an announcement (Server → Client Components). */
export function toRowData(doc: Announcement, lang: Locale, labels: Dictionary['announcements']): AnnouncementRowData {
  const { kind, pages } = documentKind(doc);
  return {
    href: localizePath(lang, announcementPath(doc.id)),
    title: doc.title,
    date: doc.date,
    dateLabel: formatDate(lang, doc.date),
    category: doc.category,
    kind,
    kindLabel: labels.kindLabel(kind, pages),
  };
}
