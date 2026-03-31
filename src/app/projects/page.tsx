import Projects from "@/app/pages/project";
import { defaultMetadata } from "@/lib/seo-config";
import { Metadata } from "next";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: "Projects | Juwel Rana - Full Stack Developer Portfolio",
  description: "Explore my portfolio of full-stack web applications, ERP systems, and modern web development projects built with React, Next.js, .NET Core, and more.",
};

export default function ProjectsPage() {
  return (
    <div>
      <Projects />
    </div>
  );
}
