'use client';

import { useState } from 'react';
import { Map as MapIcon, MapPin } from 'lucide-react';

interface MapEmbedProps {
  src: string;
  labels: { title: string; button: string; hint: string; place: string; name: string };
}

/** The load button disappears when clicked, so keyboard focus moves to the new frame instead of being lost. */
const focusOnMount = (el: HTMLIFrameElement | null) => el?.focus();

const frame = 'h-full min-h-[360px] w-full rounded-[22px] border border-border lg:min-h-[440px]';

/**
 * Google Maps iframe behind a click-to-load card: no Google requests until the visitor asks.
 * The roads behind the button are decoration, not a map of the area.
 */
export default function MapEmbed({ src, labels }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        ref={focusOnMount}
        title={labels.title}
        src={src}
        referrerPolicy="no-referrer-when-downgrade"
        className={frame}
        allowFullScreen={false}
      />
    );
  }

  return (
    <div className={`${frame} relative flex overflow-hidden bg-surface-sunken`}>
      <svg
        aria-hidden="true"
        viewBox="0 0 800 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="var(--border)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="480" fill="url(#map-grid)" opacity="0.7" />
        <path d="M-20 300 C 200 260, 300 340, 420 250 S 640 170, 820 210" fill="none" stroke="var(--surface-raised)" strokeWidth="26" />
        <path d="M-20 300 C 200 260, 300 340, 420 250 S 640 170, 820 210" fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="10 10" />
        <path d="M420 250 L 470 -20" stroke="var(--surface-raised)" strokeWidth="18" />
        <path d="M420 250 L 330 520" stroke="var(--surface-raised)" strokeWidth="18" />
        <circle cx="420" cy="250" r="90" fill="var(--accent)" opacity="0.08" />
      </svg>
      <div className="relative m-auto flex flex-col items-center gap-3 p-6 text-center">
        <span className="flex h-16 w-16 -rotate-45 items-center justify-center rounded-[50%_50%_50%_0] bg-accent shadow-[0_12px_24px_rgb(var(--rgb-accent-shadow)/0.35)]">
          <MapPin className="h-7 w-7 rotate-45 text-accent-fg" aria-hidden="true" />
        </span>
        <p className="rounded-xl border border-border bg-surface-raised px-4 py-2.5 font-heading font-semibold text-heading shadow-raised">
          {labels.name}
          <span className="block font-sans text-sm font-normal text-fg-muted">{labels.place}</span>
        </p>
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading font-semibold text-primary-fg transition-colors hover:bg-primary-hover"
        >
          <MapIcon className="h-4 w-4" aria-hidden="true" />
          {labels.button}
        </button>
        <p className="text-sm text-fg-muted">{labels.hint}</p>
      </div>
    </div>
  );
}
