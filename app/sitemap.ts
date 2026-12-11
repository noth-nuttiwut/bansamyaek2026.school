import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteConfig';
import { sectionItems, STAFF_DEPARTMENTS } from '@/lib/constants';
import { getELearningData } from '@/lib/googleDrive';
import { languageAlternates } from '@/lib/i18n';

// Regenerate with the same cadence as the Drive-backed pages.
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${SITE_URL}${path}`;

  // Pages translated into English get both URLs with hreflang alternates. English pages whose content
  // is still Thai-only are noindex (lib/seo.ts) and therefore not listed.
  const alternates = (path: string) => ({
    languages: Object.fromEntries(Object.entries(languageAlternates(path)).map(([k, v]) => [k, url(v)])),
  });
  const translatedPages: MetadataRoute.Sitemap = ['th', 'en'].map((lang) => ({
    url: url(lang === 'th' ? '/' : '/en'),
    changeFrequency: 'weekly',
    priority: 1,
    alternates: alternates('/'),
  }));

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/about'), changeFrequency: 'yearly', priority: 0.7 },
    { url: url('/ita'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/gallery'), changeFrequency: 'weekly', priority: 0.6 },
    { url: url('/staff-gallery'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/staff'), changeFrequency: 'yearly', priority: 0.5 },
    { url: url('/e-learning'), changeFrequency: 'monthly', priority: 0.6 },
    { url: url('/e-learning/flowchart'), changeFrequency: 'yearly', priority: 0.4 },
  ];

  const itaPages: MetadataRoute.Sitemap = Object.values(sectionItems)
    .flat()
    .map((item) => ({ url: url(item.goto), changeFrequency: 'monthly', priority: 0.8 }));

  const staffPages: MetadataRoute.Sitemap = Object.keys(STAFF_DEPARTMENTS).map((slug) => ({
    url: url(`/staff/${slug}`),
    changeFrequency: 'yearly',
    priority: 0.4,
  }));

  const subjects = await getELearningData();
  const subjectPages: MetadataRoute.Sitemap = subjects.map((s) => ({
    url: url(`/e-learning/${encodeURIComponent(s.subject)}`),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...translatedPages, ...staticPages, ...itaPages, ...staffPages, ...subjectPages];
}
