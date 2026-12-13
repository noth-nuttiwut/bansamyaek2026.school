import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Download, ExternalLink, FileText } from 'lucide-react';
import ThaiOnlyNotice from '@/components/i18n/ThaiOnlyNotice';
import PageHero from '@/components/ui/PageHero';
import { getDictionary, type Dictionary } from '@/dictionaries';
import {
  ANNOUNCEMENTS_PATH, announcementPath, documentKind, driveFileLinks, filePreview, findAnnouncement, getAnnouncements,
  type Announcement, type AnnouncementFile,
} from '@/lib/announcements';
import { formatDate, localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

type Params = Promise<{ id: string }>;

// One page per announcement known at build time; newer ones render on first request (ISR).
export async function staticParams() {
  return (await getAnnouncements()).map((doc) => ({ id: doc.id }));
}

export async function metadata(lang: Locale, params: Params): Promise<Metadata> {
  const doc = await findAnnouncement((await params).id);
  if (!doc) return {};
  const labels = getDictionary(lang).announcements;
  const preview = filePreview(doc.files[0], 1200);
  return pageMetadata(lang, {
    title: doc.title,
    description: labels.docDescription(doc.title, formatDate(lang, doc.date)),
    path: announcementPath(doc.id),
    ...(preview ? { images: [{ url: typeof preview === 'string' ? preview : preview.src, alt: doc.title }] } : {}),
  });
}

const shortCrumb = (title: string) => (title.length > 48 ? `${title.slice(0, 46).trimEnd()}…` : title);
const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** A PDF (or other Drive file): inline viewer on large screens, a tappable first-page preview on phones. */
function DriveDocument({ file, doc, labels, newTabLabel }: { file: Extract<AnnouncementFile, { source: 'drive' }>; doc: Announcement; labels: Dictionary['announcements']; newTabLabel: string }) {
  const links = driveFileLinks(file.id);
  const preview = filePreview(file, 900);
  return (
    <section aria-label={labels.viewerTitle(doc.title)} className="overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card">
      {file.kind === 'pdf' && (
        // loading="lazy" + display:none below lg: browsers do not load the hidden viewer on phones.
        <iframe
          src={links.embed}
          title={labels.viewerTitle(doc.title)}
          loading="lazy"
          allowFullScreen
          className="hidden h-[85vh] min-h-[36rem] w-full border-0 bg-white lg:block"
        />
      )}
      {preview && (
        <a href={links.view} {...newTab} className={`group block bg-surface-sunken p-3 focus-visible:outline-offset-[-3px] ${file.kind === 'pdf' ? 'lg:hidden' : ''}`}>
          <span className="relative mx-auto block aspect-[210/297] max-w-md overflow-hidden rounded-lg border border-border bg-white">
            <Image src={preview} alt={labels.pageAlt(doc.title, 1, 1)} fill sizes="(min-width: 480px) 448px, 92vw" className="object-cover object-top" />
          </span>
          <span className="mt-3 flex items-center justify-center gap-1.5 font-heading font-semibold text-brand group-hover:underline">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            {labels.tapToOpen}
            <span className="sr-only">{newTabLabel}</span>
          </span>
        </a>
      )}
      {!preview && (
        <p lang="th" className="flex items-center gap-3 p-6 font-semibold text-heading">
          <FileText className="h-6 w-6 shrink-0 text-brand" aria-hidden="true" />
          {file.name || doc.title}
        </p>
      )}
    </section>
  );
}

/** A document published as page images: every page at full width, each opening at full size. */
function ImagePages({ doc, labels, newTabLabel }: { doc: Announcement; labels: Dictionary['announcements']; newTabLabel: string }) {
  const total = doc.files.length;
  return (
    <ol className="mx-auto flex max-w-4xl flex-col gap-8">
      {doc.files.map((file, index) => {
        const n = index + 1;
        const full = file.source === 'local' ? file.image.src : driveFileLinks(file.id).view;
        const alt = file.source === 'local' ? file.alt : labels.pageAlt(doc.title, n, total);
        return (
          <li key={file.source === 'local' ? file.image.src : file.id}>
            <figure className="overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card">
              <a href={full} {...newTab} className="block bg-white focus-visible:outline-offset-[-3px]">
                {file.source === 'local' ? (
                  <Image src={file.image} alt={alt} placeholder="blur" sizes="(min-width: 960px) 896px, 100vw" className="h-auto w-full" />
                ) : (
                  // Size unknown: A4 portrait reserves the space; the image keeps its own ratio once loaded.
                  <Image src={filePreview(file, 1600) as string} alt={alt} width={1240} height={1754} sizes="(min-width: 960px) 896px, 100vw" className="h-auto w-full" />
                )}
              </a>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-2.5 text-sm">
                <span className="font-heading font-semibold text-fg-muted">{labels.pageLabel(n, total)}</span>
                <a href={full} {...newTab} className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-brand hover:underline">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {labels.openFullImage}
                  <span className="sr-only">{newTabLabel}</span>
                </a>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ol>
  );
}

/** /announcements/<id>: one announcement, readable on the page (PDF viewer or page images). */
export default async function AnnouncementPage({ lang, params }: { lang: Locale; params: Params }) {
  const doc = await findAnnouncement((await params).id);
  if (!doc) notFound();

  const dict = getDictionary(lang);
  const labels = dict.announcements;
  const { kind, pages } = documentKind(doc);
  const pdf = doc.files[0].source === 'drive' && kind !== 'image' ? doc.files[0] : undefined;
  const listHref = localizePath(lang, ANNOUNCEMENTS_PATH);

  return (
    <div className="bg-surface pb-20">
      {lang !== 'th' && <ThaiOnlyNotice note={dict.thaiOnly.note} linkLabel={dict.thaiOnly.switchLabel} />}
      <PageHero
        crumbs={[
          { label: dict.nav.home, href: localizePath(lang, '/') },
          { label: labels.title, href: listHref },
          { label: shortCrumb(doc.title) },
        ]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={labels.title}
        title={doc.title}
        titleLang="th"
        compact
      >
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-on-inverse">
          {doc.category && (
            <span lang="th" className="rounded-md bg-white/10 px-2.5 py-0.5 font-heading text-sm font-semibold text-white ring-1 ring-white/20">
              {doc.category}
            </span>
          )}
          <span>
            {labels.publishedOn} <time dateTime={doc.date}>{formatDate(lang, doc.date)}</time>
          </span>
          <span aria-hidden="true">·</span>
          <span>{labels.kindLabel(kind, pages)}</span>
        </p>
        {pdf && (
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={driveFileLinks(pdf.id).view} {...newTab} className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-band-cta px-6 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-band-cta-hover">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {labels.openNewTab}
              <span className="sr-only">{dict.common.newTab}</span>
            </a>
            <a href={driveFileLinks(pdf.id).download} className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/60 px-6 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-white/15">
              <Download className="h-4 w-4" aria-hidden="true" />
              {kind === 'pdf' ? labels.downloadPdf : labels.download}
            </a>
          </div>
        )}
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8 md:pt-12">
        {kind === 'image' ? (
          <ImagePages doc={doc} labels={labels} newTabLabel={dict.common.newTab} />
        ) : (
          <div className="flex flex-col gap-8">
            {doc.files.map((file) =>
              file.source === 'drive' ? (
                <DriveDocument key={file.id} file={file} doc={doc} labels={labels} newTabLabel={dict.common.newTab} />
              ) : null,
            )}
          </div>
        )}

        <p className="mt-10">
          <Link href={listHref} className="inline-flex min-h-11 items-center gap-2 font-heading font-semibold text-brand underline-offset-4 hover:underline">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {labels.back}
          </Link>
        </p>
      </div>
    </div>
  );
}
