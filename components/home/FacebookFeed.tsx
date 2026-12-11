'use client';

import { useRef, useState } from 'react';
import { ExternalLink, Facebook } from 'lucide-react';

interface FacebookFeedProps {
  pageUrl: string;
  lang: 'th' | 'en';
  labels: { title: string; text: string; load: string; hint: string; open: string; frameTitle: string; newTab: string };
}

const FRAME_HEIGHT = 640;

/** The load button disappears when clicked, so keyboard focus moves to the new frame instead of being lost. */
const focusOnMount = (el: HTMLIFrameElement | null) => el?.focus();

/**
 * Facebook Page Plugin (timeline) behind a click-to-load facade. Nothing is requested from Facebook
 * until the visitor presses the button: no third-party JavaScript or cookies on page load (PDPA) and
 * no cost to the homepage's load time. The iframe form needs no Facebook app id or access token.
 */
export default function FacebookFeed({ pageUrl, lang, labels }: FacebookFeedProps) {
  const [width, setWidth] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const load = () => {
    // The plugin renders at a fixed width (180–500 px), so measure the column when loading.
    const available = boxRef.current?.clientWidth ?? 340;
    setWidth(Math.max(180, Math.min(500, Math.floor(available))));
  };

  const src =
    width === null
      ? ''
      : `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
          href: pageUrl,
          tabs: 'timeline',
          width: String(width),
          height: String(FRAME_HEIGHT),
          small_header: 'true',
          hide_cover: 'false',
          show_facepile: 'false',
          locale: lang === 'th' ? 'th_TH' : 'en_GB',
        })}`;

  return (
    <section aria-labelledby="facebook-feed-title" className="rounded-2xl border border-border bg-surface-raised p-5 shadow-card">
      <h3 id="facebook-feed-title" className="flex items-center gap-2 text-lg font-bold text-heading">
        <Facebook className="h-5 w-5 text-brand" aria-hidden="true" />
        {labels.title}
      </h3>
      <p className="mt-1 text-sm text-fg-muted">{labels.text}</p>

      <div ref={boxRef} className="mt-4">
        {width === null ? (
          <div className="flex flex-col items-start gap-3">
            <button
              type="button"
              onClick={load}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading font-semibold text-primary-fg transition-colors hover:bg-primary-hover"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
              {labels.load}
            </button>
            <p className="text-xs text-fg-muted">{labels.hint}</p>
          </div>
        ) : (
          <iframe
            ref={focusOnMount}
            src={src}
            title={labels.frameTitle}
            width={width}
            height={FRAME_HEIGHT}
            className="mx-auto block max-w-full rounded-xl border-0 bg-white"
            allow="encrypted-media"
          />
        )}
        <a
          href={pageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          {labels.open}
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">{labels.newTab}</span>
        </a>
      </div>
    </section>
  );
}
