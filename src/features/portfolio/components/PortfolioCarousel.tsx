"use client";

import { ArrowControls, Section } from "@/shared/components";
import { useCarousel } from "@/shared/hooks/useCarousel";
import type { Project } from "../types";
import { ProjectCard } from "./ProjectCard";

// Case-study cards ek saath grid mein behtar lagte hain;
// projects barhein to page size yahin se adjust karein.
const PAGE_SIZE = 6;

/** Client carousel: pages of ProjectCards driven by the shared carousel hook. */
export function PortfolioCarousel({ projects }: { projects: Project[] }) {
  const pages = Math.ceil(projects.length / PAGE_SIZE);
  const carousel = useCarousel(pages);
  const visible = projects.slice(
    carousel.index * PAGE_SIZE,
    carousel.index * PAGE_SIZE + PAGE_SIZE,
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <Section.Eyebrow>Recent Work</Section.Eyebrow>
          <Section.Title>
            Selected <span className="g">Projects</span>
          </Section.Title>
        </div>
        {pages > 1 && (
          <ArrowControls
            onPrev={carousel.prev}
            onNext={carousel.next}
            prevLabel="Previous projects"
            nextLabel="Next projects"
          />
        )}
      </div>
      <div className="port-grid">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}