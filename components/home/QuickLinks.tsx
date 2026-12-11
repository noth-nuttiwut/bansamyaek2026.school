import Link from 'next/link';
import { BookOpen, MapPin, Newspaper, ShieldCheck, type LucideIcon } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';

type QuickKey = 'ita' | 'news' | 'eLearning' | 'contact';

const LINKS: { key: QuickKey; path: string; Icon: LucideIcon; accent: boolean }[] = [
  { key: 'ita', path: '/ita', Icon: ShieldCheck, accent: false },
  { key: 'news', path: '/ita/O7', Icon: Newspaper, accent: true },
  { key: 'eLearning', path: '/e-learning', Icon: BookOpen, accent: false },
  { key: 'contact', path: '/#contact', Icon: MapPin, accent: true },
];

/** Four most-used destinations, overlapping the hero so they are in the first screen on phones. */
export default function QuickLinks({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { quick } = dict.home;
  return (
    <nav aria-label={quick.label} className="relative z-10 mx-auto -mt-16 max-w-7xl px-5 md:px-8">
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {LINKS.map(({ key, path, Icon, accent }) => (
          <li key={key}>
            <Link
              href={localizePath(lang, path)}
              className="flex h-full flex-col gap-1.5 rounded-2xl border border-border bg-surface-raised p-4 shadow-raised transition-colors hover:border-brand md:p-5"
            >
              <span
                className={`mb-1 flex h-11 w-11 items-center justify-center rounded-xl ${
                  accent ? 'bg-accent-soft text-accent-text' : 'bg-brand-soft text-brand'
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading font-bold leading-snug text-heading">{quick[key].title}</span>
              <span className="text-sm leading-snug text-fg-muted">{quick[key].text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
