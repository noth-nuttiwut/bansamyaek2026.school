import Image from 'next/image';
import type { Dictionary } from '@/dictionaries';
import { driveImageUrl } from '@/lib/driveFiles';
import { getAllStaffImages } from '@/lib/googleDrive';
import { cleanFileName } from '@/lib/utils';

/**
 * Director photo and name from the Drive staff folder "ผู้บริหาร", with the school philosophy.
 * The owner chose the philosophy instead of a personal message (2026-12-11).
 */
export default async function DirectorMessage({ dict }: { dict: Dictionary }) {
  const { director, philosophy } = dict.home;
  const folder = (await getAllStaffImages()).find((item) => item.folder_name.includes('ผู้บริหาร'));
  const photo = folder?.files[0];
  // File names are the director's name; collapse the double space some uploads contain.
  const name = photo ? cleanFileName(photo.file_name).replace(/\s+/g, ' ').trim() : null;

  return (
    <section aria-labelledby="director-title" className="bg-surface-sunken py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:px-8 lg:grid-cols-[320px_1fr] lg:gap-16">
        {photo && name && (
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-2xl bg-surface-raised shadow-raised">
            <Image
              src={driveImageUrl(photo.url, 800)}
              alt={director.photoAlt(name)}
              fill
              sizes="320px"
              className="object-cover object-top"
            />
          </div>
        )}
        <div>
          <p className="mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold text-accent-text">
            <span className="h-0.5 w-6 rounded-full bg-accent" aria-hidden="true" />
            {director.kicker}
          </p>
          <h2 id="director-title" className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight text-heading">
            {name ? <span lang="th">{name}</span> : director.role}
          </h2>
          {name && <p className="mt-1 font-heading text-lg font-semibold text-accent-text">{director.role}</p>}

          <figure className="mt-8 border-l-4 border-accent pl-5">
            <figcaption className="mb-2 font-heading text-sm font-semibold text-fg-muted">{director.philosophyLabel}</figcaption>
            <blockquote>
              <p lang="th" className="font-heading text-[clamp(1.4rem,2.6vw,1.9rem)] font-bold leading-snug text-heading">
                “{philosophy.pali}”
              </p>
              <p className="mt-2 text-lg text-fg-muted">{philosophy.meaning}</p>
            </blockquote>
          </figure>
        </div>
      </div>
    </section>
  );
}
