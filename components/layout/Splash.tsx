import Image from 'next/image';
import Logo from '@/public/logo.png';
import type { Dictionary } from '@/dictionaries';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { currentSplashEvents, splashToday, type SplashEvent } from '@/lib/splash';

/**
 * Splash screens rendered hidden in every page; the inline script from lib/splash.ts shows one per
 * browser session and closes it (see `.splash` in app/globals.css). No client JavaScript bundle.
 */
export default function Splash({ dict }: { dict: Dictionary }) {
  // Past events are left out of the HTML; the script also checks the dates in the browser.
  const events = currentSplashEvents();
  const today = splashToday();
  const { splash, common, footer } = dict;

  return (
    <div className="splash" data-nosnippet>
      {events.length > 0 && (
        <style>
          {events.map((e) => `html[data-splash="${e.id}"] [data-splash-variant="${e.id}"]{display:flex}`).join('')}
        </style>
      )}

      <div
        data-splash-variant="default"
        role="dialog"
        aria-modal="true"
        aria-labelledby="splash-title"
        className="splash-variant fixed inset-0 z-[300] flex-col items-center justify-center overflow-hidden bg-pink-800 px-6 text-center text-white"
      >
        {/* Pink as the main colour (owner request, 2026-12-16): a brighter glow behind the logo, deeper corners. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(50%_42%_at_50%_38%,rgb(244_91_188/0.55),transparent_72%),radial-gradient(75%_65%_at_10%_105%,rgb(53_0_36/0.75),transparent_70%),radial-gradient(70%_60%_at_95%_-5%,rgb(53_0_36/0.6),transparent_70%)]"
        />
        <div aria-hidden="true" className="splash-ring absolute left-1/2 top-[38%] size-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 sm:size-[30rem]" />

        <div className="relative flex flex-col items-center">
          <div className="splash-logo relative rounded-full bg-white/95 p-3 shadow-[0_0_90px_rgb(255_150_211/0.55)] ring-1 ring-white/50">
            <Image src={Logo} alt={common.logoAlt} width={128} height={128} className="size-24 sm:size-32" />
          </div>
          <h2 id="splash-title" lang="th" className="splash-rise mt-8 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            {SITE_CONFIG.schoolName}
          </h2>
          <p lang="en" className="splash-rise splash-delay-1 mt-3 text-xs font-semibold uppercase tracking-[0.35em] text-white/75 sm:text-sm">
            {SITE_CONFIG.schoolNameEng}
          </p>
          <span aria-hidden="true" className="splash-rise splash-delay-2 mt-6 h-px w-24 bg-linear-to-r from-transparent via-gold-300 to-transparent" />
          <p className="splash-rise splash-delay-2 mt-4 text-sm text-white/70 sm:text-base">{footer.location}</p>

          <SplashActions label={splash.enter} progressClass="bg-gold-200" />
        </div>
      </div>

      {events.map((event) => (
        <EventSplash key={event.id} event={event} enter={splash.enter} running={event.start <= today} />
      ))}
    </div>
  );
}

function EventSplash({ event, enter, running }: { event: SplashEvent; enter: string; running: boolean }) {
  return (
    <div
      data-splash-variant={event.id}
      role="dialog"
      aria-modal="true"
      aria-label={event.alt}
      className="splash-variant fixed inset-0 z-[300] flex-col items-center justify-center gap-6 overflow-hidden bg-black px-4 py-6 text-center text-white"
    >
      {/* While the event runs the poster is the first thing seen, so it loads at once (it is then
          fetched on every full page load, only during the event). Before that it stays lazy: an image
          in a hidden splash is not downloaded. */}
      <Image
        loading={running ? 'eager' : 'lazy'}
        fetchPriority={running ? 'high' : 'auto'}
        src={`https://lh3.googleusercontent.com/d/${event.driveId}=w1200`}
        alt={event.alt}
        lang="th"
        width={event.width}
        height={event.height}
        sizes="(max-width: 640px) 92vw, 560px"
        className="splash-fade h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-lg object-contain shadow-[0_0_60px_rgb(255_255_255/0.08)]"
      />
      <SplashActions label={enter} progressClass="bg-white/70" />
    </div>
  );
}

/** Enter button and the bar that fills until the splash closes by itself. */
function SplashActions({ label, progressClass }: { label: string; progressClass: string }) {
  return (
    <div className="splash-rise splash-delay-3 mt-2 flex flex-col items-center gap-4 sm:mt-6">
      <span aria-hidden="true" className="block h-0.5 w-40 overflow-hidden rounded-full bg-white/15">
        <span className={`splash-progress block h-full rounded-full ${progressClass}`} />
      </span>
      <button
        type="button"
        className="rounded-full border border-white/35 px-6 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-white"
      >
        {label}
      </button>
    </div>
  );
}
