export interface IProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface IProjectStat {
  value: string;
  label: string;
}

export interface IProjectTestimonial {
  quote: string;
  author: string;
  role: string;
}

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
  FEATURES?: string[] | IProjectFeature[];
  NO_DETAILS?: boolean;
  DURATION?: string;
  GALLERY?: string[];
  STATS?: IProjectStat[];
  TESTIMONIAL?: IProjectTestimonial;
  STATUS?: string;
}

export const projectsData: IProjectData[] = [
  {
    ID: "01",
    TITLE: "Sakeena Institute Website",
    DESCRIPTION:
      "A modern educational platform for Islamic psychology and online courses",
    LONG_DESCRIPTION:
      "Sakeena Institute is a full-featured educational platform designed for Islamic psychology and online learning. The platform includes a modern course catalog, instructor profiles, enrollment workflows, and an intuitive student dashboard.\n\nIt is built with performance, scalability, and SEO in mind to ensure the best user experience and organic growth.",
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
    DURATION: "2 Months",
    STATUS: "Completed",
    FEATURES: [
      {
        icon: "BookOpen",
        title: "Course Management",
        description: "Browse, enroll, and track courses easily with a clean, intuitive course catalog.",
      },
      {
        icon: "Search",
        title: "Advanced Search",
        description: "AI-powered search with filters by topic, instructor, and difficulty level.",
      },
      {
        icon: "Shield",
        title: "Secure Authentication",
        description: "Role-based access for students, instructors, and admins with JWT-based auth.",
      },
      {
        icon: "LayoutDashboard",
        title: "Student Dashboard",
        description: "Progress tracking, certificate downloads, and personalized learning paths.",
      },
      {
        icon: "Globe",
        title: "SEO Optimized",
        description: "Server-side rendered pages with structured data for maximum discoverability.",
      },
      {
        icon: "Smartphone",
        title: "Responsive Design",
        description: "Fully responsive and optimized for all devices and screen sizes.",
      },
    ],
    GALLERY: [
      "/projects/sakeena.png",
      "/projects/sakeena.png",
      "/projects/sakeena.png",
    ],
    STATS: [
      { value: "5K+", label: "Active Students" },
      { value: "40+", label: "Online Courses" },
      { value: "99.9%", label: "Uptime" },
      { value: "2x", label: "Faster Load Times" },
    ],
    TESTIMONIAL: {
      quote: "Juwel delivered an outstanding educational platform that exceeded our expectations. The performance, UI/UX, and code quality are top-notch!",
      author: "Zahraa Hassane",
      role: "Founder, Sakeena Institute",
    },
  },
  {
    ID: "02",
    TITLE: "Centralized Inventory & Multi-Channel Sales System",
    DESCRIPTION:
      "A full-stack ERP solution for managing complex product lifecycles, automated purchasing, and real-time sales analytics.",
    LONG_DESCRIPTION:
      "A comprehensive ERP solution built to manage complex product lifecycles, automate purchasing workflows, and provide real-time sales analytics across multiple channels.\n\nThe platform includes end-to-end product lifecycle management, purchase automation, real-time inventory alerts, and advanced revenue analytics with interactive dashboards.",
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
    DURATION: "4 Months",
    STATUS: "Completed",
    FEATURES: [
      {
        icon: "Package",
        title: "Product Management",
        description: "Add, update, and manage products easily with advanced categorization options.",
      },
      {
        icon: "Search",
        title: "Advanced Search",
        description: "AI-powered search with filters, suggestions, and category-based browsing.",
      },
      {
        icon: "CreditCard",
        title: "Purchase Automation",
        description: "Automated purchase lifecycle from supplier quotes to order fulfillment.",
      },
      {
        icon: "BarChart3",
        title: "Revenue Analytics",
        description: "Interactive charts and dashboards for real-time sales and revenue insights.",
      },
      {
        icon: "Bell",
        title: "Inventory Alerts",
        description: "Real-time stock alerts and notifications for low inventory levels.",
      },
      {
        icon: "Smartphone",
        title: "Responsive Design",
        description: "Fully responsive and optimized for all devices and screen sizes.",
      },
    ],
    GALLERY: [
      "/projects/erp-management.png",
      "/projects/erp-management.png",
      "/projects/erp-management.png",
    ],
    STATS: [
      { value: "10K+", label: "Products Managed" },
      { value: "45%", label: "Efficiency Boost" },
      { value: "99.9%", label: "Uptime" },
      { value: "60%", label: "Faster Reporting" },
    ],
    TESTIMONIAL: {
      quote: "The ERP solution transformed our inventory management. Real-time analytics and automated purchasing saved us hours of manual work every week.",
      author: "ERP Solution BD",
      role: "CEO, ERP Solution BD",
    },
  },
  {
    ID: "03",
    TITLE: "ERP RESOLVE Software",
    DESCRIPTION:
      "A comprehensive enterprise ERP solution for managing business operations across finance, procurement, inventory, sales, and more.",
    LONG_DESCRIPTION:
      "ERP RESOLVE is a full-featured enterprise resource planning system designed for Trading, Corporate, Construction, and Engineering firms. It supports complete workflow from procurement to reporting.\n\nThe system includes modules for Finance, Inventory, HR, Sales, POS, and more — with multi-branch support, role-based access control, and offline/online operation capabilities.",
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
    FEATURES: [
      {
        icon: "Package",
        title: "Procurement System",
        description: "Complete procurement to reporting workflow with vendor management.",
      },
      {
        icon: "BarChart3",
        title: "Finance & Accounting",
        description: "Integrated finance module with ledgers, journals, and financial reports.",
      },
      {
        icon: "Shield",
        title: "Role-Based Access",
        description: "Multi-level role-based access control for secure operations.",
      },
      {
        icon: "LayoutDashboard",
        title: "Admin Dashboard",
        description: "Analytics, reports, and real-time business insights in one dashboard.",
      },
      {
        icon: "Warehouse",
        title: "Inventory Control",
        description: "Advanced inventory and logistics management with real-time tracking.",
      },
      {
        icon: "Smartphone",
        title: "Multi-Branch Support",
        description: "Multi-branch and multi-user support with offline/online operation.",
      },
    ],
    GALLERY: [
      "/projects/erp-resolve.png",
      "/projects/erp-resolve.png",
      "/projects/erp-resolve.png",
    ],
    STATS: [
      { value: "150K+", label: "Total Users" },
      { value: "35%", label: "Increase in Sales" },
      { value: "99.9%", label: "Uptime" },
      { value: "50%", label: "Faster Performance" },
    ],
    TESTIMONIAL: {
      quote: "Juwel and his team delivered an outstanding ERP platform that exceeded our expectations. The performance, UI/UX, and code quality are top-notch!",
      author: "SoftTask BD",
      role: "CEO, SoftTask Ltd",
    },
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
