import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Oswald, Inter } from "next/font/google";
import { CustomCursor, SmoothScroll, WhatsAppButton } from "@/shared/components";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });

const title = "Imran Israr — Senior Frontend Developer";
const description =
  "Imran Israr is a Senior Frontend Developer in Lahore, Pakistan, building dashboards, e-commerce interfaces, and production web apps with React, Next.js, and TypeScript since 2019. Open to remote roles and freelance projects.";

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
};

// TODO: domain final ho to metadataBase, openGraph.url aur OG image
// (src/app/opengraph-image.png) add karein — abhi koi domain assume nahi kiya.
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Imran Israr",
    "Senior Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Lahore",
  ],
  authors: [{ name: "Imran Israr" }],
  creator: "Imran Israr",
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_US",
    siteName: "Imran Israr — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Google ko batata hai ye page kis shakhs ka hai (sameAs = profiles).
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Imran Israr",
  jobTitle: "Senior Frontend Developer",
  email: "imranisrar0@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: "Virtual University of Pakistan",
  knowsAbout: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Frontend Development"],
  sameAs: [
    "https://www.linkedin.com/in/imran-israr-12951a186/",
    "https://github.com/ImranIsrar",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <SmoothScroll />
        <CustomCursor />
        <WhatsAppButton />
        {children}
      </body>
    </html>
  );
}
