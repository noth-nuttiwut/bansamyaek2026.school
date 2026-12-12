'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

interface FacebookVideoProps {
  /** Facebook's player URL (lib/elearning facebookEmbedUrl). */
  embedUrl: string;
  /** Lesson title, shown on the poster and used for the button and frame names. */
  title: string;
  titleLang?: string;
  labels: {
    play: string;
    source: string;
    frameTitle: string;
  };
}

/**
 * A lesson video from Facebook behind a school-branded poster. Nothing is requested from Facebook
 * until the visitor presses play (data cost and privacy: the visitor's browser only contacts
 * Facebook after they choose to), then the player replaces the poster and takes focus.
 */
export default function FacebookVideo({ embedUrl, title, titleLang, labels }: FacebookVideoProps) {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-surface-inverse shadow-card">
      {playing ? (
        <iframe
          ref={frame}
          src={embedUrl}
          title={labels.frameTitle}
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 isolate flex w-full flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center text-white focus-visible:outline-offset-[-3px] focus-visible:shadow-[inset_0_0_0_6px_#fff]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1/3 -right-[10%] -z-10 h-[140%] w-[70%] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-a)/0.55),transparent_65%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1/2 -left-[10%] -z-10 h-[120%] w-[60%] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-b)/0.25),transparent_65%)]"
          />
          <span
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-band-ink shadow-lg transition-transform group-hover:scale-105 motion-reduce:transition-none md:h-20 md:w-20"
          >
            <Play className="ml-1 h-7 w-7 fill-current md:h-9 md:w-9" />
          </span>
          <span className="font-heading text-sm font-semibold md:text-base">
            {labels.play} <span className="text-on-inverse-muted">({labels.source})</span>
          </span>
          <span lang={titleLang} className="line-clamp-2 max-w-[36ch] text-base font-bold text-white md:text-xl">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}
