"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import Image, { getImageProps } from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface AlbumPhoto {
  /** Thumbnail and full-size sources (see photoSrc in lib/gallery.ts). */
  thumb: string;
  large: string;
  alt: string;
}

interface AlbumPhotosProps {
  photos: AlbumPhoto[];
  /** Album name, shown in the lightbox (Thai). */
  album: string;
  labels: { close: string; prev: string; next: string; photo: string; of: string; hint: string };
}

// The thumbnail is drawn with the same `sizes` in the grid and in the lightbox, so the browser reuses it
// as a placeholder while the large version loads.
const THUMB_SIZES = '(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw';
const EAGER = 4;
const SWIPE_PX = 50;

const largeProps = (photo: AlbumPhoto) =>
  getImageProps({ src: photo.large, alt: photo.alt, fill: true, sizes: '100vw', quality: 75, loading: 'eager' }).props;

/** True when a point falls on the photo itself, as drawn with object-fit: contain inside its box. */
function onPhoto(img: HTMLImageElement | null, x: number, y: number): boolean {
  if (!img || !img.naturalWidth) return false;
  const box = img.getBoundingClientRect();
  const style = getComputedStyle(img);
  const left = box.left + parseFloat(style.paddingLeft);
  const top = box.top + parseFloat(style.paddingTop);
  const width = box.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const height = box.height - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  const scale = Math.min(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const x0 = left + (width - w) / 2;
  const y0 = top + (height - h) / 2;
  return x >= x0 && x <= x0 + w && y >= y0 && y <= y0 + h;
}

/**
 * Photo grid with a lightbox. Each thumbnail is a link to the photo, so it still works without JavaScript;
 * with JavaScript it opens a modal <dialog> (focus kept inside, Esc closes, focus returns to the photo).
 * Arrow keys and swipes change photos; the neighbouring photos are fetched in advance.
 */
export default function AlbumPhotos({ photos, album, labels }: AlbumPhotosProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const lastOpened = useRef(0);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const thumbRef = useRef<HTMLImageElement>(null);
  const largeRef = useRef<HTMLImageElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<string | null>(null);
  const total = photos.length;

  const go = useCallback((offset: number) => {
    setIndex((current) => (current === null ? current : (current + offset + total) % total));
  }, [total]);

  const open = (i: number) => {
    lastOpened.current = i;
    setIndex(i);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  // Native close (button, Esc): clear state and return focus to the photo last shown.
  const onClose = () => {
    const shown = index ?? lastOpened.current;
    setIndex(null);
    linkRefs.current[shown]?.focus();
  };

  // Preload the previous and next photos at the size the lightbox will request.
  useEffect(() => {
    if (index === null || total < 2) return;
    for (const offset of [1, -1]) {
      const { srcSet, sizes, src } = largeProps(photos[(index + offset + total) % total]);
      const img = new window.Image();
      if (sizes) img.sizes = sizes;
      if (srcSet) img.srcset = srcSet;
      img.src = src;
    }
  }, [index, photos, total]);

  const onPointerDown = (event: PointerEvent) => {
    swipe.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = swipe.current;
    swipe.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      go(dx < 0 ? 1 : -1);
    } else if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && event.target === event.currentTarget) {
      // A tap on the dark area around the photo closes the lightbox; a tap on the photo does not.
      const img = largeRef.current?.naturalWidth ? largeRef.current : thumbRef.current;
      if (!onPhoto(img, event.clientX, event.clientY)) close();
    }
  };

  const photo = index === null ? null : photos[index];
  const large = photo ? largeProps(photo) : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-4">
        {photos.map((item, i) => (
          <li key={item.thumb}>
            <a
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              href={item.large}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
                event.preventDefault();
                open(i);
              }}
              className="group relative block aspect-[4/3] overflow-hidden rounded-xl bg-surface-sunken"
            >
              <Image
                src={item.thumb}
                alt={item.alt}
                fill
                sizes={THUMB_SIZES}
                quality={75}
                loading={i < EAGER ? 'eager' : 'lazy'}
                fetchPriority={i < 2 ? 'high' : 'auto'}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </a>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClose={onClose}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') go(1);
          else if (event.key === 'ArrowLeft') go(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-black p-0 text-white backdrop:bg-black/90"
      >
        {photo && large && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
              <div className="min-w-0">
                <h2 id="lightbox-title" lang="th" className="truncate font-heading text-base font-bold text-white">
                  {album}
                </h2>
                <p className="text-sm text-white/70" aria-live="polite">
                  {labels.photo} {(index ?? 0) + 1} {labels.of} {total}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
              >
                <X className="h-6 w-6" aria-hidden="true" />
                <span className="sr-only">{labels.close}</span>
              </button>
            </div>

            <div
              className="relative flex-1 touch-pan-y select-none"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipe.current = null)}
            >
              {/* Thumbnail first (already in the browser cache), then the large photo fades in over it. */}
              <Image
                ref={thumbRef}
                src={photo.thumb}
                alt=""
                fill
                sizes={THUMB_SIZES}
                quality={75}
                className="pointer-events-none object-contain p-2 md:p-6"
              />
              {/* eslint-disable-next-line @next/next/no-img-element -- props come from getImageProps */}
              <img
                key={large.src}
                {...large}
                ref={largeRef}
                alt={photo.alt}
                onLoad={() => setLoaded(large.src)}
                className={`pointer-events-none object-contain p-2 transition-opacity duration-300 motion-reduce:transition-none md:p-6 ${
                  loaded === large.src ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white ring-1 ring-white/20 transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 md:left-6"
                  >
                    <ChevronLeft className="h-7 w-7" aria-hidden="true" />
                    <span className="sr-only">{labels.prev}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white ring-1 ring-white/20 transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 md:right-6"
                  >
                    <ChevronRight className="h-7 w-7" aria-hidden="true" />
                    <span className="sr-only">{labels.next}</span>
                  </button>
                </>
              )}
            </div>
            <p className="px-4 pt-1 pb-4 text-center text-sm text-white/60 md:hidden">{labels.hint}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
