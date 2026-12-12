import Link from 'next/link';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import LanguageSwitch from '@/components/i18n/LanguageSwitch';
import type { Dictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/siteConfig';

/**
 * Thin bar above the header: phone and email (from 768px), ITA link and the language switch.
 * A labelled region, so its links are inside a landmark like the rest of the page.
 */
export default function TopBar({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section aria-label={dict.header.topBar} className="bg-surface-inverse text-sm text-on-inverse-muted">
      <div className="mx-auto flex min-h-11 max-w-7xl items-center justify-between gap-3 px-5 md:px-8">
        <ul className="flex items-center gap-5">
          <li className="hidden md:block">
            <a href={SITE_CONFIG.contact.phoneHref} className="inline-flex items-center gap-1.5 text-on-inverse hover:underline">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
          </li>
          <li className="hidden md:block">
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="inline-flex items-center gap-1.5 text-on-inverse hover:underline">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {SITE_CONFIG.contact.email}
            </a>
          </li>
          <li>
            <Link href={localizePath(lang, '/ita')} className="inline-flex items-center gap-1.5 text-on-inverse hover:underline">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {dict.header.itaShort}
            </Link>
          </li>
        </ul>
        <LanguageSwitch label={dict.header.languageLabel} />
      </div>
    </section>
  );
}
