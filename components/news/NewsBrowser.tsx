'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { NEWS_CATEGORIES, type NewsCategory } from '@/lib/news';
import NewsCard, { type NewsCardData, type NewsCardLabels } from './NewsCard';

/** The newest news (shown large) plus three rows of three. */
const FIRST_PAGE = 10;
const PAGE = 9;

interface Labels extends NewsCardLabels {
  filterLabel: string;
  all: string;
  categories: Record<NewsCategory, string>;
  /** Contains "{shown}" and "{total}". */
  showing: string;
  more: string;
}

/**
 * /news list: category filter, the newest item as a large card, a grid of the rest and a
 * "more news" button. Server-rendered with the first page of all categories.
 */
export default function NewsBrowser({ items, labels }: { items: NewsCardData[]; labels: Labels }) {
  const [category, setCategory] = useState<NewsCategory | ''>('');
  const [limit, setLimit] = useState(FIRST_PAGE);
  const firstNew = useRef<HTMLLIElement>(null);
  const [focusIndex, setFocusIndex] = useState<number | null>(null);
  const ids = useId();

  const counts = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c, items.filter((item) => item.category === c).length])) as Record<
    NewsCategory,
    number
  >;
  const present = NEWS_CATEGORIES.filter((c) => counts[c] > 0);
  const matches = category ? items.filter((item) => item.category === category) : items;
  const shown = matches.slice(0, limit);

  // After "more news", move focus to the first newly shown card so keyboard users continue from there.
  useEffect(() => {
    if (focusIndex !== null) firstNew.current?.focus();
  }, [focusIndex]);

  const choose = (value: NewsCategory | '') => {
    setCategory(value);
    setLimit(FIRST_PAGE);
    setFocusIndex(null);
  };

  const chip = (value: NewsCategory | '', label: string, count: number) => (
    <button
      key={value || 'all'}
      type="button"
      aria-pressed={category === value}
      onClick={() => choose(value)}
      className="inline-flex min-h-11 flex-none items-center gap-1.5 rounded-full border border-border-strong bg-surface-raised px-4 font-heading font-semibold text-fg transition-colors hover:border-brand aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-fg"
    >
      {label}
      <span className="text-sm font-medium opacity-80">{count}</span>
    </button>
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        {present.length > 1 ? (
          <div role="group" aria-label={labels.filterLabel} className="-my-1 flex gap-2 overflow-x-auto py-1">
            {chip('', labels.all, items.length)}
            {present.map((c) => chip(c, labels.categories[c], counts[c]))}
          </div>
        ) : (
          <span />
        )}
        <p id={`${ids}-status`} aria-live="polite" className="text-[0.95rem] text-fg-muted">
          {labels.showing.replace('{shown}', String(shown.length)).replace('{total}', String(matches.length))}
        </p>
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {shown.map((item, index) => (
          <li
            key={item.id}
            ref={index === focusIndex ? firstNew : undefined}
            tabIndex={index === focusIndex ? -1 : undefined}
            className={`flex outline-none *:flex-1 ${index === 0 ? 'sm:col-span-full' : ''}`}
          >
            <NewsCard item={item} labels={labels} variant={index === 0 ? 'featured' : 'grid'} priority={index === 0} />
          </li>
        ))}
      </ul>

      {shown.length < matches.length && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-describedby={`${ids}-status`}
            onClick={() => {
              setFocusIndex(shown.length);
              setLimit(shown.length + PAGE);
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong bg-surface-raised px-6 py-2.5 font-heading font-semibold text-brand transition-colors hover:bg-brand-soft"
          >
            {labels.more}
          </button>
        </div>
      )}
    </div>
  );
}
