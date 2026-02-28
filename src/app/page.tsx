"use client";

import { AnimatedBackground } from "@/components/Animation/AnimatedBackground";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { CursorTracker } from "@/components/CursorTracker";
import GridPattern from "@/components/GridPattern";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AboutMe } from "@/components/sections/AboutMe";
import { Blogs } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/navbar";
import { Projects } from "@/components/sections/Project";
import { Skills } from "@/components/sections/Skills";
import useMobileDetection from "@/hooks/use-mobile";

export default function Home() {
  const isMobileScreen = useMobileDetection();
  return (
    <div className="mx-auto px-4 pt-6 sm:pt-12 w-full lg:w-250  text-foreground min-h-screen relative">
      <div className="relative z-10">
        {!isMobileScreen && <ParticleBackground />}
        <AnimatedBackground />
        <FloatingShapes />
        <CursorTracker />
        <GridPattern
          height={30}
          y={-1}
          className="mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"
        />
        <Navbar />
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
              "Company A": {
                WEBSITE: "https://companya.com",
                ROLES: [
                  {
                    POSITION: "Software Engineer",
                    LOCATION: "Dhaka, Bangladesh",
                    DURATION: "Jan 2020 - Present",
                    DESCRIPTION: [
                      "Developed and maintained web applications using React and Node.js.",
                      "Collaborated with cross-functional teams to design and implement new features.",
                      "Optimized application performance, resulting in a 30% reduction in load times.",
                    ],
                    TECH_STACK: ["React", "Node.js", "Express", "MongoDB"],
                  },
                  {
                    POSITION: "Junior Developer",
                    LOCATION: "Dhaka, Bangladesh",
                    DURATION: "Jun 2018 - Dec 2019",
                    DESCRIPTION: [
                      "Assisted in the development of internal tools and applications.",
                      "Participated in code reviews and contributed to improving code quality.",
                      "Gained experience in full-stack development and agile methodologies.",
                    ],
                    TECH_STACK: ["JavaScript", "HTML", "CSS", "Git"],
                  },
                ],
              },
              "Company B": {
                WEBSITE: "https://companyb.com",
                ROLES: [
                  {
                    POSITION: "Intern",
                    LOCATION: "Dhaka, Bangladesh",
                    DURATION: "Jan 2018 - May 2018",
                    DESCRIPTION: [
                      "Worked on a project to automate data processing tasks.",
                      "Learned about software development lifecycle and best practices.",
                      "Contributed to the development of a web application using Python and Flask.",
                    ],
                    TECH_STACK: ["Python", "Flask", "SQL"],
                  },
                ],
              },
            }}
          />
          <Projects
            data={[
              {
                ID: "01",
                TITLE: "E-Commerce Platform",
                DESCRIPTION:
                  "A full-stack e-commerce solution with payment integration",
                LONG_DESCRIPTION:
                  "A complete e-commerce platform built with React and Node.js, featuring real-time inventory management, secure payment processing, and user authentication.",
                FEATURES: [
                  "Product catalog with advanced filtering",
                  "Shopping cart with checkout",
                  "Secure payment integration",
                  "User dashboard and order history",
                  "Admin panel for inventory management",
                ],
                TECHNOLOGIES: [
                  "React",
                  "Node.js",
                  "MongoDB",
                  "Stripe",
                  "Tailwind CSS",
                ],
                CATEGORY: "Web Application",
                IMAGE: "/globe.svg",
                GITHUB: "https://github.com/devjuwel792/ecommerce-platform",
                DEMO: "https://ecommerce-demo.example.com",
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
                DESCRIPTION:
                  "Real-time weather application with location services",
                LONG_DESCRIPTION:
                  "A weather dashboard application that provides real-time weather updates, forecasts, and location-based services using modern APIs.",
                FEATURES: [
                  "Real-time weather updates",
                  "7-day forecast",
                  "Location-based services",
                  "Multiple weather metrics",
                  "Responsive design",
                ],
                TECHNOLOGIES: [
                  "React",
                  "OpenWeather API",
                  "Axios",
                  "Tailwind CSS",
                ],
                CATEGORY: "Web Application",
                IMAGE: "/globe.svg",
                GITHUB: "https://github.com/devjuwel792/weather-app",
                FEATURED: false,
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
                WHATSAPP:"+8801314204643"
              },
            }}
          />
        </main>
      </div>
    </div>
  );
}
