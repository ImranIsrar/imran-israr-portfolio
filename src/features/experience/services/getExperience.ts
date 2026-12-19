import type { ExperienceEntry, Skill } from "../types";

/**
 * Experience + skills data provider (simulates an async CMS/API call).
 * TODO: asal impact numbers (users, performance gains, team size) milte
 * hi har entry mein add karein — andazay se metrics nahi likhe gaye.
 */
export async function getExperience(): Promise<{
  entries: ExperienceEntry[];
  skills: Skill[];
}> {
  return {
    entries: [
      {
        date: "Jun 2026 — Present",
        role: "Frontend Developer",
        company: "eComMinds",
        text: "Building core product features for e-commerce trade-in platforms — customer-facing sell flows, internal dashboards, and analytics modules in React, Next.js, and TypeScript, shipped in a product team with daily releases.",
      },
      {
        date: "Feb 2025 — May 2026",
        role: "Senior Frontend Developer",
        company: "Narsun Studios",
        text: "Led frontend architecture for production web apps: modular component systems, Redux Toolkit and Zustand state management, and performance-focused UI engineering across client and in-house products.",
      },
      {
        date: "Dec 2023 — Jan 2025",
        role: "Frontend Developer",
        company: "Planlab Solutions",
        text: "Delivered responsive Next.js and React interfaces from Figma designs, integrating REST APIs with tested, reusable components for reliable client delivery.",
      },
      {
        date: "Jul 2023 — Nov 2023",
        role: "Associate Software Engineer",
        company: "Websouls",
        text: "Built reusable React UI components and integrated backend APIs across client web applications, with a focus on rendering performance and clean handover-ready code.",
      },
      {
        date: "2019 — Jun 2023",
        role: "Frontend & WordPress Developer",
        company: "Ewebcraft",
        text: "Built and maintained 15+ client websites from design to launch — WordPress and custom frontend work with cross-browser, multi-platform compatibility, working directly with programmers and clients on requirements and delivery.",
      },
    ],
    skills: [
      { name: "React & Next.js", pct: 95 },
      { name: "TypeScript & JavaScript", pct: 92 },
      { name: "Tailwind CSS & Design Systems", pct: 94 },
      { name: "Redux, Zustand & REST APIs", pct: 90 },
    ],
  };
}
