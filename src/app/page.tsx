import { defaultMetadata, SITE_DESCRIPTION } from "@/lib/seo-config";
import { Metadata } from "next";
import PortfolioHome from "@/app/ui/PortfolioHome";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Sabbir Hossain | Full Stack Developer",
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  return <PortfolioHome />;
}

