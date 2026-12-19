"use client";

import { useEffect, useRef } from "react";

/**
 * Custom cursor: chhota green dot foran mouse ke saath, aur us ke peeche
 * halki si der se aane wala green ring (trailing). Links/buttons par ring
 * bara ho kar halka green bhar jata hai, project cards par ring "VIEW"
 * wala green circle ban jata hai, click par ring sikurta hai.
 *
 * Sirf mouse/trackpad (pointer: fine) par chalta hai — touch devices aur
 * prefers-reduced-motion par native cursor hi rehta hai. Native cursor
 * tabhi chhupta hai jab custom cursor active ho (body.custom-cursor).
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;
    let visible = false;

    const onMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.classList.add("visible");
        ring.classList.add("visible");
      }
      const target = event.target as HTMLElement;
      const variant = target.closest(".project-thumb")
        ? "view"
        : target.closest("a, button, [role='button'], input, textarea, select, label")
          ? "hover"
          : "";
      ring.dataset.variant = variant;
      dot.dataset.variant = variant;
    };

    const onLeave = () => {
      visible = false;
      dot.classList.remove("visible");
      ring.classList.remove("visible");
    };

    const onDown = () => ring.classList.add("pressed");
    const onUp = () => ring.classList.remove("pressed");

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.body.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span className="cursor-ring-inner">
          <span className="cursor-label">View</span>
        </span>
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <span className="cursor-dot-inner" />
      </div>
    </>
  );
}
