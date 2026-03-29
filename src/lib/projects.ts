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
    GITHUB: "https://github.com/devjuwel792/sakeena-institute",
    DEMO: "https://sakeena-institute.vercel.app/",
    FEATURED: true,
  },
  {
    ID: "02",
    TITLE: "Centralized Inventory & Multi-Channel Sales System",
    DESCRIPTION:
      "A full-stack ERP solution for managing complex product lifecycles, automated purchasing, and real-time sales analytics.",
    LONG_DESCRIPTION:
      "A high-performance PERN stack (PostgreSQL, Express, React, Node.js) application designed for enterprise-level business management. It features a sophisticated inventory control system, supplier procurement workflows, and detailed sales tracking. The system leverages PostgreSQL for robust data integrity and Express.js for a scalable API architecture, providing real-time insights into revenue, stock levels, and vendor performance.",
    FEATURES: [
      "End-to-End Product Management (Categories, Brands, Attributes, Units)",
      "Complete Purchase Lifecycle (Suppliers, Quotations, & Returns Management)",
      "Full-Scale Sales & Revenue Tracking (Invoicing, Sales Returns)",
      "Real-time Inventory Monitoring with Stock-out Alerts",
      "Centralized Media Manager for Product Assets",
      "Advanced Data Visualization (Revenue, Earnings, & Refund Analytics)",
      "Geographic Sales Distribution & Store Visit Insights",
      "Multi-Vendor Performance & Customer Review Tracking",
    ],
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
    DEMO: "https://erp-solution-bd.vercel.app/dashboard",
    FEATURED: true,
  },
  {
    ID: "03",
    TITLE: "ERP RESOLVE Software",
    DESCRIPTION:
      "A comprehensive enterprise ERP solution for managing business operations across finance, procurement, inventory, sales, and more.",
    LONG_DESCRIPTION:
      "ERP RESOLVE is a full-featured enterprise resource planning system designed for Trading, Corporate, Construction, and Engineering firms. The system supports both online and offline operations and covers end-to-end business workflows starting from procurement to reporting. It includes advanced modules like Finance, Inventory Logistics, Manufacturing, Project Management, HR & Payroll, Sales & Distribution, POS, and Billing. Built with a scalable architecture, the platform ensures real-time data synchronization, efficient transaction handling, and complete business process automation.",
    FEATURES: [
      "Complete Procurement to Reporting workflow",
      "Advanced Inventory & Logistics management",
      "Integrated Finance & Accounting system",
      "Sales & Distribution with quotation and returns",
      "Manufacturing with raw material tracking",
      "Project Management with billing and work orders",
      "HR & Payroll with salary and expense management",
      "Point of Sale (POS) system for retail operations",
      "Detailed reporting (Balance Sheet, Profit/Loss, Ledger, etc.)",
      "Multi-branch and multi-user management",
      "Offline & Online system support",
      "Role-based authentication and authorization",
    ],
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
  },
  {
    ID: "04",
    TITLE: "Retail ERP Dashboard System (Backend Contribution)",
    DESCRIPTION:
      "A retail ERP dashboard system where I contributed as a backend developer, focusing on API development, bug fixing, and feature enhancements.",
    LONG_DESCRIPTION:
      "This project is a retail ERP dashboard system designed to manage sales, purchases, inventory, and financial operations for a store environment. I worked as a backend developer using ASP.NET Core Web API and PostgreSQL. My responsibilities included developing and optimizing APIs, fixing critical bugs, improving performance, and adding new features based on business requirements. The system integrates with a Flutter-based frontend UI and supports real-time business insights through dashboards, reports, and transaction tracking.",
    FEATURES: [
      "Dashboard with real-time business insights",
      "Sales and Purchase management system",
      "Inventory and stock tracking",
      "Cash flow monitoring (Cash In / Cash Out)",
      "Customer and supplier management",
      "Backend API optimization and bug fixing",
      "New feature implementation based on requirements",
      "PostgreSQL database integration",
      "Secure and scalable API architecture",
    ],
    TECHNOLOGIES: [
      "ASP.NET Core Web API",
      "PostgreSQL",
      "Flutter (Frontend Integration)",
      "REST API",
      "JWT Authentication",
    ],
    CATEGORY: "Enterprise / Retail ERP System",
    IMAGE: "/projects/retail-erp-dashboard.png",
    GITHUB: "https://github.com/devjuwel792/retail-erp",
    DEMO: "https://retail-erp-demo.example.com",
    FEATURED: false,
  },
];

export function getProjectById(id: string): IProjectData | undefined {
  return projectsData.find((project) => project.ID === id);
}
