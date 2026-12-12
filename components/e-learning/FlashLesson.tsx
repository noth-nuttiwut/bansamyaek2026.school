'use client';

import { useEffect, useRef, useState } from 'react';
import { MonitorPlay, RotateCcw } from 'lucide-react';

// Pinned Ruffle release + Subresource Integrity hash (verified against the npm registry tarball).
// To upgrade: change the version, then recompute the hash of ruffle.js:
//   openssl dgst -sha384 -binary ruffle.js | openssl base64 -A
const RUFFLE_SRC = 'https://unpkg.com/@ruffle-rs/ruffle@0.8.0/ruffle.js';
const RUFFLE_SRI = 'sha384-QkUl27FYChnBloiwoEpIU1b1xXHyCq62i6CpX0taseumQpWzJjDjQAILMWBUBtTQ';
const SCRIPT_ID = 'ruffle-script';

type Status = 'idle' | 'loading' | 'ready' | 'error' | 'unsupported';

interface FlashLessonProps {
  /** Path of the .swf file under public/. */
  file: string;
  title: string;
  titleLang?: string;
  labels: {
    start: string;
    size: string;
    loading: string;
    ready: string;
    error: string;
    unsupported: string;
    retry: string;
    player: string;
  };
}

/** Loads the pinned Ruffle script once per page view. */
function loadRuffle(): Promise<void> {
  if (window.RufflePlayer) return Promise.resolve();
  return new Promise((resolve, reject) => {
    document.getElementById(SCRIPT_ID)?.remove(); // a failed earlier attempt
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = RUFFLE_SRC;
    script.integrity = RUFFLE_SRI;
    script.crossOrigin = 'anonymous';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Ruffle failed to load'));
    document.body.appendChild(script);
  });
}

/**
 * A Flash lesson played with Ruffle (Flash emulator). Nothing large is downloaded until the
 * visitor presses start: the emulator is about 5 MB and the lesson file several MB more.
 */
export default function FlashLesson({ file, title, titleLang, labels }: FlashLessonProps) {
  const [status, setStatus] = useState<Status>('idle');
  /** The player is on the page and shows its own progress bar while the lesson file downloads. */
  const [attached, setAttached] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<RufflePlayerInstance | null>(null);

  // Stop the lesson (and its sound) when leaving the page.
  useEffect(
    () => () => {
      try {
        player.current?.pause?.();
      } catch {
        // The player may already be torn down.
      }
      player.current?.remove();
    },
    [],
  );

  async function start() {
    setStatus('loading');
    setAttached(false);
    stage.current?.focus();
    try {
      await loadRuffle();
    } catch {
      setStatus('error');
      return;
    }
    try {
      player.current?.remove();
      const instance = window.RufflePlayer.newest().createPlayer();
      instance.style.width = '100%';
      instance.style.height = '100%';
      player.current = instance;
      stage.current?.appendChild(instance);
      setAttached(true);
      await instance.load({ url: file, autoplay: 'on' });
      setStatus('ready');
    } catch {
      setStatus(window.RufflePlayer ? 'error' : 'unsupported');
    }
  }

  const message = { idle: '', loading: labels.loading, ready: labels.ready, error: labels.error, unsupported: labels.unsupported }[status];
  const failed = status === 'error' || status === 'unsupported';

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-surface-inverse shadow-card">
        <div
          ref={stage}
          tabIndex={-1}
          role="region"
          aria-label={labels.player}
          className="absolute inset-0 outline-none"
        />
        {status !== 'ready' && status !== 'loading' && (
          <div className="absolute inset-0 isolate flex flex-col items-center justify-center gap-4 overflow-hidden p-6 text-center text-white">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1/3 -right-[10%] -z-10 h-[140%] w-[70%] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-a)/0.55),transparent_65%)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1/2 -left-[10%] -z-10 h-[120%] w-[60%] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-b)/0.25),transparent_65%)]"
            />
            <MonitorPlay className="h-10 w-10 text-band-accent md:h-12 md:w-12" aria-hidden="true" />
            <p lang={titleLang} className="max-w-[30ch] text-lg font-bold md:text-2xl">
              {title}
            </p>
            <button
              type="button"
              onClick={start}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-heading font-bold text-band-ink shadow-lg transition-transform hover:scale-[1.03] motion-reduce:transition-none"
            >
              {failed ? <RotateCcw className="h-5 w-5" aria-hidden="true" /> : <MonitorPlay className="h-5 w-5" aria-hidden="true" />}
              {failed ? labels.retry : labels.start}
            </button>
            <p className="text-sm text-on-inverse-muted">{labels.size}</p>
          </div>
        )}
        {status === 'loading' && !attached && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/25 border-t-white motion-reduce:animate-none" />
          </div>
        )}
      </div>
      <p role="status" className={`mt-3 min-h-6 text-sm ${failed ? 'font-semibold text-accent-text' : 'text-fg-muted'}`}>
        {message}
      </p>
    </div>
  );
}
