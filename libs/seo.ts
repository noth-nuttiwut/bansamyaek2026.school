import type { Metadata } from 'next';
import { getItaTitle } from '@/libs/constants';

export const SITE_TITLE = 'โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์';

const DEFAULT_OG_IMAGE = { url: '/logo.png', width: 1000, height: 1000, alt: SITE_TITLE };

interface PageMetadataInput {
  /** Page title without the site name (the root layout template appends it). */
  title: string;
  description: string;
  /** Path of the page, e.g. "/ita/O1". Used for the canonical URL and og:url. */
  path: string;
  /** Open Graph image path(s); defaults to the school logo. */
  images?: NonNullable<Metadata['openGraph']>['images'];
}

/**
 * Consistent per-page metadata: title, description, canonical URL and a complete Open Graph block.
 * (A page-level `openGraph` replaces the layout's one entirely, so siteName/locale/type are repeated here.)
 */
export function pageMetadata({ title, description, path, images }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${SITE_TITLE}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'th_TH',
      siteName: SITE_TITLE,
      title: fullTitle,
      description,
      url: path,
      images: images ?? [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}

/** Metadata for an ITA / OIT item page (O1–O43). */
export function itaMetadata(code: string): Metadata {
  const itemTitle = getItaTitle(code);
  return pageMetadata({
    title: `${code} ${itemTitle} | ITA`,
    description: `แบบตรวจการเปิดเผยข้อมูลสาธารณะ (OIT) หัวข้อ ${code} ${itemTitle} ของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์`,
    path: `/ita/${code}`,
    images: [{ url: `/ITABanner/B-${code}.jpg`, width: 2953, height: 945, alt: `${code} ${itemTitle}` }],
  });
}
