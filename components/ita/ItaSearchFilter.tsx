"use client";
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ItaCard from '@/components/ita/ItaCard';
import { SectionIcon, sectionStyle } from '@/components/ita/itaSections';
import { HAND_BUILT_ITA_ITEMS, ITA_SECTIONS, sectionItems } from '@/lib/constants';
import type { ITAGroup } from '@/types/ita';

interface SectionView {
  number: number;
  title: string;
  range: string;
  items: { code: string; title: string; fileCount: number | null }[];
}

/** /ita index: search, a jump bar for the 12 sections, and the item cards grouped by section. */
export default function ItaSearchFilter({ data }: { data: ITAGroup[] }) {
  const [query, setQuery] = useState('');

  // Every section with the items that exist in the Drive data (or have a hand-built page).
  const sections = useMemo<SectionView[]>(() => {
    const byCode = new Map(data.map((group) => [group.folder_name, group]));
    return Object.keys(sectionItems).map((key) => ({
      number: Number(key.replace('section', '')),
      title: ITA_SECTIONS[key]?.title ?? '',
      range: ITA_SECTIONS[key]?.range ?? '',
      items: sectionItems[key]
        .filter((item) => byCode.has(item.code))
        .map((item) => ({
          code: item.code,
          title: item.title,
          fileCount: HAND_BUILT_ITA_ITEMS.includes(item.code) ? null : byCode.get(item.code)!.files.length,
        })),
    }));
  }, [data]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections.filter((s) => s.items.length > 0);
    return sections
      .map((s) => ({
        ...s,
        items: s.title.toLowerCase().includes(q)
          ? s.items
          : s.items.filter((item) => item.code.toLowerCase().startsWith(q) || item.title.toLowerCase().includes(q)),
      }))
      .filter((s) => s.items.length > 0);
  }, [sections, query]);

  const resultCount = visible.reduce((n, s) => n + s.items.length, 0);

  return (
    <div>
      <div className="relative max-w-xl">
        <label htmlFor="ita-search" className="sr-only">ค้นหาหัวข้อ ITA ด้วยรหัส O หรือชื่อหัวข้อ</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
        <input
          id="ita-search"
          type="search"
          value={query}
          placeholder="ค้นหารหัส O หรือชื่อหัวข้อ เช่น O19, จัดซื้อ"
          className="min-h-12 w-full rounded-xl border border-border-strong bg-surface-raised py-3 pl-12 pr-4 text-fg placeholder:text-fg-muted focus:border-brand"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p className="sr-only" aria-live="polite">{query ? `พบ ${resultCount} หัวข้อ` : ''}</p>

      {visible.length > 1 && (
        <nav aria-label="ไปยังหมวด" className="sticky top-20 z-30 -mx-5 mt-6 border-b border-border bg-surface/95 px-5 py-3 backdrop-blur-md md:-mx-8 md:px-8">
          {/* relative: keeps the absolutely positioned sr-only labels inside the scroll box (no page overflow). */}
          <ul className="relative flex gap-2 overflow-x-auto pb-1">
            {visible.map((s) => (
              <li key={s.number} className="shrink-0" style={sectionStyle(s.number)}>
                <a
                  href={`#sec-${s.number}`}
                  className="flex min-h-10 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface-raised py-1 pl-1 pr-3.5 text-sm text-fg transition-colors hover:border-sec hover:bg-sec-soft"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-sec font-heading text-xs font-bold text-sec-on" aria-hidden="true">
                    {s.number}
                  </span>
                  <span><span className="sr-only">หมวด {s.number} </span>{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {visible.length === 0 && (
        <p className="mt-12 rounded-xl border border-border bg-surface-raised p-8 text-center text-fg-muted">
          ไม่พบหัวข้อที่ตรงกับ “{query}”
        </p>
      )}

      {visible.map((s) => {
        const fileTotal = s.items.reduce((n, item) => n + (item.fileCount ?? 0), 0);
        return (
          <section
            key={s.number}
            id={`sec-${s.number}`}
            aria-labelledby={`sec-${s.number}-title`}
            className="scroll-mt-40 pt-10"
            style={sectionStyle(s.number)}
          >
            <div className="mb-5 flex items-center gap-4 border-b-2 border-sec pb-3.5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sec text-sec-on">
                <SectionIcon section={s.number} className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-sec-text">
                  หมวด {s.number} · {s.range.replace('-', '–')}
                </p>
                <h2 id={`sec-${s.number}-title`} className="text-xl font-bold leading-snug text-heading md:text-2xl">
                  {s.title}
                </h2>
              </div>
              <p className="ml-auto hidden shrink-0 text-right text-sm text-fg-muted sm:block">
                <span className="block font-heading font-semibold text-sec-text">{s.items.length} หัวข้อ</span>
                {fileTotal} ไฟล์
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {s.items.map((item) => (
                <li key={item.code}>
                  <ItaCard code={item.code} title={item.title} fileCount={item.fileCount} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
