import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import FacebookFeed from '@/components/home/FacebookFeed';
import SectionHeading from '@/components/home/SectionHeading';
import type { Dictionary } from '@/dictionaries';
import { LATEST_PROCUREMENT_ANNOUNCEMENT as announcement } from '@/lib/announcements';
import { driveImageUrl, getFileKind } from '@/lib/driveFiles';
import { getItaData } from '@/lib/googleDrive';
import { formatDate, localizePath, type Locale } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { cleanFileName } from '@/lib/utils';
import type { ITAFile } from '@/types/ita';

const NEWS_COUNT = 4;
const ISSUE_PATTERN = /^(ฉบับที่\s*(\d+)\.(\d+))\s*(.*)$/;

interface NewsItem {
  file: ITAFile;
  issue: string;
  title: string;
}

/**
 * Newest newsletters from ITA item O7 (the Drive folder staff already publish to). Issues are named
 * "ฉบับที่ <number>.<year> <title>"; they are sorted by year then number, newest first, and fall back
 * to Drive order for names without that pattern.
 */
function latestNewsletters(files: ITAFile[]): NewsItem[] {
  const parsed = files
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
  return parsed.slice(0, NEWS_COUNT);
}

export default async function LatestNews({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { news } = dict.home;
  const o7 = (await getItaData()).find((group) => group.folder_name === 'O7');
  const items = o7 ? latestNewsletters(o7.files) : [];
  const newsHref = localizePath(lang, '/ita/O7');
  const pageCount = announcement.pages.length;

  return (
    <section aria-labelledby="news-title" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <SectionHeading id="news-title" kicker={news.kicker} title={news.title} more={{ href: newsHref, label: news.more }} />

      {/* lg: newsletters with the Facebook card below on the left, notices spanning the right.
          Small screens keep source order: newsletters, notices, Facebook. */}
      <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-[auto_1fr]">
        {items.length > 0 ? (
          <ul className="grid grid-cols-2 gap-3 self-start sm:grid-cols-4 md:gap-4 lg:col-start-1 lg:row-start-1">
            {items.map(({ file, issue, title }) => (
              <li key={file.url}>
                <Link
                  href={newsHref}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-raised shadow-card transition-colors hover:border-brand"
                >
                  <span className="relative block aspect-[3/4] bg-surface-sunken">
                    <Image
                      src={driveImageUrl(file.url, 600)}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 190px, (min-width: 640px) 22vw, 45vw"
                      className="object-cover object-top"
                    />
                  </span>
                  <span lang="th" className="flex flex-1 flex-col gap-0.5 p-3">
                    {issue && <span className="font-heading text-xs font-semibold text-accent-text">{issue}</span>}
                    <span className="text-sm font-semibold leading-snug text-fg group-hover:text-brand">{title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted lg:col-start-1 lg:row-start-1">{news.empty}</p>
        )}

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <section aria-labelledby="notices-title" className="rounded-2xl border border-border bg-surface-raised p-5 shadow-card">
            <h3 id="notices-title" className="text-lg font-bold text-heading">
              {news.noticesTitle}
            </h3>
            <span className="mt-4 inline-flex rounded-md bg-gold-soft px-2 py-0.5 font-heading text-xs font-bold text-gold-text">
              {news.procurementBadge}
            </span>
            <p lang="th" className="mt-2 font-semibold leading-snug text-heading">{announcement.title}</p>
            <p className="mt-1 text-sm text-fg-muted">
              {news.publishedOn} <time dateTime={announcement.publishedAt}>{formatDate(lang, announcement.publishedAt)}</time>
            </p>
            {/* Page previews large enough to recognise the document; each opens the full-size page. */}
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {announcement.pages.map((page, index) => (
                <li key={page.image.src}>
                  <a
                    href={page.image.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-brand"
                  >
                    <span className="block overflow-hidden bg-white">
                      <Image
                        src={page.image}
                        alt={page.alt}
                        placeholder="blur"
                        sizes="(min-width: 1280px) 200px, (min-width: 1024px) 16vw, (min-width: 640px) 40vw, 45vw"
                        className="aspect-[210/297] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </span>
                    <span className="flex items-center justify-between gap-2 border-t border-border px-3 py-2.5 text-sm font-semibold text-brand">
                      {news.page} {index + 1} {news.of} {pageCount}
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="sr-only">{dict.common.newTab}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="self-start lg:col-start-1 lg:row-start-2">
          <FacebookFeed
            pageUrl={SITE_CONFIG.social.facebook}
            lang={lang}
            labels={{
              title: news.facebookTitle,
              text: news.facebookText,
              load: news.facebookLoad,
              hint: news.facebookHint,
              open: news.facebookOpen,
              frameTitle: news.facebookFrameTitle,
              newTab: dict.common.newTab,
            }}
          />
        </div>
      </div>
    </section>
  );
}
