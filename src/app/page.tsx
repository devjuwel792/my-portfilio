import { defaultMetadata, SITE_DESCRIPTION } from "@/lib/seo-config";
import { Metadata } from "next";
import Home from "./pages/Home";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: 'Juwel Rana - Full Stack Developer | Portfolio',
  description: SITE_DESCRIPTION,
};

export default function HomePage() {
  return (
    <div>
      <Home />
    </div>
  );
}

