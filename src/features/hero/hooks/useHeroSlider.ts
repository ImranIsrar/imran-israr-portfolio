"use client";

import { useCarousel } from "@/shared/hooks/useCarousel";
import type { Carousel } from "@/shared/hooks/useCarousel";

/** Hero-specific composition of the shared carousel: auto-rotates slides. */
export function useHeroSlider(slideCount: number): Carousel {
  return useCarousel(slideCount, { autoAdvanceMs: 5000 });
}
