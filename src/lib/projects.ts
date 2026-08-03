export interface IProjectData {
  ID: string;
  TITLE: string;
  DESCRIPTION: string;
  TECHNOLOGIES: string[];
  CATEGORY: string;
  IMAGE: string;
  GITHUB?: string;
  DEMO?: string;
  FEATURED: boolean;
  CLIENT?: string;
  DATE?: string;
  LONG_DESCRIPTION?: string;
  FEATURES?: string[];
  NO_DETAILS?: boolean;
}

export const projectsData: IProjectData[] = [
  {
    ID: "01",
    TITLE: "Sakeena Institute Website",
    DESCRIPTION:
      "A modern educational platform for Islamic psychology and online courses",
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
    DEMO: "https://sakeenainstitute.com/",
    FEATURED: true,
    CLIENT: "zahraahassane",
    DATE: "Aug 2024",
  },
  {
    ID: "02",
    TITLE: "Centralized Inventory & Multi-Channel Sales System",
    DESCRIPTION:
      "A full-stack ERP solution for managing complex product lifecycles, automated purchasing, and real-time sales analytics.",
    TECHNOLOGIES: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Express.js",
      "PostgreSQL",
      "TypeScript",
      "ApexCharts",
    ],
    CATEGORY: "Full-Stack ERP / Business Management",
    IMAGE: "/projects/erp-management.png",
    GITHUB: "https://github.com/devjuwel792/erp-solution-bd",
    DEMO: "https://erp-solution-bd.vercel.app/login",
    FEATURED: true,
    CLIENT: "ERP Solution BD",
    DATE: "Nov 2024",
  },
  {
    ID: "03",
    TITLE: "ERP RESOLVE Software",
    DESCRIPTION:
      "A comprehensive enterprise ERP solution for managing business operations across finance, procurement, inventory, sales, and more.",
    TECHNOLOGIES: [
      "ASP.NET Core Web API",
      "React.js",
      "Redux Toolkit",
      "Axios",
      "Material UI",
      "SQL Server",
    ],
    CATEGORY: "Enterprise Web Application",
    IMAGE: "/projects/erp-resolve.png",
    GITHUB: "https://github.com/devjuwel792/erp-resolve",
    DEMO: "https://softtask.com.bd/software/erp-software",
    FEATURED: true,
    CLIENT: "SoftTask BD",
    DATE: "Jun 2024",
  },
  {
    ID: "sipbite",
    TITLE: "SipBite - Online Food Ordering Platform",
    DESCRIPTION:
      "A custom web application for online food ordering and delivery management, featuring an interactive menu, checkout system, and real-time order tracking.",
    TECHNOLOGIES: ["React", "TypeScript", "Tailwind CSS", "Vite", "Node.js"],
    CATEGORY: "Web Application",
    IMAGE: "/projects/retail-erp-dashboard.png",
    DEMO: "https://order.sipbite.be/",
    NO_DETAILS: true,
    FEATURED: false,
    CLIENT: "narekgalstya839",
    DATE: "2025",
  },
  {
    ID: "primepath",
    TITLE: "PrimePath Staffing Portal",
    DESCRIPTION:
      "A sleek, modern staffing and HR solutions platform connecting businesses with virtual assistant services, HR consulting, and process optimization.",
    TECHNOLOGIES: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
    ],
    CATEGORY: "Web Application",
    IMAGE: "/projects/erp-management.png",
    DEMO: "https://primepathstaff.com/",
    NO_DETAILS: true,
    FEATURED: false,
    CLIENT: "adam805",
    DATE: "2025",
  },
  {
    ID: "graftonflowers",
    TITLE: "Grafton Flowers Qatar",
    DESCRIPTION:
      "A premium floral e-commerce platform offering same-day delivery across Qatar for fresh flowers, luxury gifts, and customized cards.",
    TECHNOLOGIES: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
    ],
    CATEGORY: "E-Commerce",
    IMAGE: "/projects/nexshop_mockup.png",
    DEMO: "https://graftonflowersqatar.com/",
    NO_DETAILS: true,
    FEATURED: false,
    CLIENT: "monuaf",
    DATE: "2025",
  },
  {
    ID: "preped",
    TITLE: "Prep-Ed | Customized School Supply Boxes",
    DESCRIPTION:
      "A custom e-commerce solution for personalized, grade-specific school supply boxes built from official teacher lists to simplify back-to-school shopping.",
    TECHNOLOGIES: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Zustand",
    ],
    CATEGORY: "E-Commerce",
    IMAGE: "/projects/erp-management.png",
    DEMO: "https://prepedbyzooya.com/",
    NO_DETAILS: true,
    FEATURED: false,
    CLIENT: "zaharamashud",
    DATE: "2025",
  },
  {
    ID: "fastsales",
    TITLE: "Fast Sales Training Center",
    DESCRIPTION:
      "An automotive sales training platform providing specialized online courses, certifications, a job board, and resources for dealership professionals.",
    TECHNOLOGIES: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Express",
    ],
    CATEGORY: "EdTech",
    IMAGE: "/projects/erp-resolve.png",
    DEMO: "https://fastsalestrainingcenter.com/",
    NO_DETAILS: true,
    FEATURED: false,
    CLIENT: "Elvis6778",
    DATE: "2025",
  },
  {
    ID: "careersprint",
    TITLE: "CareerSprint - Find your next role",
    DESCRIPTION:
      "An AI-powered job board and recruitment portal tailored for the GCC region, featuring resume parsing, smart matching algorithms, and Saudi/Emirati nationalization filters.",
    TECHNOLOGIES: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AI Matching",
    ],
    CATEGORY: "Recruitment Portal",
    IMAGE: "/projects/retail-erp-dashboard.png",
    DEMO: "https://career-sprint.com/",
    NO_DETAILS: true,
    FEATURED: false,
    CLIENT: "mrmayed4",
    DATE: "2025",
  },
];

export function getProjectById(id: string): IProjectData | undefined {
  return projectsData.find((project) => project.ID === id);
}
