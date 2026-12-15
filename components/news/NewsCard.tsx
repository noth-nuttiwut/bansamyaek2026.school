import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import type { NewsCategory } from '@/lib/news';
import Logo from '@/public/logo.png';

/** Serializable card data (also passed to the client-side news browser). */
export interface NewsCardData {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  category: NewsCategory;
  categoryLabel: string;
  summary: string;
  url?: string;
  /** Cover image URL (Google's image CDN), if the news has one. */
  coverSrc?: string;
}

export interface NewsCardLabels {
  /** "อ่านต่อบน Facebook" */
  readMore: string;
  newTab: string;
}

/**
 * - grid: card in the /news grid;
 * - featured: newest news on /news, side by side from lg;
 * - home: homepage card, a compact row (thumbnail + title) on phones.
 */
export type NewsCardVariant = 'grid' | 'featured' | 'home';

const CATEGORY_STYLE: Record<NewsCategory, { badge: string; panel: string }> = {
  activity: { badge: 'bg-accent-soft text-accent-text', panel: 'from-accent-soft to-surface-sunken text-accent-text' },
  notice: { badge: 'bg-gold-soft text-gold-text', panel: 'from-gold-soft to-surface-sunken text-gold-text' },
  award: { badge: 'bg-brand-soft text-brand-soft-fg', panel: 'from-brand-soft to-surface-sunken text-brand-soft-fg' },
};

const VARIANT = {
  grid: {
    card: 'flex-col rounded-2xl',
    cover: 'aspect-video',
    body: 'gap-2 px-5 pt-4 pb-5',
    title: 'text-lg line-clamp-2',
    summary: 'line-clamp-2',
    more: 'inline-flex',
    logo: 'h-16 w-16',
    panelLabel: '',
    sizes: '(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw',
  },
  featured: {
    card: 'flex-col rounded-2xl lg:grid lg:grid-cols-[1.35fr_1fr]',
    cover: 'aspect-video lg:aspect-auto lg:min-h-[340px]',
    body: 'gap-2 px-5 pt-4 pb-5 lg:justify-center lg:gap-3 lg:px-9 lg:py-8',
    title: 'text-lg line-clamp-2 lg:text-[1.65rem] lg:line-clamp-3',
    summary: 'line-clamp-2 lg:text-[1.0625rem] lg:line-clamp-4',
    more: 'inline-flex lg:mt-2',
    logo: 'h-16 w-16 lg:h-24 lg:w-24',
    panelLabel: '',
    sizes: '(min-width: 1280px) 700px, (min-width: 1024px) 56vw, (min-width: 640px) 94vw, 100vw',
  },
  home: {
    card: 'grid grid-cols-[7rem_1fr] rounded-xl sm:flex sm:flex-col sm:rounded-2xl',
    cover: 'h-full min-h-24 sm:h-auto sm:aspect-video',
    body: 'gap-1.5 px-3.5 py-3 sm:gap-2 sm:px-4 sm:pt-3.5 sm:pb-4',
    title: 'text-base line-clamp-2 sm:text-[1.03rem] sm:line-clamp-3',
    summary: 'hidden',
    more: 'hidden sm:inline-flex',
    logo: 'h-10 w-10 sm:h-14 sm:w-14',
    panelLabel: 'hidden sm:block',
    sizes: '(min-width: 1280px) 260px, (min-width: 1024px) 19vw, (min-width: 640px) 30vw, 112px',
  },
} satisfies Record<NewsCardVariant, Record<string, string>>;

/**
 * One news item. The title links to the Facebook post; the link's area covers the whole card
 * (stretched with ::after), so there is a single link per card for keyboard and screen-reader users.
 */
export default function NewsCard({
  item,
  labels,
  variant = 'grid',
  priority = false,
}: {
  item: NewsCardData;
  labels: NewsCardLabels;
  variant?: NewsCardVariant;
  priority?: boolean;
}) {
  const v = VARIANT[variant];
  const style = CATEGORY_STYLE[item.category];
  const TitleTag = variant === 'featured' ? 'h2' : 'h3';

  return (
    <article
      className={`group relative flex overflow-hidden border border-border bg-surface-raised shadow-card transition-colors has-[a:hover]:border-brand has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-focus ${v.card}`}
    >
      <div className={`relative overflow-hidden bg-surface-sunken ${v.cover}`}>
        {item.coverSrc ? (
          // Anchored to the top: portrait posters keep their heading instead of showing only the middle.
          <Image src={item.coverSrc} alt="" fill sizes={v.sizes} priority={priority} className="object-cover object-top" />
        ) : (
          <div aria-hidden="true" className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-linear-to-br ${style.panel}`}>
            <Image src={Logo} alt="" className={`opacity-90 ${v.logo}`} sizes="96px" />
            <span className={`font-heading text-sm font-bold ${v.panelLabel}`}>{item.categoryLabel}</span>
          </div>
        )}
      </div>

      <div className={`flex min-w-0 flex-1 flex-col ${v.body}`}>
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-fg-muted">
          <span className={`rounded-md px-2 py-0.5 font-heading text-xs font-bold ${style.badge}`}>{item.categoryLabel}</span>
          <time dateTime={item.date}>{item.dateLabel}</time>
        </p>
        <TitleTag lang="th" className={`font-heading font-bold leading-snug text-heading ${v.title}`}>
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-none group-has-[a:hover]:text-brand after:absolute after:inset-0 after:content-['']"
            >
              {item.title}
              <span className="sr-only">
                {' '}
                · {labels.readMore} {labels.newTab}
              </span>
            </a>
          ) : (
            item.title
          )}
        </TitleTag>
        {item.summary && <p lang="th" className={`text-[0.97rem] leading-relaxed text-fg-muted ${v.summary}`}>{item.summary}</p>}
        {item.url && (
          <span
            aria-hidden="true"
            className={`mt-auto items-center gap-1.5 pt-1.5 font-heading text-[0.92rem] font-semibold text-brand ${v.more}`}
          >
            {labels.readMore}
            <ExternalLink className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </article>
  );
}
