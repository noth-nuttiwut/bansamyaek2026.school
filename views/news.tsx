import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import ThaiOnlyNotice from '@/components/i18n/ThaiOnlyNotice';
import NewsBrowser from '@/components/news/NewsBrowser';
import NewsletterGrid from '@/components/news/NewsletterGrid';
import { toNewsCardData } from '@/components/news/cardData';
import PageHero from '@/components/ui/PageHero';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { getDictionary } from '@/dictionaries';
import { getNews } from '@/lib/announcements';
import { localizePath, type Locale } from '@/lib/i18n';
import { NEWS_PATH } from '@/lib/news';
import { getLatestNewsletters, NEWSLETTERS_PATH } from '@/lib/newsletters';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const metadata = (lang: Locale) => {
  const { news } = getDictionary(lang);
  // News items are Thai: the English page keeps English chrome but is not indexed (lib/seo.ts).
  return pageMetadata(lang, {
    title: { th: 'ข่าวสาร', en: 'News' },
    description: news.description,
    path: NEWS_PATH,
  });
};

/**
 * /news: school news from the "ข่าว" tab of the announcements sheet (links to Facebook posts), then the
 * latest issues of the school newsletter and a link to the Facebook page.
 */
export default async function NewsPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const labels = dict.news;
  const [news, newsletters] = await Promise.all([getNews(), getLatestNewsletters(6)]);
  const items = news.map((item) => toNewsCardData(item, lang, dict));
  const newslettersHref = localizePath(lang, NEWSLETTERS_PATH);

  return (
    <div className="bg-surface">
      {lang !== 'th' && <ThaiOnlyNotice note={dict.thaiOnly.note} linkLabel={dict.thaiOnly.switchLabel} />}
      <PageHero
        crumbs={[{ label: dict.nav.home, href: localizePath(lang, '/') }, { label: dict.nav.news }]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={labels.kicker}
        title={labels.title}
      >
        <p className="mt-3 max-w-[56ch] text-lg text-on-inverse">{labels.intro}</p>
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 pt-10 pb-16 md:px-8 md:pt-12">
        {items.length > 0 ? (
          <NewsBrowser
            items={items}
            labels={{
              filterLabel: labels.filterLabel,
              all: labels.all,
              categories: labels.categories,
              showing: labels.showing,
              more: labels.more,
              readMore: labels.readMore,
              newTab: dict.common.newTab,
            }}
          />
        ) : (
          <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{labels.empty}</p>
        )}
      </div>

      {newsletters.length > 0 && (
        <section aria-labelledby="newsletters-title" className="bg-surface-sunken py-12 md:py-14">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold text-accent-text">
                  <span className="h-0.5 w-6 rounded-full bg-accent" aria-hidden="true" />
                  {labels.newslettersKicker}
                </p>
                <h2 id="newsletters-title" className="text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold leading-tight text-heading">
                  {labels.newslettersTitle}
                </h2>
              </div>
              <Link
                href={newslettersHref}
                className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-brand underline-offset-4 hover:underline"
              >
                {labels.newslettersAll}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <NewsletterGrid
              issues={newsletters}
              href={newslettersHref}
              className="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
              sizes="(min-width: 1280px) 200px, (min-width: 1024px) 15vw, (min-width: 640px) 30vw, 45vw"
            />
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface-raised px-6 py-5 shadow-card">
          <p className="text-fg-muted">
            <strong className="block font-heading text-[1.06rem] text-heading">{labels.facebookTitle}</strong>
            {labels.facebookText}
          </p>
          <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className={buttonStyles('outline')}>
            {labels.facebookOpen}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">{dict.common.newTab}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
