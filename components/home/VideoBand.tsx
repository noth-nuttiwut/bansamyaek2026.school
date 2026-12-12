import { ExternalLink, Youtube } from 'lucide-react';
import VideoPresentation from '@/components/home/VideoPresentation';
import type { Dictionary } from '@/dictionaries';
import type { Locale } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/siteConfig';

/**
 * The school's presentation video, with its title on YouTube. The owner kept the original video
 * (2026-12-11): the other candidate shows a former director.
 */
const VIDEO = {
  id: 'c7u-j6fPDws',
  youtubeTitle: 'คีตะมวยไทย【SOFT POWER】โรงเรียนบ้านสามแยก',
};

export default function VideoBand({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { video } = dict.home;

  return (
    <section aria-labelledby="video-title" className="relative isolate overflow-hidden bg-surface-inverse py-16 text-on-inverse md:py-22">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/3 -left-[15%] -z-10 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-a)/0.55),transparent_65%)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
        <div>
          <p className="mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold text-band-accent">
            <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
            {video.kicker}
          </p>
          <h2 id="video-title" className="text-[clamp(1.6rem,3.2vw,2.3rem)] font-bold leading-tight text-white">
            {video.title}
          </h2>
          {lang !== 'th' && (
            <p lang="th" className="mt-2 font-heading text-on-inverse-muted">
              {VIDEO.youtubeTitle}
            </p>
          )}
          <p className="mt-3 max-w-[44ch] text-on-inverse-muted">{video.text}</p>
          <a
            href={SITE_CONFIG.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/45 px-4.5 py-2.5 font-heading font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Youtube className="h-5 w-5" aria-hidden="true" />
            {video.channel}
            <ExternalLink className="h-4 w-4 opacity-70" aria-hidden="true" />
            <span className="sr-only">{dict.common.newTab}</span>
          </a>
        </div>
        <VideoPresentation id={VIDEO.id} title={VIDEO.youtubeTitle} announce={video.play} />
      </div>
    </section>
  );
}
