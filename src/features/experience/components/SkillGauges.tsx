"use client";

import { useInView } from "@/shared/hooks/useInView";
import type { Skill } from "../types";
import { SkillGauge } from "./SkillGauge";

/** Row of skill gauges; counting starts when the row scrolls into view. */
export function SkillGauges({ skills }: { skills: Skill[] }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div className="gauges" ref={ref}>
      {skills.map((skill) => (
        <SkillGauge key={skill.name} skill={skill} run={inView} />
      ))}
    </div>
  );
}
