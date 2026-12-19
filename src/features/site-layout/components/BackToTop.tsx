"use client";

import { useEffect, useState } from "react";

/** Floating green back-to-top square, appears after scrolling. */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  if (!show) return null;
  // Anchor link hai taake Lenis isay bhi smooth glide se top par le jaye.
  return (
    <a className="backtop" href="#home" aria-label="Back to top">
      ↑
    </a>
  );
}
