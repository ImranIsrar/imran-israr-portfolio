import type { HeroSlide } from "../types";

/** Hero slide data provider (simulates an async CMS/API call). */
export async function getHeroSlides(): Promise<HeroSlide[]> {
  return [
    {
      eyebrow: "HELLO, I'M IMRAN ISRAR",
      first: "FRONTEND",
      rest: "BUILT FOR SPEED & SCALE",
      text: "Senior Frontend Developer building dashboards, e-commerce interfaces, and production web apps with React, Next.js, and TypeScript.",
    },
    {
      eyebrow: "SENIOR FRONTEND DEVELOPER",
      first: "INTERFACES",
      rest: "CRAFTED WITH PRECISION",
      text: "Building for the web since 2019 — turning complex product requirements into clean, responsive, and high-converting user experiences, from Figma to production.",
    },
  ];
}
