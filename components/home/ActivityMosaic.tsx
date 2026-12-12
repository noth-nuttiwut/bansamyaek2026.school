import Image from 'next/image';
import SectionHeading from '@/components/home/SectionHeading';
import type { Dictionary } from '@/dictionaries';
import { driveImageUrl, getDriveFileId, getFileKind } from '@/lib/driveFiles';
import { getAwardsUrls, getGalleryUrls } from '@/lib/googleDrive';
import { localizePath, type Locale } from '@/lib/i18n';
import type { ITAGroup } from '@/types/ita';

const MOSAIC_SIZE = 5;
const AWARDS_LIMIT = 8;

/**
 * Preferred homepage photos (Drive file ids from the gallery, one per album). If the school removes
 * one from Drive, the first photo of another album takes its place, so the mosaic never breaks.
 */
const FEATURED_PHOTO_IDS = [
  '1FfGHACgs3Y_9yF98-1aa-lfBoTA3ElQ-', // บรรยากาศการเรียนการสอน
  '1cY6fcc_0SQ18-M7QaEJaNAzD65-8Fh9U', // กิจกรรมลูกเสือ
  '1O4YL4jY1ikhaA3gJHhibfJtAmqlxo-d1', // สวดมนต์และนั่งสมาธิ
  '1oeRicEGO2IM_GtiOMPCrTSRIYOmTzaQ3', // อาหารกลางวัน
  '1WQ9h6zg1efr7z5qIzmGwzSigA3S8gF10', // อนามัย
];

interface Photo {
  url: string;
  album: string;
}

function pickPhotos(albums: ITAGroup[]): Photo[] {
  const all: (Photo & { id?: string })[] = albums.flatMap((album) =>
    album.files
      .filter((file) => getFileKind(file.file_name) === 'image')
      .map((file) => ({ url: file.url, album: album.folder_name, id: getDriveFileId(file.url) })),
  );
  const chosen = FEATURED_PHOTO_IDS.map((id) => all.find((photo) => photo.id === id)).filter((p) => p !== undefined);
  for (const album of albums) {
    if (chosen.length >= MOSAIC_SIZE) break;
    const first = all.find((photo) => photo.album === album.folder_name && !chosen.includes(photo));
    if (first && !chosen.some((photo) => photo.album === album.folder_name)) chosen.push(first);
  }
  return chosen.slice(0, MOSAIC_SIZE);
}

/** Activity photos (static mosaic, no autoplay) and teacher achievements, from the Drive gallery and awards folders. */
export default async function ActivityMosaic({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { activities, achievements } = dict.home;
  const [albums, awardFolders] = await Promise.all([getGalleryUrls(), getAwardsUrls()]);
  const photos = pickPhotos(albums ?? []);
  const awards = (awardFolders ?? [])
    .flatMap((folder) => folder.files)
    .filter((file) => getFileKind(file.file_name) === 'image')
    .slice(0, AWARDS_LIMIT);

  if (photos.length === 0 && awards.length === 0) return null;

  return (
    <section aria-labelledby="activities-title" className="bg-surface-sunken py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          id="activities-title"
          kicker={activities.kicker}
          title={activities.title}
          more={{ href: localizePath(lang, '/gallery'), label: activities.more }}
        />
        {photos.length > 0 && (
          <ul className="grid grid-cols-2 gap-2.5 lg:auto-rows-[200px] lg:grid-cols-4">
            {photos.map((photo, index) => {
              const big = index === 0;
              return (
                <li
                  key={photo.url}
                  className={`relative overflow-hidden rounded-xl bg-surface-raised ${
                    big ? 'col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3] lg:aspect-auto'
                  }`}
                >
                  <figure className="h-full">
                    <Image
                      src={driveImageUrl(photo.url, big ? 1400 : 700)}
                      alt={activities.photoAlt(photo.album)}
                      fill
                      sizes={big ? '(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw' : '(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw'}
                      className="object-cover"
                    />
                    <figcaption
                      lang="th"
                      className="absolute bottom-2 left-2 rounded-md bg-band-deep/80 px-2 py-0.5 font-heading text-xs font-semibold text-white"
                    >
                      {photo.album}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        )}

        {awards.length > 0 && (
          <>
            <div className="mt-16">
              <SectionHeading id="achievements-title" kicker={achievements.kicker} title={achievements.title} />
            </div>
            {/* Images only: the Drive files have no titles yet (owner decision 2026-12-11). */}
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4" aria-labelledby="achievements-title">
              {awards.map((file, index) => (
                <li key={file.url}>
                  <a
                    href={driveImageUrl(file.url, 1600)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-square overflow-hidden rounded-xl border border-border bg-surface-raised transition-colors hover:border-brand"
                  >
                    <Image
                      src={driveImageUrl(file.url, 600)}
                      alt={achievements.imageAlt(index + 1)}
                      fill
                      sizes="(min-width: 1280px) 300px, (min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                    <span className="sr-only">{dict.common.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
