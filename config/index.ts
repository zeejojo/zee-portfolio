
import type { Metadata } from "next";

export const links = {
  sourceCode: "https://github.com/zeejojo/zee-portfolio",
  ownerName: "Czylle Johanne",
  ownerEmail: "smczyllejohanne@gmail.com",
} as const;

export const siteConfig: Metadata = {
  title: `${links.ownerName} | Portfolio`,
  description: "The personal portfolio of Czylle Johanne — Creative Developer.",
  keywords: [
    "Czylle Johanne",
    "portfolio",
    "creative developer",
    "web development",
    "Next.js",
    "React",
    "TypeScript",
    "Three.js",
    "UI/UX",
  ],
  authors: {
    name: links.ownerName,
    url: "https://github.com/zeejojo",
  },
} as const;
