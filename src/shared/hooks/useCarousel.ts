"use client";

import { useCallback, useEffect, useState } from "react";

export interface UseCarouselOptions {
  /** When set (>0), advances automatically every N ms (hero slider). */
  autoAdvanceMs?: number;
}

export interface Carousel {
  index: number;
  count: number;
  next: () => void;
  prev: () => void;
  goTo: (i: number) => void;
}

/**
 * Shared carousel state: wrap-around index navigation with optional
 * auto-advance. Composed by Hero, Portfolio and Testimonials so each
 * feature only supplies its own slides/cards and controls markup.
 */
export function useCarousel(count: number, options: UseCarouselOptions = {}): Carousel {
  const { autoAdvanceMs = 0 } = options;
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!autoAdvanceMs || count < 2) return;
    // Reduced-motion walay users ke liye auto-advance band.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, autoAdvanceMs);
    return () => clearInterval(t);
    // index dependency: manual click ke baad timer reset ho jata hai,
    // warna slide click ke foran baad bhi badal sakti thi.
  }, [autoAdvanceMs, count, index]);

  return { index, count, next, prev, goTo };
}
