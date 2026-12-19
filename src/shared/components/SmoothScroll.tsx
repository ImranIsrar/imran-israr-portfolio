"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth scrolling Lenis se (user preference 2026-12-19).
 *
 * Ek hi Lenis instance poori page ko smooth karta hai. Anchor links
 * (#about, #portfolio...) khud handle hote hain taake URL mein
 * #sectionname na aaye (user preference) — click par Lenis glide se
 * section tak jata hai, fixed header ke liye -90px offset ke saath,
 * lekin address bar saaf rehta hai. Page hash ke saath khule to woh
 * bhi hata diya jata hai.
 *
 * Touch scrolling native rehti hai. prefers-reduced-motion par Lenis
 * start nahi hota, lekin anchor click phir bhi hash ke baghair
 * native scroll se section tak jata hai.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // URL mein pehle se #section ho to hata dein, page wahi rahegi.
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }

    const lenis = reduced
      ? null
      : new Lenis({
          autoRaf: true,
          lerp: 0.1,
          // Anchors khud handle karte hain taake hash URL mein na aaye.
          anchors: false,
        });

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const section = document.querySelector(id);
      if (!section) return;
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(section as HTMLElement, { offset: -90 });
      } else {
        section.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
