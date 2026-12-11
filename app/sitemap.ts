import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteConfig';
import { sectionItems, STAFF_DEPARTMENTS } from '@/lib/constants';
import { getAlbums, albumPath } from '@/lib/gallery';
import { getELearningData } from '@/lib/googleDrive';
import { languageAlternates, localizePath } from '@/lib/i18n';

// Regenerate with the same cadence as the Drive-backed pages.
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${SITE_URL}${path}`;

  // Pages translated into English get both URLs with hreflang alternates. English pages whose content
  // is still Thai-only are noindex (lib/seo.ts) and therefore not listed.
  const alternates = (path: string) => ({
    languages: Object.fromEntries(Object.entries(languageAlternates(path)).map(([k, v]) => [k, url(v)])),
  });
  const bothLanguages = (path: string, changeFrequency: 'weekly' | 'monthly', priority: number): MetadataRoute.Sitemap =>
    (['th', 'en'] as const).map((lang) => ({
      url: url(localizePath(lang, path)),
      changeFrequency,
      priority,
      alternates: alternates(path),
    }));

  const albums = await getAlbums();
  const translatedPages: MetadataRoute.Sitemap = [
    ...bothLanguages('/', 'weekly', 1),
    ...bothLanguages('/gallery', 'weekly', 0.6),
    ...albums.flatMap((album) => bothLanguages(albumPath(album.name), 'monthly', 0.5)),
  ];

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/about'), changeFrequency: 'yearly', priority: 0.7 },
    { url: url('/ita'), changeFrequency: 'monthly', priority: 0.9 },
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
