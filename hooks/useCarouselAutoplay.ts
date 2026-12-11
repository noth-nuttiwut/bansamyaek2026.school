"use client";
import { useEffect, useState, type Dispatch, type FocusEvent, type SetStateAction } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/**
 * Accessible autoplay for carousels (WCAG 2.2.2 Pause, Stop, Hide):
 * - users can pause/resume with a visible control,
 * - autoplay pauses while the pointer is over the carousel or focus is inside it,
 * - autoplay is off by default when the user prefers reduced motion.
 * The timer restarts whenever the slide changes, so manual navigation gets a full interval.
 */
export function useCarouselAutoplay(
  slideCount: number,
  intervalMs: number,
  currentIndex: number,
  setCurrentIndex: Dispatch<SetStateAction<number>>,
) {
  const prefersReducedMotion = usePrefersReducedMotion();
  // null = no explicit choice yet, follow the reduced-motion preference.
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  const isPlaying = userPaused === null ? !prefersReducedMotion : !userPaused;

  useEffect(() => {
    if (!isPlaying || isInteracting || slideCount < 2) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideCount);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isPlaying, isInteracting, slideCount, intervalMs, currentIndex, setCurrentIndex]);

  return {
    isPlaying,
    prefersReducedMotion,
    togglePlay: () => setUserPaused(isPlaying),
    interactionHandlers: {
      onMouseEnter: () => setIsInteracting(true),
      onMouseLeave: () => setIsInteracting(false),
      onFocus: () => setIsInteracting(true),
      onBlur: (event: FocusEvent<HTMLElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsInteracting(false);
      },
    },
  };
}
