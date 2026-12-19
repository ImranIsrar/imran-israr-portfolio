import type { MetadataRoute } from "next";

/** PWA / install metadata — browser aur mobile home-screen ke liye. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Imran Israr — Senior Frontend Developer",
    short_name: "Imran Israr",
    description:
      "Portfolio of Imran Israr, Senior Frontend Developer building React, Next.js, and TypeScript products since 2019.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B0B",
    theme_color: "#0B0B0B",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
