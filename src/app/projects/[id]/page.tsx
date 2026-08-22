import { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/lib/projects";
import { getProjectMetadata, SITE_NAME } from "@/lib/seo-config";
import ProjectDetailsClient from "./ProjectDetailsClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projectsData
    .filter((p) => !p.NO_DETAILS)
    .map((p) => ({ id: p.ID }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const meta = getProjectMetadata(id, projectsData);
  if (!meta) {
    return { title: `Project Not Found | ${SITE_NAME}` };
  }
  return {
    ...meta,
    title: `${meta.title} | ${SITE_NAME}`,
  };
}

export default async function ProjectDetailsPage({ params }: PageProps) {
  const { id } = await params;
  const project = projectsData.find((p) => p.ID === id);

  if (!project || project.NO_DETAILS) {
    notFound();
  }

  // Find prev/next projects (only those with detail pages)
  const detailProjects = projectsData.filter((p) => !p.NO_DETAILS);
  const currentIndex = detailProjects.findIndex((p) => p.ID === id);
  const prevProject = currentIndex > 0 ? detailProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < detailProjects.length - 1
      ? detailProjects[currentIndex + 1]
      : null;

  return (
    <ProjectDetailsClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
