import type { AboutContent } from "../types";

/** About-section content provider (simulates an async CMS/API call). */
export async function getAbout(): Promise<AboutContent> {
  return {
    eyebrow: "About Me",
    titleLead: "Engineer by craft,",
    titleGreen: "developer",
    titleTail: "at heart",
    paragraphs: [
      "I'm Imran Israr, a Senior Frontend Developer in Lahore building for the web since 2019. I ship production React, Next.js, and TypeScript products — dashboards, e-commerce interfaces, and multi-role platforms where the UI has to stay fast under real data and real users.",
      "My work sits between design and engineering: I take Figma files and product requirements, and ship clean, accessible, maintainable code with reusable component systems, predictable state management, and REST API integration. With a BSSE from Virtual University of Pakistan, 25+ websites shipped along the way, and a track record of training 2–3 junior developers in every team I have joined, if your product needs a frontend that scales without turning into a mess, that's exactly what I build.",
    ],
    highlights: [
      "6+ Years · Since 2019",
      "Dashboards & E-commerce",
      "React & Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
      "Mentoring Juniors",
    ],
    // TODO: jab CV PDF public/cv/Imran-Israr-CV.pdf mein add ho jaye,
    // ctaLabel "Download CV" aur ctaHref "/cv/Imran-Israr-CV.pdf" kar dein.
    // Us se pehle broken 404 link ki jagah working portfolio link hai.
    ctaLabel: "View My Work",
    ctaHref: "#portfolio",
  };
}
