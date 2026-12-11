import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';
// School photo from the Drive gallery ("บรรยากาศการเรียนการสอน", chosen with the owner's approval,
// PDPA consent confirmed). Served locally so it can be preloaded as the LCP image.
import heroPhoto from '@/public/hero/classroom.jpg';

export default function HomeHero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { hero } = dict.home;
  const { common } = dict;

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-navy-950 text-white lg:min-h-[620px] lg:items-center">
      <Image
        src={heroPhoto}
        alt={hero.photoAlt}
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        quality={75}
        className="-z-20 object-cover object-[62%_35%]"
      />
      {/* Navy gradient keeps text contrast independent of the photo: bottom-up on phones, left-to-right on desktop. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(6_19_72/0.2)_0%,rgb(6_19_72/0.85)_58%,rgb(6_19_72/0.97)_100%)] lg:bg-[linear-gradient(90deg,rgb(6_19_72/0.95)_0%,rgb(6_19_72/0.82)_42%,rgb(6_19_72/0.1)_78%)]"
      />
      <div className="mx-auto w-full max-w-7xl px-5 pt-40 pb-28 md:px-8 lg:pt-24 lg:pb-32">
        <div className="max-w-2xl">
          <p className="mb-4 flex flex-wrap items-center gap-x-2 font-heading text-sm font-semibold text-pink-200 md:text-base">
            <span className="h-0.5 w-7 rounded-full bg-pink-300" aria-hidden="true" />
            <span>{hero.affiliation}</span>
            <span className="hidden md:inline" aria-hidden="true">·</span>
            <span className="hidden md:inline">{hero.location}</span>
          </p>
          <h1 id="hero-title" className="text-[clamp(2.25rem,6vw,3.75rem)] font-bold leading-[1.15] text-white">
            {common.schoolName}
          </h1>
          <p lang={lang === 'th' ? 'en' : 'th'} className="mt-2 font-heading text-lg font-semibold tracking-wide text-navy-100">
            {common.schoolNameAlt}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-navy-50">
            {hero.motto.map(([before, word, after], i) => (
              <span key={word}>
                {i > 0 && hero.mottoSeparator}
                {before}
                <strong className="font-semibold text-pink-300">{word}</strong>
                {after}
              </span>
            ))}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localizePath(lang, '/about')}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-pink-600 px-6 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-pink-700"
            >
              {hero.ctaAbout}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={localizePath(lang, '/ita')}
              className="inline-flex min-h-12 items-center rounded-lg border border-white/60 px-6 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-white/15"
            >
              {hero.ctaIta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
