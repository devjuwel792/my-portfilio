"use client";

import { ParticleBackground } from "@/components/ParticleBackground";
import { AboutMe } from "@/components/sections/AboutMe";
import { Blogs } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Project";
import { Skills } from "@/components/sections/Skills";
import useMobileDetection from "@/hooks/use-mobile";

export default function Home() {
  const isMobileScreen = useMobileDetection();
  return (
    <div className="">
      {!isMobileScreen && <ParticleBackground />}

      <main className="px-4 pb-8 overflow-hidden">
        <Hero
          data={{
            NAME: "Juwel Rana",
            AGE: 25,
            PRONOUN: "he/him",
            HEADLINE: "Full Stack Web Developer",
            RESUME: "https://example.com/resume.pdf",
            EMAIL: "developerjuwel792@gmail.com",
            GITHUB: "https://github.com/devjuwel792",
            LINKEDIN: "https://linkedin.com/in/dev-juwel",
            PHONE: "+8801314204643",
            PHONE_ALT: "+8801314204643",
            ADDRESS: "Dhaka, Bangladesh",
          }}
        />
        <AboutMe
          data={{
            INTRO: `I'm a passionate <strong>Full Stack Web Developer</strong> with<strong> 2+ years of experience </strong> in building functional, user-friendly web applications. I specialize in <strong>Express.js</strong>, <strong>React.js</strong>, <strong>Next.js</strong>, <strong>.NET Core</strong>, <strong>ASP.NET Core</strong>, and <strong>PostgreSQL</strong>, with a strong foundation in both frontend and backend technologies. I enjoy creating seamless user experiences and efficient server-side solutions, and I'm always eager to learn new technologies and take on challenging projects.`,
            EXPERTISE:
              "Frontend: React.js, Next.js, JavaScript, TypeScript, Tailwind CSS, HTML5, CSS3. Backend: C#, ASP.NET Core, Node.js, Express.js, REST API",
          }}
        />
        <Experience
          data={{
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
                  TECH_STACK: [
                    "C#",
                    "ASP.NET Core",
                    "React.js",
                    "TypeScript",
                    "SQL",
                  ],
                },
              ],
            },
          }}
        />
        <Projects
          data={[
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
                // "Prisma/TypeORM",
                "TypeScript",
                "ApexCharts",
              ],
              CATEGORY: "Full-Stack ERP / Business Management",
              IMAGE: "/projects/erp-management.png",
              GITHUB: "https://github.com/your-username/erp-solution-bd",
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
          ]}
        />
        <Education
          data={{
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
          }}
        />
        <Blogs
          data={{
            "Certified ASP.NET Core Developer - Tachsoft Ltd": {
              TYPE: "certification",
              DATE: "2023",
              DESCRIPTION:
                "Certified ASP.NET Core Developer demonstrating expertise in building modern web applications using .NET Core framework.",
              FEATURED: true,
            },
          }}
        />
        <Skills
          data={{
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
          }}
        />
        <Contact
          data={{
            me: {
              CONTACT: "Md. Juwel Rana",
              EMAIL: "developerjuwel792@gmail.com",
              LINKEDIN: "https://linkedin.com/in/dev-juwel",
              GITHUB: "https://github.com/devjuwel792",
              RESUME: "https://example.com/resume.pdf",
              WHATSAPP: "+8801314204643",
            },
          }}
        />
      </main>
    </div>
  );
}
