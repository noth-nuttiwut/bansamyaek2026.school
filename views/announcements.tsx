import Image from 'next/image';
import Link from 'next/link';
import { Download, FileText, Pin } from 'lucide-react';
import AnnouncementList from '@/components/announcements/AnnouncementList';
import { toRowData } from '@/components/announcements/rowData';
import ThaiOnlyNotice from '@/components/i18n/ThaiOnlyNotice';
import PageHero from '@/components/ui/PageHero';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { getDictionary } from '@/dictionaries';
import {
  ANNOUNCEMENTS_PATH, announcementPath, documentKind, driveFileLinks, featuredAnnouncement, filePreview, getAnnouncements,
} from '@/lib/announcements';
import { formatDate, INTL_LOCALE, localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const metadata = (lang: Locale) => {
  const { announcements } = getDictionary(lang);
  // Documents are Thai: the English page keeps English chrome but is not indexed (lib/seo.ts).
  return pageMetadata(lang, {
    title: { th: 'ประกาศโรงเรียน', en: 'School announcements' },
    description: announcements.description,
    path: ANNOUNCEMENTS_PATH,
  });
};

/** /announcements: the featured (pinned or newest) announcement, then all announcements by year. */
export default async function AnnouncementsPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const labels = dict.announcements;
  const documents = await getAnnouncements();
  const featured = featuredAnnouncement(documents);
  const yearFormat = new Intl.DateTimeFormat(INTL_LOCALE[lang], { year: 'numeric', timeZone: 'Asia/Bangkok' });
  const items = documents.map((doc) => ({
    ...toRowData(doc, lang, labels),
    id: doc.id,
    yearLabel: yearFormat.format(new Date(doc.date)),
  }));

  const preview = featured && filePreview(featured.files[0], 600);
  const featuredHref = featured && localizePath(lang, announcementPath(featured.id));
  const featuredPdf = featured?.files[0].source === 'drive' && featured.files[0].kind === 'pdf' ? featured.files[0] : undefined;

  return (
    <div className="bg-surface pb-20">
      {lang !== 'th' && <ThaiOnlyNotice note={dict.thaiOnly.note} linkLabel={dict.thaiOnly.switchLabel} />}
      <PageHero
        crumbs={[{ label: dict.nav.home, href: localizePath(lang, '/') }, { label: labels.title }]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={labels.kicker}
        title={labels.title}
      >
        <p className="mt-3 max-w-[56ch] text-lg text-on-inverse">{labels.intro}</p>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8 md:pt-12">
        {!featured ? (
          <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{labels.empty}</p>
        ) : (
          <>
            <article className="mb-10 grid overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card md:grid-cols-[minmax(13rem,18rem)_1fr]">
              {preview && featuredHref && (
                <Link
                  href={featuredHref}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block aspect-[4/3] overflow-hidden border-b border-border bg-white md:aspect-auto md:min-h-80 md:border-r md:border-b-0"
                >
                  <Image src={preview} alt="" fill sizes="(min-width: 768px) 288px, 100vw" className="object-cover object-top" />
                </Link>
              )}
              <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-fg-muted">
                  <span className="inline-flex items-center gap-1 font-heading font-semibold text-brand">
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.pinned ? labels.pinned : labels.latest}
                  </span>
                  {featured.category && (
                    <span lang="th" className="rounded-md bg-gold-soft px-2 py-0.5 font-heading text-xs font-bold text-gold-text">
                      {featured.category}
                    </span>
                  )}
                  <span>
                    {labels.publishedOn} <time dateTime={featured.date}>{formatDate(lang, featured.date)}</time>
                  </span>
                  <span>{labels.kindLabel(documentKind(featured).kind, documentKind(featured).pages)}</span>
                </p>
                <h2 lang="th" className="text-[clamp(1.2rem,2.2vw,1.5rem)] font-bold leading-snug text-heading">
                  <Link href={featuredHref ?? '#'} className="hover:text-brand">
                    {featured.title}
                  </Link>
                </h2>
                <div className="mt-1 flex flex-wrap gap-3">
                  <Link href={featuredHref ?? '#'} className={buttonStyles('primary')}>
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {labels.open}
                  </Link>
                  {featuredPdf && (
                    <a href={driveFileLinks(featuredPdf.id).download} className={buttonStyles('outline')}>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {labels.downloadPdf}
                    </a>
                  )}
                </div>
              </div>
            </article>

            <AnnouncementList
              items={items}
              featuredId={featured.id}
              labels={{
                searchLabel: labels.searchLabel,
                yearLabel: labels.yearLabel,
                allYears: labels.allYears,
                categoryLabel: labels.categoryLabel,
                allCategories: labels.allCategories,
                countOne: labels.countOne,
                countMany: labels.countMany,
                noResults: labels.noResults,
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}
