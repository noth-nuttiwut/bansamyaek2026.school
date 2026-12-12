'use client';

import Link from 'next/link';
import { localizePath, type Locale } from '@/lib/i18n';
import { useLocale } from './useLocale';

const LABELS: Record<Locale, { short: string; name: string }> = {
  th: { short: 'ไทย', name: 'ภาษาไทย' },
  en: { short: 'EN', name: 'English' },
};

/** ไทย | EN switch that keeps the current page (`/ita/O7` ↔ `/en/ita/O7`). */
export default function LanguageSwitch({ label, className = '' }: { label: string; className?: string }) {
  const { lang: current, path } = useLocale();

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex overflow-hidden rounded-full border border-white/30">
        {(Object.keys(LABELS) as Locale[]).map((lang) => {
          const active = lang === current;
          return (
            <li key={lang}>
              <Link
                href={localizePath(lang, path)}
                hrefLang={lang}
                lang={lang}
                aria-current={active ? 'true' : undefined}
                // Switching language changes every string; scroll to the top like a normal navigation.
                // The list clips its corners, so the focus outline is drawn inside the link.
                className={`flex min-h-8 min-w-11 items-center justify-center px-3 font-heading text-sm font-semibold transition-colors focus-visible:outline-offset-[-3px] ${
                  active ? 'bg-white text-band-deep' : 'text-on-inverse hover:bg-white/15'
                }`}
              >
                <span aria-hidden="true">{LABELS[lang].short}</span>
                <span className="sr-only">{LABELS[lang].name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
