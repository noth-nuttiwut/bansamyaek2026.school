'use client';

import { useId, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import AnnouncementRow, { type AnnouncementRowData } from './AnnouncementRow';

export interface AnnouncementListItem extends AnnouncementRowData {
  id: string;
  /** Year heading, e.g. "พ.ศ. 2569" / "2026". Items arrive newest first. */
  yearLabel: string;
}

interface Labels {
  searchLabel: string;
  yearLabel: string;
  allYears: string;
  categoryLabel: string;
  allCategories: string;
  countOne: string;
  /** Contains "{n}". */
  countMany: string;
  noResults: string;
}

const THAI_DIGITS = /[๐-๙]/g;
/** Search ignores case, spaces and Thai vs Arabic digits. */
const normalize = (text: string) =>
  text
    .replace(THAI_DIGITS, (d) => String(d.charCodeAt(0) - 0x0e50))
    .toLowerCase()
    .replace(/\s+/g, '');

const unique = (values: string[]) => [...new Set(values)];

/**
 * All announcements grouped by year, with search and year / category filters. Rendered on the server
 * with everything shown, so the list works without JavaScript; the featured item (shown above the list)
 * is left out until the visitor filters.
 */
export default function AnnouncementList({ items, featuredId, labels }: { items: AnnouncementListItem[]; featuredId?: string; labels: Labels }) {
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('');
  const ids = useId();

  const years = useMemo(() => unique(items.map((item) => item.yearLabel)), [items]);
  const categories = useMemo(
    () => unique(items.map((item) => item.category).filter(Boolean)).sort((a, b) => a.localeCompare(b, 'th')),
    [items],
  );

  const q = normalize(query);
  const filtering = Boolean(q || year || category);
  const matches = items.filter(
    (item) =>
      (!year || item.yearLabel === year) &&
      (!category || item.category === category) &&
      (!q || normalize(item.title).includes(q)),
  );
  // Year counts include the featured item, which is listed only while filtering.
  const groups = years
    .map((label) => {
      const inYear = matches.filter((item) => item.yearLabel === label);
      return { label, total: inYear.length, items: filtering ? inYear : inYear.filter((item) => item.id !== featuredId) };
    })
    .filter((group) => group.items.length > 0);
  const count = (n: number) => (n === 1 ? labels.countOne : labels.countMany.replace('{n}', String(n)));

  const field = 'min-h-12 rounded-lg border border-border-strong bg-surface-raised text-fg';

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-end gap-3">
        <div className="relative min-w-0 flex-[1_1_18rem]">
          <label htmlFor={`${ids}-q`} className="sr-only">
            {labels.searchLabel}
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
          <input
            id={`${ids}-q`}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchLabel}
            className={`${field} w-full py-2 pl-10 pr-3 placeholder:text-fg-muted focus:border-brand`}
          />
        </div>
        {years.length > 1 && (
          <div>
            <label htmlFor={`${ids}-y`} className="sr-only">
              {labels.yearLabel}
            </label>
            <select id={`${ids}-y`} value={year} onChange={(e) => setYear(e.target.value)} className={`${field} px-3 font-heading font-semibold`}>
              <option value="">{labels.allYears}</option>
              {years.map((label) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        )}
        {categories.length > 1 && (
          <div>
            <label htmlFor={`${ids}-c`} className="sr-only">
              {labels.categoryLabel}
            </label>
            <select
              id={`${ids}-c`}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={`${field} px-3 font-heading font-semibold`}
            >
              <option value="">{labels.allCategories}</option>
              {categories.map((label) => (
                <option key={label} value={label} lang="th">
                  {label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <p aria-live="polite" className="mb-2 min-h-6 text-sm text-fg-muted">
        {filtering && (matches.length > 0 ? count(matches.length) : labels.noResults)}
      </p>

      {groups.map((group, index) => (
        <section key={group.label} aria-labelledby={`${ids}-year-${index}`} className="mt-6 first:mt-2">
          <h2 id={`${ids}-year-${index}`} className="mb-3 flex items-baseline gap-2.5 text-xl font-bold text-heading">
            {group.label}
            <span className="text-sm font-medium text-fg-muted">{count(group.total)}</span>
          </h2>
          <ul className="flex flex-col gap-2.5">
            {group.items.map((item) => (
              <li key={item.id}>
                <AnnouncementRow item={item} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
