/**
 * Locale helpers shared by Server and Client Components.
 *
 * URL scheme (see next.config.ts):
 * - Thai is the default and has no prefix: `/`, `/ita/O7` (internally rewritten to `/th/...`).
 * - English lives under `/en`: `/en`, `/en/ita/O7`.
 * - `/th/...` permanently redirects to the unprefixed URL, so each Thai page has one URL.
 */
export const LOCALES = ['th', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'th';

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

/** Public URL of `path` (an unprefixed site path such as `/ita/O7` or `/#contact`) in `lang`. */
export function localizePath(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  if (path === '/') return `/${lang}`;
  if (path.startsWith('/#')) return `/${lang}${path.slice(1)}`;
  return `/${lang}${path}`;
}

/** hreflang map for a page that exists in both languages (x-default is Thai). */
export function languageAlternates(path: string): Record<Locale | 'x-default', string> {
  return { th: localizePath('th', path), en: localizePath('en', path), 'x-default': localizePath('th', path) };
}

/** Splits a browser pathname into its locale and the unprefixed path. */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  for (const lang of LOCALES) {
    if (lang === DEFAULT_LOCALE) continue;
    if (pathname === `/${lang}`) return { lang, path: '/' };
    if (pathname.startsWith(`/${lang}/`)) return { lang, path: pathname.slice(lang.length + 1) };
  }
  return { lang: DEFAULT_LOCALE, path: pathname };
}

/** BCP 47 tags for formatting and Open Graph. Thai dates use the Buddhist calendar (th-TH default). */
export const INTL_LOCALE: Record<Locale, string> = { th: 'th-TH', en: 'en-GB' };
export const OG_LOCALE: Record<Locale, string> = { th: 'th_TH', en: 'en_GB' };
/** og:locale:alternate for a translated page: the other locale(s). */
export const DEFAULT_OG_LOCALE_ALT: Record<Locale, string[]> = { th: ['en_GB'], en: ['th_TH'] };

/** Long date in the visitor's language, e.g. "9 ธันวาคม 2569" / "9 December 2026". */
export function formatDate(lang: Locale, isoDate: string): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[lang], { dateStyle: 'long', timeZone: 'Asia/Bangkok' }).format(
    new Date(isoDate),
  );
}
