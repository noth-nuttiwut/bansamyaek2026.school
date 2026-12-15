import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/siteConfig';
import { sectionItems } from '@/lib/constants';
import { getAlbums, albumPath } from '@/lib/gallery';
import { departmentPath, getStaff } from '@/lib/staff';
import { FLOWCHART, getSubjects, subjectPath } from '@/lib/elearning';
import { languageAlternates, localizePath } from '@/lib/i18n';
import { ANNOUNCEMENTS_PATH, announcementPath, getAnnouncements } from '@/lib/announcements';
import { NEWS_PATH } from '@/lib/news';

// Regenerate with the same cadence as the Drive-backed pages.
export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${SITE_URL}${path}`;

  // Pages translated into English get both URLs with hreflang alternates. English pages whose content
  // is still Thai-only are noindex (lib/seo.ts) and therefore not listed.
  const alternates = (path: string) => ({
    languages: Object.fromEntries(Object.entries(languageAlternates(path)).map(([k, v]) => [k, url(v)])),
  });
  const bothLanguages = (path: string, changeFrequency: 'weekly' | 'monthly' | 'yearly', priority: number): MetadataRoute.Sitemap =>
    (['th', 'en'] as const).map((lang) => ({
      url: url(localizePath(lang, path)),
      changeFrequency,
      priority,
      alternates: alternates(path),
    }));

  const [albums, { departments }, subjects, announcements] = await Promise.all([getAlbums(), getStaff(), getSubjects(), getAnnouncements()]);
  const translatedPages: MetadataRoute.Sitemap = [
    ...bothLanguages('/', 'weekly', 1),
    ...bothLanguages('/gallery', 'weekly', 0.6),
    ...albums.flatMap((album) => bothLanguages(albumPath(album.name), 'monthly', 0.5)),
    ...bothLanguages('/staff-gallery', 'yearly', 0.5),
    ...bothLanguages('/staff', 'yearly', 0.5),
    ...departments.flatMap((dept) => bothLanguages(departmentPath(dept.slug), 'yearly', 0.4)),
    ...bothLanguages('/e-learning', 'monthly', 0.6),
    ...subjects.flatMap((subject) => bothLanguages(subjectPath(subject.name), 'monthly', 0.5)),
    ...bothLanguages(FLOWCHART.path, 'yearly', 0.4),
  ];

  const staticPages: MetadataRoute.Sitemap = [
    { url: url('/about'), changeFrequency: 'yearly', priority: 0.7 },
    { url: url('/ita'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url(NEWS_PATH), changeFrequency: 'weekly', priority: 0.8 },
    { url: url(ANNOUNCEMENTS_PATH), changeFrequency: 'weekly', priority: 0.8 },
    ...announcements.map((doc) => ({ url: url(announcementPath(doc.id)), lastModified: doc.date, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];

  const itaPages: MetadataRoute.Sitemap = Object.values(sectionItems)
    .flat()
    .map((item) => ({ url: url(item.goto), changeFrequency: 'monthly', priority: 0.8 }));

  return [...translatedPages, ...staticPages, ...itaPages];
}
