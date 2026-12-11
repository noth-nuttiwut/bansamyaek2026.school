"use client";

import { useEffect, useRef, useState } from 'react';
import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

interface VideoPresentationProps {
  id: string;
  /** The video's title, used for the iframe and the play button's accessible name. */
  title: string;
  /** Word before the title in the play button's name, e.g. "เล่นวิดีโอ". */
  announce: string;
}

/**
 * YouTube video behind its thumbnail: the player loads only when the visitor presses play.
 * The facade itself is rendered once the section is near the viewport, so the full-size thumbnail
 * (about 150 KB) is not fetched with the rest of the page: the library creates it on the client,
 * where `loading="lazy"` did not defer it.
 */
export default function VideoPresentation({ id, title, announce }: VideoPresentationProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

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

  return (
    <div
      ref={box}
      className="aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_60px_rgb(0_0_0/0.45)]"
    >
      {near && (
        <LiteYouTubeEmbed
          id={id}
          title={title}
          announce={announce}
          poster="maxresdefault"
          params="autoplay=0&mute=0"
          playerClass="lty-playbtn play-accent"
          iframeClass="h-full w-full"
        />
      )}
    </div>
  );
}
