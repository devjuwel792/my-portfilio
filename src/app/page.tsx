"use client";

import GridPattern from "@/components/GridPattern";
import { AboutMe } from "@/components/sections/AboutMe";
import { Blogs } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Project";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <div className="">
      <GridPattern
        height={30}
        y={-1}
        className="mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"
      />

      <main className="px-4 pb-8 overflow-hidden">
        <Hero
          data={{
            NAME: "Md. Juwel Rana",
            AGE: 25,
            PRONOUN: "he/him",
            HEADLINE: "Full Stack Developer",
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
            INTRO:
              "I am a passionate full-stack developer with expertise in building scalable web applications. With a strong foundation in both frontend and backend technologies, I enjoy creating seamless user experiences and efficient server-side solutions.",
            EXPERTISE:
              "My skill set includes React, Node.js, Express, MongoDB, and more. I am always eager to learn new technologies and take on challenging projects that allow me to grow as a developer.",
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
              ID: "02",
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
              ID: "03",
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
          ]}
        />
        <Education
          data={{
            "University of Dhaka": {
              DEGREE: "Bachelor of Science in Computer Science",
              LOCATION: "Dhaka, Bangladesh",
              DURATION: "2018 - 2022",
              GRADE: "3.85/4.0",
              ACHIEVEMENTS: [
                "Dean's List for Academic Excellence",
                "Best Project Award in Software Engineering",
                "Competed in National Programming Contest",
                "Published research paper on Web Technologies",
              ],
              EXTRA_CURRICULARS: [
                "President of Computer Science Club",
                "Volunteer at Tech Education Initiative",
              ],
            },
            "Online Learning Platforms": {
              DEGREE: "Full Stack Web Development Certification",
              LOCATION: "Online",
              DURATION: "2021 - 2022",
              GRADE: "A+",
              ACHIEVEMENTS: [
                "Completed advanced React and Node.js courses",
                "Built 5+ production-ready projects",
                "Earned AWS Certified Cloud Practitioner",
              ],
              EXTRA_CURRICULARS: [
                "Active member of developer community",
                "Contributed to open-source projects",
              ],
            },
            "Institute of Technology": {
              DEGREE: "Data Structures & Algorithms Specialization",
              LOCATION: "Certificate Program",
              DURATION: "2020 - 2021",
              GRADE: "A",
              ACHIEVEMENTS: [
                "Mastered advanced DSA concepts",
                "Solved 150+ LeetCode problems",
                "Ranked in top 5% of the program",
              ],
            },
          }}
        />
        <Blogs
          data={{
            "Google Cloud Certified - Professional Cloud Architect": {
              TYPE: "certification",
              DATE: "Mar 2023",
              LINK: "https://www.credly.com/badges/12345678",
              DESCRIPTION:
                "Achieved Google Cloud Professional Cloud Architect certification demonstrating expertise in designing and managing scalable cloud solutions.",
              FEATURED: true,
            },
            "Coursera Machine Learning Specialization": {
              TYPE: "specialization",
              DATE: "Jun 2022",
              DESCRIPTION:
                "Completed the Machine Learning specialization by Stanford University covering regression, classification, and neural networks.",
              COURSES: [
                {
                  NAME: "Supervised Machine Learning: Regression and Classification",
                  LINK: "https://www.coursera.org/learn/machine-learning",
                },
                {
                  NAME: "Neural Networks and Deep Learning",
                  LINK: "https://www.coursera.org/learn/neural-networks-deep-learning",
                },
              ],
              FEATURED: false,
            },
            "Hackathon Winner - XYZ Hack 2021": {
              TYPE: "award",
              DATE: "Nov 2021",
              DESCRIPTION:
                "Lead developer on a team that won first place at XYZ Hackathon for building an AI-based scheduling app.",
              FEATURED: true,
            },
          }}
        />
        <Skills
          data={{
            "Programming Languages": [
              "JavaScript",
              "TypeScript",
              "Python",
              "Java",
            ],
            "Frameworks & Libraries": [
              "React",
              "Next.js",
              "Node.js",
              "Express",
              "Tailwind CSS",
            ],
            Databases: ["MongoDB", "PostgreSQL", "MySQL"],
            "Tools & Platforms": ["Git", "Docker", "AWS", "VS Code"],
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
