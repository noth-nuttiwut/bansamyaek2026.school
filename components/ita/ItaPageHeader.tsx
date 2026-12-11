import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { getItaSection } from '@/lib/constants';
import { SectionIcon, sectionStyle } from '@/components/ita/itaSections';
import { localizePath, type Locale } from '@/lib/i18n';

/**
 * Header shared by every ITA/OIT item page: breadcrumb back to /ita and the section, the section
 * icon in its accent color, the O-code and the page h1.
 */
export default function ItaPageHeader({ lang, code, title, meta }: { lang: Locale; code: string; title: string; meta?: ReactNode }) {
  const section = getItaSection(code);

  return (
    <header className="mb-8 border-b border-border pb-6" style={sectionStyle(section?.number ?? 1)}>
      <nav aria-label="เส้นทาง" className="mb-4 text-sm">
        <ol className="flex flex-wrap items-center gap-1 text-fg-muted">
          <li>
            <Link href={localizePath(lang, '/ita')} className="font-semibold text-brand underline-offset-4 hover:underline">ITA</Link>
          </li>
          {section && (
            <li className="flex items-center gap-1">
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <Link href={`${localizePath(lang, '/ita')}#sec-${section.number}`} className="text-brand underline-offset-4 hover:underline">
                หมวด {section.number} {section.title}
              </Link>
            </li>
          )}
          <li className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span aria-current="page">{code}</span>
          </li>
        </ol>
      </nav>

      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-sec text-sec-on">
          <SectionIcon section={section?.number ?? 1} className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="mb-1.5 inline-flex min-w-13 justify-center rounded-md border border-sec/35 bg-sec-soft px-2 font-heading text-sm font-bold text-sec-text">
            {code}
          </p>
          <h1 className="text-2xl font-bold leading-snug text-heading lg:text-3xl">{title}</h1>
          {meta && <p className="mt-1.5 text-sm text-fg-muted">{meta}</p>}
        </div>
      </div>
    </header>
  );
}
