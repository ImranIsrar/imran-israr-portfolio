"use client";

import { useEffect, useState } from "react";

/**
 * Feature hook: counts 0 -> target once `run` becomes true.
 * Powers the animated skill-gauge percentages.
 */
export function useCountUp(target: number, run: boolean, stepMs = 18): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    let current = 0;
    const t = setInterval(() => {
      current += 1;
      if (current >= target) {
        current = target;
        clearInterval(t);
      }
      setValue(current);
    }, stepMs);
    return () => clearInterval(t);
  }, [run, target, stepMs]);

  return value;
}
