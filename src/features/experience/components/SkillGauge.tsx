"use client";

import { useCountUp } from "../hooks/useCountUp";
import type { Skill } from "../types";

/** One circular SVG skill gauge; animates when `run` is true. */
export function SkillGauge({ skill, run }: { skill: Skill; run: boolean }) {
  const value = useCountUp(skill.pct, run);
  const R = 62;
  const C = 2 * Math.PI * R;
  return (
    <div className="gauge">
      <svg width="160" height="160" viewBox="0 0 160 160">
        <circle cx="80" cy="80" r={R} fill="none" stroke="#262626" strokeWidth="10" />
        <circle
          cx="80"
          cy="80"
          r={R}
          fill="none"
          stroke="#00D563"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C - (C * value) / 100}
          transform="rotate(-90 80 80)"
        />
        <text x="80" y="90" textAnchor="middle" className="pct">
          {value}%
        </text>
      </svg>
      <p>{skill.name}</p>
    </div>
  );
}
