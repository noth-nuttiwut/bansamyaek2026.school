import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { LayoutGrid } from 'lucide-react';
import AlbumPhotos from '@/components/gallery/AlbumPhotos';
import GalleryHero from '@/components/gallery/GalleryHero';
import { getDictionary } from '@/dictionaries';
import { albumPath, findAlbum, getAlbums, photoSrc } from '@/lib/gallery';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

type Params = Promise<{ album: string }>;

// One static page per album; albums added in Drive later are rendered on first request (ISR).
export async function staticParams() {
  return (await getAlbums()).map((album) => ({ album: album.name }));
}

export async function metadata(lang: Locale, params: Params): Promise<Metadata> {
  const album = findAlbum(await getAlbums(), (await params).album);
  if (!album) return {};
  const { gallery } = getDictionary(lang);
  return pageMetadata(lang, {
    title: { th: `${album.name} | ภาพกิจกรรม`, en: `${album.name} | Activity gallery` },
    description: gallery.albumDescription(album.name, album.photos.length),
    path: albumPath(album.name),
    translated: true,
    images: [{ url: photoSrc(album.photos[0], 'large').replace(/=w\d+$/, '=w1200'), alt: album.name }],
  });
}

const chip = 'inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 font-heading text-sm font-semibold transition-colors';

/** /gallery/<album>: the album's photos with a lightbox, and links to the other albums. */
export default async function GalleryAlbumPage({ lang, params }: { lang: Locale; params: Params }) {
  const albums = await getAlbums();
  const album = findAlbum(albums, (await params).album);
  if (!album) notFound();

  const dict = getDictionary(lang);
  const { gallery } = dict;
  const total = album.photos.length;
  const photos = album.photos.map((id, i) => ({
    thumb: photoSrc(id, 'thumb'),
    large: photoSrc(id, 'large'),
    alt: gallery.photoAlt(album.name, i + 1, total),
  }));

  return (
    <div className="bg-surface pb-20">
      <GalleryHero
        crumbs={[
          { label: dict.nav.home, href: localizePath(lang, '/') },
          { label: dict.nav.gallery, href: localizePath(lang, '/gallery') },
          { label: album.name },
        ]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.nav.gallery}
        title={album.name}
        titleLang="th"
      >
        <p className="mt-3 font-heading text-lg font-semibold text-navy-100">{gallery.photoCount(total)}</p>
      </GalleryHero>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label={gallery.albumNav} className="-mx-5 overflow-x-auto px-5 py-6 md:mx-0 md:px-0">
          <ul className="flex gap-2 md:flex-wrap">
            <li>
              <Link
                href={localizePath(lang, '/gallery')}
                className={`${chip} border-border-strong bg-surface-raised text-brand hover:bg-brand-soft`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                {gallery.allAlbums}
              </Link>
            </li>
            {albums.map((item) => {
              const current = item.name === album.name;
              return (
                <li key={item.name}>
                  <Link
                    href={localizePath(lang, albumPath(item.name))}
                    aria-current={current ? 'page' : undefined}
                    className={`${chip} ${
                      current
                        ? 'border-transparent bg-primary text-primary-fg'
                        : 'border-border bg-surface-raised text-fg hover:border-brand hover:text-brand'
                    }`}
                  >
                    <span lang="th">{item.name}</span>
                    <span className={current ? 'text-primary-fg/80' : 'text-fg-muted'}>{item.photos.length}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <AlbumPhotos photos={photos} album={album.name} labels={gallery.lightbox} />
      </div>
    </div>
  );
}
