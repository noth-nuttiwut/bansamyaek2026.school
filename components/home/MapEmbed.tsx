'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';

interface MapEmbedProps {
  src: string;
  labels: { title: string; button: string; hint: string };
}

/** The load button disappears when clicked, so keyboard focus moves to the new frame instead of being lost. */
const focusOnMount = (el: HTMLIFrameElement | null) => el?.focus();

/** Google Maps iframe behind a click-to-load button: no Google requests until the visitor asks. */
export default function MapEmbed({ src, labels }: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        ref={focusOnMount}
        title={labels.title}
        src={src}
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[4/3] w-full rounded-2xl border border-border sm:aspect-video"
        allowFullScreen={false}
      />
    );
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-[repeating-linear-gradient(45deg,var(--color-surface-sunken)_0_12px,var(--color-surface-raised)_12px_24px)] p-6 text-center sm:aspect-video">
      <button
        type="button"
        onClick={() => setLoaded(true)}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading font-semibold text-primary-fg transition-colors hover:bg-primary-hover"
      >
        <MapPin className="h-4 w-4" aria-hidden="true" />
        {labels.button}
      </button>
      <p className="text-sm text-fg-muted">{labels.hint}</p>
    </div>
  );
}
