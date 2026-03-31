import ProjectDetailsComponent from "@/app/pages/ProjectDetails"; // renamed to avoid conflict
import { getProjectById, projectsData } from "@/lib/projects";
import { defaultMetadata } from "@/lib/seo-config";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const project = getProjectById(params.id);
  if (!project) {
    return defaultMetadata;
  }
  return {
    ...defaultMetadata,
    title: project.TITLE,
    description: project.DESCRIPTION,
    alternates: {
      canonical: `/projects/${params.id}`,
    },
    openGraph: {
      ...defaultMetadata.openGraph,
      title: project.TITLE,
      description: project.DESCRIPTION,
      images: [{ url: project.IMAGE as string, width: 1200, height: 630, alt: project.TITLE }],
    },
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.ID,
  }));
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = getProjectById(params.id);
  if (!project) {
    notFound();
  }
  return (
    <div className="p-4 max-w-6xl mx-auto">
      <ProjectDetailsComponent projectId={params.id} />
    </div>
  );
}

