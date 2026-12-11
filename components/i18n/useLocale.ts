'use client';

import { usePathname } from 'next/navigation';
import { localizePath, splitLocale, type Locale } from '@/lib/i18n';

/**
 * Locale of the current page in Client Components, read from the browser URL
 * (`/en/...` is English, everything else Thai). Server Components receive `lang` from their route.
 */
export function useLocale(): { lang: Locale; path: string; href: (path: string) => string } {
  const { lang, path } = splitLocale(usePathname() ?? '/');
  return { lang, path, href: (target: string) => localizePath(lang, target) };
}
