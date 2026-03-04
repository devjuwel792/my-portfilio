import { StaticImageData } from "next/image";

export interface IProjectData {
  ID: string;
  TITLE: string;
  DESCRIPTION: string;
  LONG_DESCRIPTION: string;
  FEATURES: string[];
  TECHNOLOGIES: string[];
  CATEGORY: string;
  IMAGE: string | StaticImageData;
  GITHUB?: string;
  DEMO?: string;
  FEATURED: boolean;
}

export const projectsData: IProjectData[] = [
  {
    ID: "01",
    TITLE: "Sakeena Institute Website",
    DESCRIPTION:
      "A modern educational platform for Islamic psychology and online courses",
    LONG_DESCRIPTION:
      "A fully responsive educational website built with Next.js and Tailwind CSS. The platform showcases Islamic psychology courses, instructor profiles, and course enrollment features. Designed with a clean UI/UX focus, optimized performance, and modern deployment using Vercel.",
    FEATURES: [
      "Responsive modern UI design",
      "Course listing with detailed pages",
      "Instructor profile sections",
      "Contact and inquiry forms",
      "SEO optimized structure",
      "Fast deployment with Vercel",
    ],
    TECHNOLOGIES: [
      "React",
      "RTK Query",
      "Shadcn UI",
      "Tailwind CSS",
      "TypeScript",
      "Vercel",
    ],
    CATEGORY: "Web Application",
    IMAGE: "/projects/sakeena.png",
    GITHUB: "https://github.com/your-username/sakeena-institute",
    DEMO: "https://sakeena-institute.vercel.app/",
    FEATURED: true,
  },
  {
    ID: "02",
    TITLE: "Task Management App",
    DESCRIPTION: "Collaborative task management tool for teams",
    LONG_DESCRIPTION:
      "A real-time task management application that allows teams to collaborate on projects with features like task assignment, progress tracking, and notifications.",
    FEATURES: [
      "Real-time collaboration",
      "Task assignment and tracking",
      "Team notifications",
      "Progress analytics",
      "File attachments",
    ],
    TECHNOLOGIES: ["React", "Firebase", "Tailwind CSS", "Redux"],
    CATEGORY: "Web Application",
    IMAGE: "/globe.svg",
    GITHUB: "https://github.com/devjuwel792/task-management",
    DEMO: "https://task-app-demo.example.com",
    FEATURED: true,
  },
  {
    ID: "03",
    TITLE: "Weather Dashboard",
    DESCRIPTION: "Real-time weather application with location services",
    LONG_DESCRIPTION:
      "A weather dashboard application that provides real-time weather updates, forecasts, and location-based services using modern APIs.",
    FEATURES: [
      "Real-time weather updates",
      "7-day forecast",
      "Location-based services",
      "Multiple weather metrics",
      "Responsive design",
    ],
    TECHNOLOGIES: ["React", "OpenWeather API", "Axios", "Tailwind CSS"],
    CATEGORY: "Web Application",
    IMAGE: "/globe.svg",
    GITHUB: "https://github.com/devjuwel792/weather-app",
    FEATURED: false,
  },
];

export function getProjectById(id: string): IProjectData | undefined {
  return projectsData.find((project) => project.ID === id);
}
