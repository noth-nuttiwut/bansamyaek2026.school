'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

interface VideoPresentationProps {
  id: string;
  /** The video's title on YouTube (Thai), used for the play button's and the player's names. */
  title: string;
  /** Word before the title in the play button's name, e.g. "เล่นวิดีโอ". */
  announce: string;
}

/**
 * YouTube video behind its thumbnail: nothing is requested from YouTube until the visitor presses
 * play, then the player replaces the thumbnail and takes focus. The thumbnail goes through the image
 * optimizer and is rendered only once the section is near the viewport, so it stays out of the
 * page's first load.
 */
export default function VideoPresentation({ id, title, announce }: VideoPresentationProps) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [near, setNear] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoId = encodeURIComponent(id);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing]);

  return (
    <div
      ref={box}
      className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_60px_rgb(0_0_0/0.45)]"
    >
      {playing ? (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          lang="th"
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 isolate flex w-full items-center justify-center focus-visible:outline-offset-[-3px]"
        >
          {near && (
            <Image
              src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
              alt=""
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
              className="-z-10 object-cover"
            />
          )}
          {/* Inner white ring under the pink focus outline, so focus shows on any thumbnail. */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 group-focus-visible:shadow-[inset_0_0_0_6px_#fff]" />
          <span
            aria-hidden="true"
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-pink-600 text-white shadow-[0_0_0_10px_rgb(208_57_156/0.28)] transition-shadow group-hover:shadow-[0_0_0_14px_rgb(208_57_156/0.35)] group-focus-visible:shadow-[0_0_0_14px_rgb(208_57_156/0.35)] motion-reduce:transition-none"
          >
            <Play className="ml-1 h-9 w-9 fill-current" />
          </span>
          <span className="sr-only">
            {announce} <span lang="th">{title}</span>
          </span>
        </button>
      )}
    </div>
  );
}
