import type { Project } from "../types";

/**
 * Portfolio data provider (simulates an async CMS/API call).
 * Har project ek chhoti case study hai: kya banaya, mera role, stack.
 * TODO: asal impact numbers (users, speed, conversion) milte hi summary
 * mein add karein — andazay se metrics nahi likhe gaye.
 */
export async function getProjects(): Promise<Project[]> {
  return [
    {
      title: "Trade-in Dashboard",
      category: "E-commerce · Dashboard",
      placeholder: "tradein",
      summary:
        "Internal dashboard for managing device trade-in orders, inspections, and payouts — data-heavy tables, filters, and role-based workflows built for daily operations.",
      role: "Frontend Developer",
      stack: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
    },
    {
      title: "Accountancy Dashboard",
      category: "Finance · Dashboard",
      image: "/assets/images/accountancy-dashboard.webp",
      alt: "Accountancy dashboard interface",
      summary:
        "Finance dashboard with reporting views and structured data presentation, designed so non-technical users can read numbers quickly and act on them.",
      role: "Frontend Developer",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Charts"], 
    },
    {
      title: "Narsun Studios",
      category: "Corporate Website · Live",
      image: "/assets/images/narsun.png",
      alt: "Narsun Studios website homepage",
      href: "https://narsunstudios.com/en",
      summary:
        "Production corporate website for a game development studio — responsive marketing pages with performance-focused, reusable UI components.",
      role: "Senior Frontend Developer",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"], 
    },
    {
      title: "Learning Management System",
      category: "Education · Dashboard",
      placeholder: "lms",
      summary:
        "Course and student management platform with authenticated dashboards, persistent state, and structured learning workflows.",
      role: "Frontend Developer",
      stack: ["React", "Redux Toolkit", "Clerk", "React Bootstrap"],
    },
    {
      title: "Jym Training",
      category: "Fitness Website · Live",
      image: "/assets/images/traning.png",
      alt: "Jym Training website homepage",
      href: "https://staging-df.netlify.app/",
      summary:
        "Responsive fitness website built from design to production, focused on clear service presentation and fast, mobile-first pages.",
      role: "Frontend Developer",
      stack: ["React", "TypeScript", "Tailwind CSS"], 
    },
    {
      title: "Agahe Pakistan",
      category: "Organization Website · Live",
      image: "/assets/images/agahi-pakistan.webp",
      alt: "Agahe Pakistan website homepage",
      href: "https://agahepakistan.org",
      summary:
        "Live website for a financial-inclusion organization, with multilingual, API-driven content pages built for a general audience across Pakistan.",
      role: "Frontend Developer",
      stack: ["React", "Tailwind CSS", "Context API", "Axios"],
    },
  ];
}
