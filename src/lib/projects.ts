import { StaticImageData } from "next/image";

export interface IProjectFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface IProjectMetric {
  value: string;
  label: string;
  description: string;
}

export interface IClientFeedback {
  quote: string;
  name: string;
  role: string;
  avatar?: string;
}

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
  
  // Dynamic details page fields
  SUBTITLE?: string;
  CLIENT?: string;
  DATE?: string;
  DURATION?: string;
  STATUS?: string;
  MOCKUP_IMAGE?: string;
  KEY_FEATURES_LIST?: IProjectFeature[];
  RESULTS_METRICS?: IProjectMetric[];
  CLIENT_FEEDBACK?: IClientFeedback;
  PREV_PROJECT?: { ID: string; TITLE: string };
  NEXT_PROJECT?: { ID: string; TITLE: string };
  GALLERY?: string[];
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
    CLIENT: "Sakeena Institute",
    DATE: "Aug 2024",
    DURATION: "2 Months",
    STATUS: "Completed",
    KEY_FEATURES_LIST: [
      { title: "Course Catalog", description: "Interactive listing of Islamic psychology courses.", iconName: "book-open" },
      { title: "Instructor Profiles", description: "Dedicated spaces showing scholars' and teachers' backgrounds.", iconName: "users" },
      { title: "Inquiry System", description: "Structured contact and enrollment questionnaires.", iconName: "mail" },
      { title: "SEO Ready", description: "Search engine friendly structure to reach broader audiences.", iconName: "search" }
    ],
    RESULTS_METRICS: [
      { value: "20K+", label: "Monthly Visits", description: "Significant increase in engagement after migrating to the new Next.js site." },
      { value: "4.8/5", label: "Student Rating", description: "Highly positive feedback on user interface and readability." }
    ],
    PREV_PROJECT: { ID: "portfolio-website", TITLE: "Portfolio Website - Personal Branding" },
    NEXT_PROJECT: { ID: "02", TITLE: "Centralized Inventory & Sales" }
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
    CLIENT: "ERP Solution BD",
    DATE: "Nov 2024",
    DURATION: "4 Months",
    STATUS: "Completed",
    KEY_FEATURES_LIST: [
      { title: "Product Attributes", description: "Detailed catalogs with categories, attributes, and brand matrices.", iconName: "database" },
      { title: "Purchase Lifecycle", description: "Seamless workflows from initial supplier quotation to returns.", iconName: "shopping-bag" },
      { title: "Visual Analytics", description: "Advanced charts showing revenues, store hits, and distributions.", iconName: "bar-chart-2" }
    ],
    RESULTS_METRICS: [
      { value: "40%", label: "Time Saved", description: "Automated replenishment workflows reduced manual entry significantly." },
      { value: "10K+", label: "Products Managed", description: "Smooth search indexing even with complex relational product assets." }
    ],
    PREV_PROJECT: { ID: "01", TITLE: "Sakeena Institute Website" },
    NEXT_PROJECT: { ID: "03", TITLE: "ERP RESOLVE Software" }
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
    CLIENT: "SoftTask BD",
    DATE: "Jun 2024",
    DURATION: "6 Months",
    STATUS: "Completed",
    KEY_FEATURES_LIST: [
      { title: "Financial Ledger", description: "Highly reliable accounting with automated sheet balancing.", iconName: "shield-check" },
      { title: "POS & Billing", description: "Point of sale terminals with offline cache and sync.", iconName: "smartphone" },
      { title: "Role Management", description: "Granular administrative privileges and security policies.", iconName: "users" }
    ],
    RESULTS_METRICS: [
      { value: "99.9%", label: "Sync Accuracy", description: "Flawless database consistency across multi-branch synchronization." },
      { value: "50+", label: "Corporate Clients", description: "Deployed successfully for enterprise operations management." }
    ],
    PREV_PROJECT: { ID: "02", TITLE: "Centralized Inventory & Sales" },
    NEXT_PROJECT: { ID: "04", TITLE: "Retail ERP Dashboard System" }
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
    CLIENT: "Retail Brand Ltd",
    DATE: "Feb 2024",
    DURATION: "5 Months",
    STATUS: "Completed",
    RESULTS_METRICS: [
      { value: "1.2s", label: "Query Speedup", description: "Re-indexed transactional query responses by optimizing backend logic." },
      { value: "100%", label: "Secure APIs", description: "Robust authentication and token encryption." }
    ],
    PREV_PROJECT: { ID: "03", TITLE: "ERP RESOLVE Software" },
    NEXT_PROJECT: { ID: "nexshop", TITLE: "NexShop E-Commerce Platform" }
  },
  {
    ID: "nexshop",
    TITLE: "NexShop E-Commerce Platform",
    SUBTITLE: "FEATURED PROJECT",
    DESCRIPTION: "A modern, high-performance e-commerce platform built with ASP.NET Core & Next.js. It delivers a seamless shopping experience with real-time analytics, secure payments, and powerful admin management.",
    LONG_DESCRIPTION: "NexShop is a full-featured e-commerce platform designed to provide a smooth and secure shopping experience. The platform includes a modern storefront, advanced product search, real-time inventory management, secure checkout, and an intuitive admin dashboard. It is built with performance, scalability, and SEO in mind to ensure the best user experience and business growth.",
    CATEGORY: "E-Commerce",
    CLIENT: "NexShop LTD",
    DATE: "Dec 2024",
    DURATION: "3 Months",
    STATUS: "Completed",
    IMAGE: "/projects/nexshop_mockup.png",
    MOCKUP_IMAGE: "/projects/nexshop_mockup.png",
    GITHUB: "https://github.com/devjuwel792/nexshop-ecommerce",
    DEMO: "https://nexshop-demo.vercel.app/",
    FEATURED: true,
    TECHNOLOGIES: [
      "ASP.NET Core",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "SQL Server",
      "Redis",
      "Stripe"
    ],
    FEATURES: [
      "Product Management: Add, update, and manage products easily with advanced options.",
      "Secure Payments: Integrated with Stripe & SSL for safe transactions.",
      "Order Tracking: Real-time order tracking and updates.",
      "Advanced Search: AI-powered search with filters, suggestions & categories.",
      "Admin Dashboard: Analytics, reports, and real-time business insights.",
      "Responsive Design: Fully responsive and optimized for all devices."
    ],
    KEY_FEATURES_LIST: [
      {
        title: "Product Management",
        description: "Add, update, and manage products easily with advanced options.",
        iconName: "shopping-bag"
      },
      {
        title: "Secure Payments",
        description: "Integrated with Stripe & SSL for safe transactions.",
        iconName: "shield-check"
      },
      {
        title: "Order Tracking",
        description: "Real-time order tracking and updates.",
        iconName: "activity"
      },
      {
        title: "Advanced Search",
        description: "AI-powered search with filters, suggestions & categories.",
        iconName: "search"
      },
      {
        title: "Admin Dashboard",
        description: "Analytics, reports, and real-time business insights.",
        iconName: "bar-chart-2"
      },
      {
        title: "Responsive Design",
        description: "Fully responsive and optimized for all devices.",
        iconName: "smartphone"
      }
    ],
    RESULTS_METRICS: [
      { value: "150K+", label: "Total Users", description: "The platform has significantly improved user engagement and business efficiency." },
      { value: "35%", label: "Increase in Sales", description: "Sales increased by 35% within the first 3 months of launch." },
      { value: "99.9%", label: "Uptime", description: "Highly resilient cloud infrastructure ensuring uninterrupted customer access and operations." },
      { value: "50%", label: "Faster Performance", description: "Sub-second response times through Edge caching and optimized database queries." }
    ],
    CLIENT_FEEDBACK: {
      quote: "Juwel and his team delivered an outstanding e-commerce platform that exceeded our expectations. The performance, UI/UX, and code quality are top-notch!",
      name: "John Smith",
      role: "CEO, NexShop LTD",
      avatar: "/projects/feedback-client.png"
    },
    PREV_PROJECT: { ID: "taskflow", TITLE: "TaskFlow - Project Management Tool" },
    NEXT_PROJECT: { ID: "portfolio-website", TITLE: "Portfolio Website - Personal Branding" },
    GALLERY: [
      "/projects/nexshop_mockup.png",
      "/projects/sakeena.png",
      "/projects/erp-management.png",
      "/projects/erp-resolve.png",
      "/projects/retail-erp-dashboard.png"
    ]
  },
  {
    ID: "taskflow",
    TITLE: "TaskFlow - Project Management Tool",
    DESCRIPTION: "An intuitive project management tool for modern teams, helping them plan, collaborate, and track progress.",
    LONG_DESCRIPTION: "TaskFlow is a collaborative project management workspace designed to help remote teams execute tasks efficiently. It features kanban boards, real-time activity feeds, task nesting, time tracking, and customizable dashboards. Built with Next.js, Tailwind CSS, and Node.js.",
    CATEGORY: "Productivity",
    IMAGE: "/projects/erp-management.png",
    FEATURED: false,
    TECHNOLOGIES: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB"],
    FEATURES: ["Kanban board view", "Time tracking", "Collaboration features"],
    CLIENT: "TaskFlow Inc",
    DATE: "Jan 2024",
    DURATION: "4 Months",
    STATUS: "Completed",
    PREV_PROJECT: { ID: "nexshop", TITLE: "NexShop E-Commerce Platform" },
    NEXT_PROJECT: { ID: "portfolio-website", TITLE: "Portfolio Website" }
  },
  {
    ID: "portfolio-website",
    TITLE: "Portfolio Website - Personal Branding",
    DESCRIPTION: "A premium personal branding website showcasing developer expertise, selected works, and achievements.",
    LONG_DESCRIPTION: "A state-of-the-art personal developer portfolio featuring elegant glassmorphism, responsive sidebar layout, interactive particles, smooth Framer Motion animations, and dark modes. Built with Next.js 16, Tailwind CSS v4, and React 19.",
    CATEGORY: "Web Development",
    IMAGE: "/projects/sakeena.png",
    FEATURED: false,
    TECHNOLOGIES: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "TypeScript"],
    FEATURES: ["Stunning dark design", "Responsive sidebar navigation", "Interactive components"],
    CLIENT: "Personal Project",
    DATE: "Ongoing",
    DURATION: "1 Month",
    STATUS: "Completed",
    PREV_PROJECT: { ID: "taskflow", TITLE: "TaskFlow - Project Management Tool" },
    NEXT_PROJECT: { ID: "01", TITLE: "Sakeena Institute Website" }
  }
];

export function getProjectById(id: string): IProjectData | undefined {
  return projectsData.find((project) => project.ID === id);
}
