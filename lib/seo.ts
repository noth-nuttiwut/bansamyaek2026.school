import type { Metadata } from 'next';
import { getItaTitle } from '@/lib/constants';
import { getDictionary } from '@/dictionaries';
import { DEFAULT_OG_LOCALE_ALT, languageAlternates, localizePath, OG_LOCALE, type Locale } from '@/lib/i18n';

type Localized = string | Record<Locale, string>;

interface PageMetadataInput {
  /** Page title without the site name (the root layout template appends it). */
  title: Localized;
  description: Localized;
  /** Unprefixed path of the page, e.g. "/ita/O1". Used for canonical, hreflang and og:url. */
  path: string;
  /** Open Graph image path(s); defaults to the school logo. */
  images?: NonNullable<Metadata['openGraph']>['images'];
  /**
   * True when the English page is a real translation. Pages whose content is still Thai-only are
   * served in English chrome but marked noindex in English and get no hreflang pair, so search
   * engines index one (Thai) version of that content.
   */
  translated?: boolean;
}

const pick = (value: Localized, lang: Locale) => (typeof value === 'string' ? value : value[lang]);

/**
 * Consistent per-page metadata for the current locale: title, description, canonical URL,
 * hreflang (translated pages), robots (untranslated English pages) and a complete Open Graph block.
 * (A page-level `openGraph` replaces the layout's one entirely, so siteName/locale/type are repeated.)
 */
export function pageMetadata(lang: Locale, { title, description, path, images, translated = false }: PageMetadataInput): Metadata {
  const dict = getDictionary(lang);
  const pageTitle = pick(title, lang);
  const pageDescription = pick(description, lang);
  const url = localizePath(lang, path);
  const fullTitle = `${pageTitle} | ${dict.meta.siteName}`;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: url,
      ...(translated ? { languages: languageAlternates(path) } : {}),
    },
    ...(lang !== 'th' && !translated ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type: 'website',
      locale: OG_LOCALE[lang],
      ...(translated ? { alternateLocale: DEFAULT_OG_LOCALE_ALT[lang] } : {}),
      siteName: dict.meta.siteName,
      title: fullTitle,
      description: pageDescription,
      url,
      images: images ?? [{ url: '/logo.png', width: 1000, height: 1000, alt: dict.meta.logoAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: pageDescription,
    },
  };
}

/** Metadata for an ITA / OIT item page (O1–O43). Item titles are official Thai wording. */
export function itaMetadata(lang: Locale, code: string): Metadata {
  const itemTitle = getItaTitle(code);
  return pageMetadata(lang, {
    title: `${code} ${itemTitle} | ITA`,
    description: {
      th: `แบบตรวจการเปิดเผยข้อมูลสาธารณะ (OIT) หัวข้อ ${code} ${itemTitle} ของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์`,
      en: `Open Information Transparency (OIT) item ${code} of Bansamyaek School. Documents are in Thai.`,
    },
    path: `/ita/${code}`,
    images: [{ url: `/ITABanner/B-${code}.jpg`, width: 2953, height: 945, alt: `${code} ${itemTitle}` }],
  });
}
