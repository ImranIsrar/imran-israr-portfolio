import type { ServiceItem } from "../types";

/** Services data provider (simulates an async CMS/API call). */
export async function getServices(): Promise<ServiceItem[]> {
  return [
    {
      title: "UI Engineering",
      text: "Translating Figma designs into pixel-perfect, accessible, and reusable component libraries with Tailwind CSS and TypeScript.",
      iconPath: "M4 5h16v11H4z M2 20h20 M9 9h6",
      highlighted: false,
    },
    {
      title: "Web Applications",
      text: "Building scalable, production-ready React and Next.js web apps with clean state management, role-based access, and modular code.",
      iconPath: "M8 6l-6 6 6 6 M16 6l6 6-6 6 M13 4l-2 16",
      highlighted: true,
    },
    {
      title: "Performance & APIs",
      text: "Optimizing Core Web Vitals, rendering speed, and SEO while integrating REST APIs, real-time sockets, and third-party services.",
      iconPath: "M12 3a7 7 0 1 0 7 7 M12 7v3l2 2 M5 21h14",
      highlighted: false,
    },
  ];
}