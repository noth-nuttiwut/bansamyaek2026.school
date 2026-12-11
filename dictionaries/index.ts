import type { Locale } from '@/lib/i18n';
import th, { type Dictionary } from './th';
import en from './en';

// Both dictionaries are small and server-only, so they are imported statically. Route files pass the
// locale explicitly (app/(th) → 'th', app/(en)/en → 'en'), so no request data is needed.
const dictionaries: Record<Locale, Dictionary> = { th, en };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

export type { Dictionary };
