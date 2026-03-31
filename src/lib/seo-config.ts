import type { Metadata } from "next";
import { heroData } from "./data";

export const SITE_URL = "https://juwel.vercel.app"; // Update with your domain
export const SITE_NAME = "Juwel Rana";
export const SITE_DESCRIPTION =
  "Full Stack Developer Portfolio | React, Next.js, .NET Core, ASP.NET Core, PostgreSQL";
export const AUTHOR = "Juwel Rana";
export const KEYWORDS = [
  "full stack developer",
  "react developer",
  "next.js",
  ".net core",
  "asp.net core",
  "portfolio",
  "juwel rana",
  "dhaka developer",
];
export const DEFAULT_OG_IMAGE = "/og-image.png";
export const DEFAULT_TWITTER_IMAGE = "/og-image.png";

export const defaultMetadata: Metadata = {
  title: {
    template: `%s | ${SITE_NAME}`,
    default: SITE_NAME,
  },
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: AUTHOR }],
  creator: AUTHOR,
  publisher: AUTHOR,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Full Stack Developer`,
      },
    ],
    email: heroData.EMAIL,
  },
  twitter: {
    card: "summary_large_image",
    site: `@devjuwel792`, // Update if you have Twitter handle
    creator: `@devjuwel792`,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_TWITTER_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "OqSF-DrltczDAlmkP--KNbtkC1LJjZw2ZcXTt__V8t4",
  },
  alternates: {
    canonical: "https://juwel.vercel.app",
  },
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: AUTHOR,
  url: `${SITE_URL}`,
  email: heroData.EMAIL,
  jobTitle: heroData.HEADLINE,
  image: `${SITE_URL}/hero-image.jpg`, // Update path
  sameAs: [heroData.GITHUB, heroData.LINKEDIN],
  knowsAbout: [
    "React",
    "Next.js",
    ".NET Core",
    "ASP.NET Core",
    "PostgreSQL",
    "Full Stack Development",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
};

export function getProjectMetadata(
  projectId: string,
  projectsData: IProjectData[],
) {
  const project = projectsData.find((p) => p.ID === projectId);
  if (!project) return null;
  return {
    title: project.TITLE,
    description: project.DESCRIPTION,
    openGraph: {
      title: project.TITLE,
      description: project.DESCRIPTION,
      images: [{ url: project.IMAGE as string, alt: project.TITLE }],
    },
  };
}
