import type { MetadataRoute } from "next";

// TODO: domain final ho to yahan sitemap ka absolute URL add karein
// aur src/app/sitemap.ts banayein.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
