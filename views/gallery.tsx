import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Images } from 'lucide-react';
import GalleryHero from '@/components/gallery/GalleryHero';
import { getDictionary } from '@/dictionaries';
import { albumPath, getAlbums, photoSrc } from '@/lib/gallery';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const metadata = (lang: Locale) => {
  const { gallery } = getDictionary(lang);
  return pageMetadata(lang, {
    title: { th: 'ภาพกิจกรรม', en: 'Activity gallery' },
    description: gallery.description,
    path: '/gallery',
    translated: true,
  });
};

/** /gallery: one card per album (cover photo, name, photo count), each linking to its album page. */
export default async function GalleryPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const { gallery } = dict;
  const albums = await getAlbums();
  const photoTotal = albums.reduce((sum, album) => sum + album.photos.length, 0);

  return (
    <div className="bg-surface pb-20">
      <GalleryHero
        crumbs={[{ label: dict.nav.home, href: localizePath(lang, '/') }, { label: dict.nav.gallery }]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.nav.gallery}
        title={gallery.title}
      >
        <p className="mt-3 max-w-[56ch] text-lg text-navy-100">{gallery.intro}</p>
        {albums.length > 0 && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-heading text-sm font-semibold text-white ring-1 ring-white/15">
            <Images className="h-4 w-4" aria-hidden="true" />
            {gallery.stats(albums.length, photoTotal)}
          </p>
        )}
      </GalleryHero>

      <section aria-labelledby="albums-title" className="mx-auto max-w-7xl px-5 pt-12 md:px-8 md:pt-16">
        <h2 id="albums-title" className="mb-6 text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold text-heading">
          {gallery.albumsTitle}
        </h2>

        {albums.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{gallery.empty}</p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album, i) => (
              <li key={album.name}>
                <Link
                  href={localizePath(lang, albumPath(album.name))}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card transition-colors hover:border-brand"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-surface-sunken">
                    <Image
                      src={photoSrc(album.photos[0], 'thumb')}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      quality={75}
                      loading={i < 3 ? 'eager' : 'lazy'}
                      fetchPriority={i === 0 ? 'high' : 'auto'}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </span>
                  <span className="flex flex-1 items-center justify-between gap-3 p-5">
                    <span>
                      <span lang="th" className="block font-heading text-lg font-bold leading-snug text-heading group-hover:text-brand">
                        {album.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-fg-muted">{gallery.photoCount(album.photos.length)}</span>
                    </span>
                    <ArrowRight
                      className="h-5 w-5 shrink-0 text-brand transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
