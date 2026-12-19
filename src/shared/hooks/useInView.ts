"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

/**
 * Shared hook: reports when the referenced element is in view.
 * Used for scroll-triggered animation (skill gauges, reveals).
 *
 * `once` (default true): pehli dafa view mein aane par true ho kar
 * ruk jata hai. `once: false` par har dafa section ke view mein
 * aane/jane par toggle hota hai, taake animation repeat ho sake.
 * `rootMargin` se trigger point viewport ke andar shift kiya ja
 * sakta hai, masalan "0px 0px -12% 0px" matlab element jab screen
 * ke neeche wale 12% se upar aaye tab trigger ho.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.3,
  options?: { once?: boolean; rootMargin?: string },
): { ref: RefObject<T | null>; inView: boolean } {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  const once = options?.once ?? true;
  const rootMargin = options?.rootMargin;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced-motion: animation ke baghair foran visible.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) obs.disconnect();
      },
      { threshold, rootMargin },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, once, rootMargin]);

  return { ref, inView };
}
