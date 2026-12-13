import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Pin } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import {
  ANNOUNCEMENTS_PATH, announcementPath, featuredAnnouncement, filePreview, getAnnouncements,
} from '@/lib/announcements';
import { formatDate, localizePath, type Locale } from '@/lib/i18n';
import AnnouncementRow from './AnnouncementRow';
import { toRowData } from './rowData';

const LATEST_COUNT = 3;

/**
 * Homepage "ประกาศโรงเรียน" box: the pinned (else newest) announcement with a large first-page preview,
 * then the next newest announcements and a link to /announcements.
 */
export default async function AnnouncementsBox({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { news } = dict.home;
  const labels = dict.announcements;
  const documents = await getAnnouncements();
  const featured = featuredAnnouncement(documents);
  const latest = documents.filter((doc) => doc !== featured).slice(0, LATEST_COUNT);
  const preview = featured && filePreview(featured.files[0], 800);

  return (
    <section aria-labelledby="notices-title" className="rounded-2xl border border-border bg-surface-raised p-5 shadow-card">
      <h3 id="notices-title" className="text-lg font-bold text-heading">
        {news.noticesTitle}
      </h3>

      {!featured ? (
        <p className="mt-4 text-fg-muted">{news.noticesEmpty}</p>
      ) : (
        <Link href={localizePath(lang, announcementPath(featured.id))} className="group mt-4 block">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-fg-muted">
            {featured.pinned && (
              <span className="inline-flex items-center gap-1 font-heading font-semibold text-brand">
                <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                {labels.pinned}
              </span>
            )}
            {featured.category && (
              <span lang="th" className="rounded-md bg-gold-soft px-2 py-0.5 font-heading text-xs font-bold text-gold-text">
                {featured.category}
              </span>
            )}
            <span>
              {labels.publishedOn} <time dateTime={featured.date}>{formatDate(lang, featured.date)}</time>
            </span>
          </span>
          <span lang="th" className="mt-2 block font-semibold leading-snug text-heading group-hover:text-brand">
            {featured.title}
          </span>
          <span className="mt-4 block overflow-hidden rounded-xl border border-border bg-surface transition-colors group-hover:border-brand">
            {preview && (
              // The first page, cropped to its top (letterhead, title); the full document opens on its page.
              <span className="relative block aspect-[4/3] overflow-hidden bg-white">
                <Image
                  src={preview}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, 90vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </span>
            )}
            <span className="flex items-center justify-between gap-2 border-t border-border px-4 py-2.5 font-heading text-sm font-semibold text-brand">
              {labels.openDocument}
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
          </span>
        </Link>
      )}

      {latest.length > 0 && (
        <>
          <h4 className="mt-6 mb-2.5 text-sm font-bold text-fg-muted">{news.noticesLatest}</h4>
          <ul className="flex flex-col gap-2.5">
            {latest.map((doc) => (
              <li key={doc.id}>
                <AnnouncementRow item={toRowData(doc, lang, labels)} compact />
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-3 flex justify-end">
        <Link
          href={localizePath(lang, ANNOUNCEMENTS_PATH)}
          className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-brand underline-offset-4 hover:underline"
        >
          {news.noticesAll}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
