"use client";

import type { ReactNode } from "react";
import { useInView } from "@/shared/hooks/useInView";
import { cx } from "@/shared/utils/cx";

/**
 * Scroll reveal: content neeche se upar (down-to-up) fade/slide ho kar
 * aata hai jab section viewport mein aaye. Har dafa section ke dobara
 * view mein aane par animation repeat hoti hai (once: false), aur
 * trigger screen ke neeche wale hisse se thoda upar rakha hai taake
 * animation user ko nazar aaye, pehle hi khatam na ho jaye.
 */
export function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  /** Transition delay in ms, stagger ke liye. */
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0, {
    once: false,
    rootMargin: "0px 0px -12% 0px",
  });
  return (
    <div
      ref={ref}
      className={cx("reveal", inView && "in-view")}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
