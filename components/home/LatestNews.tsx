import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import AnnouncementsBox from '@/components/announcements/AnnouncementsBox';
import FacebookFeed from '@/components/home/FacebookFeed';
import SectionHeading from '@/components/home/SectionHeading';
import NewsCard from '@/components/news/NewsCard';
import NewsletterGrid from '@/components/news/NewsletterGrid';
import { toNewsCardData } from '@/components/news/cardData';
import type { Dictionary } from '@/dictionaries';
import { getNews } from '@/lib/announcements';
import { localizePath, type Locale } from '@/lib/i18n';
import { NEWS_PATH } from '@/lib/news';
import { getLatestNewsletters, NEWSLETTERS_PATH } from '@/lib/newsletters';
import { SITE_CONFIG } from '@/lib/siteConfig';

const NEWS_COUNT = 3;
const NEWSLETTER_COUNT = 4;

/**
 * Homepage news: the 3 latest news cards (from the announcements sheet) and the latest newsletter issues
 * on the left, school announcements on the right. Until there is news in the sheet, the click-to-load
 * Facebook box takes the cards' place below the newsletters, as before.
 */
export default async function LatestNews({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { news } = dict.home;
  const [newsItems, newsletters] = await Promise.all([getNews(), getLatestNewsletters(NEWSLETTER_COUNT)]);
  const cards = newsItems.slice(0, NEWS_COUNT).map((item) => toNewsCardData(item, lang, dict));
  const newslettersHref = localizePath(lang, NEWSLETTERS_PATH);

  const newsletterBlock =
    newsletters.length > 0 ? (
      <NewsletterGrid
        issues={newsletters}
        href={newslettersHref}
        className="grid-cols-2 sm:grid-cols-4"
        sizes="(min-width: 1280px) 190px, (min-width: 640px) 22vw, 45vw"
      />
    ) : (
      <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{news.empty}</p>
    );

  return (
    <section aria-labelledby="news-title" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <SectionHeading id="news-title" kicker={news.kicker} title={news.title} more={{ href: localizePath(lang, NEWS_PATH), label: news.more }} />

      {/* lg: news and newsletters on the left, notices on the right. Small screens keep source order. */}
      <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
        <div className="min-w-0 self-start">
          {cards.length > 0 ? (
            <>
              <ul className="grid gap-3 sm:grid-cols-3 sm:gap-4">
                {cards.map((item) => (
                  <li key={item.id} className="flex *:flex-1">
                    <NewsCard item={item} variant="home" labels={{ readMore: dict.news.readMore, newTab: dict.common.newTab }} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.95rem] text-fg-muted">
                {news.moreOnFacebook}{' '}
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-brand underline-offset-4 hover:underline"
                >
                  {news.facebookPage}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">{dict.common.newTab}</span>
                </a>
              </p>

              <div className="mt-8 mb-3 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-heading">{news.newslettersTitle}</h3>
                <Link
                  href={newslettersHref}
                  className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-brand underline-offset-4 hover:underline"
                >
                  {news.newslettersAll}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              {newsletterBlock}
            </>
          ) : (
            <div className="flex flex-col gap-8">
              {newsletterBlock}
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
          )}
        </div>

        <div className="min-w-0">
          <AnnouncementsBox lang={lang} dict={dict} />
        </div>
      </div>
    </section>
  );
}
