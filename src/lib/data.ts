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

export const heroData = {
  NAME: "Juwel Rana",
  AGE: 25,
  PRONOUN: "he/him",
  HEADLINE: "Full Stack Web Developer",
  RESUME:
    "https://github.com/devjuwel792/my-portfolio/raw/main/public/resume.pdf",
  EMAIL: "developerjuwel792@gmail.com",
  GITHUB: "https://github.com/devjuwel792",
  LINKEDIN: "https://linkedin.com/in/dev-juwel",
  PHONE: "+8801314204643",
  PHONE_ALT: "+8801314204643",
  ADDRESS: "Dhaka, Bangladesh",
};

export const aboutData = {
  INTRO: `I'm a passionate <strong>Full Stack Web Developer</strong> with<strong> 2+ years of experience </strong> in building functional, user-friendly web applications. I specialize in <strong>Express.js</strong>, <strong>React.js</strong>, <strong>Next.js</strong>, <strong>.NET Core</strong>, <strong>ASP.NET Core</strong>, and <strong>PostgreSQL</strong>, with a strong foundation in both frontend and backend technologies. I enjoy creating seamless user experiences and efficient server-side solutions, and I'm always eager to learn new technologies and take on challenging projects.`,
  EXPERTISE:
    "Frontend: React.js, Next.js, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3. Backend: C#, ASP.NET Core, Node.js, Express.js, REST API",
};

export const experienceData = {
  "Join Venture AI": {
    WEBSITE: "https://joinventureai.com/",
    ROLES: [
      {
        POSITION: "Frontend Developer",
        LOCATION: "Dhaka, Bangladesh",
        DURATION: "Sep 2025 – Present",
        DESCRIPTION: [
          "Built responsive, user-friendly interfaces using modern UI practices",
          "Developed and maintained frontend for course selling and e-commerce websites",
          "Implemented course listings, product pages, cart, and checkout flows",
          "Integrated REST APIs for dynamic data (courses, products, users, orders)",
          "Created reusable components to improve development efficiency",
          "Worked on authentication pages (login/signup) and dashboard",
          "Collaborated with backend team to implement new features",
          "Fixed bugs and optimized performance for better user experience",
        ],
        TECH_STACK: [
          "React",
          "Next.js",
          "Tailwind CSS",
          "REST APIs",
          "TypeScript",
        ],
      },
    ],
  },
  "Starsoft Ltd": {
    WEBSITE: "https://starsoft-bd.com/",
    ROLES: [
      {
        POSITION: "Full Stack Web Developer",
        LOCATION: "Dhaka, Bangladesh",
        DURATION: "January 2025 – September 2025",
        DESCRIPTION: [
          "Created sophisticated Point of Sale (POS) and e-commerce software with React.js for dynamic, responsive front-end interfaces and .NET Core for back-end API development",
          "Used ASP.NET Core to design and implement RESTful APIs that support real-time transaction processing and are integrated with PostgreSQL for effective data management",
          "Improved user experience through the use of React.js with Tailwind CSS and React Query, which resulted in a 35% increase in POS system application responsiveness",
          "Worked with cross-functional teams to integrate inventory management systems and third-party payment gateways",
        ],
        TECH_STACK: [
          "React.js",
          ".NET Core",
          "ASP.NET Core",
          "PostgreSQL",
          "Tailwind CSS",
          "React Query",
        ],
      },
    ],
  },
  SoftTask: {
    WEBSITE: "https://softtask.com.bd",
    ROLES: [
      {
        POSITION: "Full Stack Web Developer",
        LOCATION: "Dhaka, Bangladesh",
        DURATION: "February 2024 – December 2024",
        DESCRIPTION: [
          "Used C#, ASP.NET Core, and React.js to develop and maintain web applications with an emphasis on performance and scalability",
          "Closely collaborated with product managers and designers to provide enterprise and hospitality applications with dependable back-end solutions and user-friendly interfaces",
        ],
        TECH_STACK: ["C#", "ASP.NET Core", "React.js", "TypeScript", "SQL"],
      },
    ],
  },
};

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
    GITHUB: "",
    DEMO: "",
    FEATURED: false,
  },
];

export const educationData = {
  "Northern University Bangladesh": {
    DEGREE: "Bachelor of Science in Computer Science and Engineering",
    LOCATION: "Dhaka, Bangladesh",
    DURATION: "2025 – Present",
    GRADE: "Ongoing",
    ACHIEVEMENTS: [
      "Pursuing a degree with a focus on software development",
      "Database management and web technologies",
      "Learning AI fundamentals",
    ],
  },
  "Dinajpur Polytechnic Institute": {
    DEGREE: "Diploma in Engineering (Computer Technology)",
    LOCATION: "Dinajpur, Bangladesh",
    DURATION: "2019 – 2023",
    GRADE: "3.80 out of 4.00",
    ACHIEVEMENTS: [
      "Completed diploma in Computer Technology",
      "Focused on programming and software development",
    ],
  },
};

export const blogsData = {
  "Certified ASP.NET Core Developer - Tachsoft Ltd": {
    TYPE: "certification",
    DATE: "2023",
    DESCRIPTION:
      "Certified ASP.NET Core Developer demonstrating expertise in building modern web applications using .NET Core framework.",
    FEATURED: true,
  },
};

export const skillsData = {
  "Front-End Development": [
    "JavaScript (ES6)",
    "TypeScript",
    "React.js",
    "Next.js",
    "Bootstrap",
    "Tailwind CSS",
    "Sass",
    "React Redux Toolkit",
    "Context API",
  ],
  "Back-End Development": [
    "Node.js",
    "C#",
    "Express",
    "Prisma",
    "ASP.NET Core",
    "Entity Framework Core",
    "RESTful APIs",
  ],
  "Database Management": ["PostgreSQL", "MongoDB"],
  "Version Control": ["Git", "GitHub", "GitLab"],
};

export const productsData: IProjectData[] = [
  {
    ID: "01",
    TITLE: "ERP RESOLVE Enterprise Software",
    DESCRIPTION:
      "Comprehensive ERP solution for business operations management",
    LONG_DESCRIPTION:
      "Full-featured enterprise resource planning system for Trading, Corporate, Construction, and Engineering firms. Supports complete workflow from procurement to reporting with modules for Finance, Inventory, HR, Sales, POS, and more.",
    FEATURES: [
      "Complete procurement to reporting workflow",
      "Advanced inventory & logistics management",
      "Integrated finance & accounting system",
      "Multi-branch and multi-user support",
      "Offline & online operation",
      "Role-based access control",
    ],
    TECHNOLOGIES: [
      "ASP.NET Core",
      "React.js",
      "SQL Server",
      "Redux",
      "Material UI",
    ],
    CATEGORY: "Enterprise Software",
    IMAGE: "/projects/erp-resolve.png",
    GITHUB: "https://github.com/devjuwel792/erp-resolve",
    DEMO: "https://softtask.com.bd/software/erp-software",
    FEATURED: true,
  },
  {
    ID: "02",
    TITLE: "Retail ERP Dashboard",
    DESCRIPTION: "Retail management system with real-time business insights",
    LONG_DESCRIPTION:
      "Retail ERP dashboard for managing sales, purchases, inventory, and financial operations. Features real-time dashboards, transaction tracking, and scalable API architecture.",
    FEATURES: [
      "Real-time business insights dashboard",
      "Sales and purchase management",
      "Inventory and stock tracking",
      "Customer & supplier management",
      "Cash flow monitoring",
      "PostgreSQL integration",
    ],
    TECHNOLOGIES: [
      "ASP.NET Core",
      "PostgreSQL",
      "Flutter",
      "REST API",
      "JWT Auth",
    ],
    CATEGORY: "Retail Software",
    IMAGE: "/projects/retail-erp-dashboard.png",
    GITHUB: "",
    DEMO: "",
    FEATURED: true,
  },
  {
    ID: "03",
    TITLE: "Centralized Inventory System",
    DESCRIPTION: "Multi-channel sales and inventory management platform",
    LONG_DESCRIPTION:
      "PERN stack solution for enterprise inventory control, supplier management, and sales tracking with advanced analytics and visualizations.",
    FEATURES: [
      "End-to-end product lifecycle management",
      "Purchase lifecycle automation",
      "Real-time inventory alerts",
      "Advanced revenue analytics",
      "Multi-vendor tracking",
      "Geographic sales insights",
    ],
    TECHNOLOGIES: [
      "React.js",
      "Next.js",
      "Express.js",
      "PostgreSQL",
      "ApexCharts",
    ],
    CATEGORY: "Inventory Management",
    IMAGE: "/projects/erp-management.png",
    GITHUB: "https://github.com/devjuwel792/erp-solution-bd",
    DEMO: "https://erp-solution-bd.vercel.app/dashboard",
    FEATURED: true,
  },
  {
    ID: "04",
    TITLE: "Sakeena LMS Platform",
    DESCRIPTION:
      "Educational platform for course management and online learning",
    LONG_DESCRIPTION:
      "Modern learning management system with course listings, instructor profiles, and enrollment features. Built for optimal performance and SEO.",
    FEATURES: [
      "Responsive course catalog",
      "Instructor management",
      "Enrollment workflows",
      "SEO optimized pages",
      "Fast loading performance",
      "Vercel deployment",
    ],
    TECHNOLOGIES: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "RTK Query",
    ],
    CATEGORY: "EdTech Software",
    IMAGE: "/projects/sakeena.png",
    GITHUB: "https://github.com/devjuwel792/sakeena-institute",
    DEMO: "https://sakeena-institute.vercel.app/",
    FEATURED: true,
  },
];

export const blogsData = {
  "Certified ASP.NET Core Developer - Tachsoft Ltd": {
    TYPE: "certification",
    DATE: "2023",
    DESCRIPTION:
      "Certified ASP.NET Core Developer demonstrating expertise in building modern web applications using .NET Core framework.",
    FEATURED: true,
  },
} as const;

export const contactData = {
  me: {
    CONTACT: "Md. Juwel Rana",
    EMAIL: "developerjuwel792@gmail.com",
    LINKEDIN: "https://linkedin.com/in/dev-juwel",
    GITHUB: "https://github.com/devjuwel792",
    RESUME: "https://example.com/resume.pdf",
    WHATSAPP: "+8801314204643",
  },
};
