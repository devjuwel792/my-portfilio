"use client";

import { AnimatedBackground } from "@/components/Animation/AnimatedBackground";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { CursorTracker } from "@/components/CursorTracker";
import GridPattern from "@/components/GridPattern";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AboutMe } from "@/components/sections/AboutMe";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/navbar";
import { Projects } from "@/components/sections/Project";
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
        <main className="px-4 pb-8">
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
        </main>
      </div>
    </div>
  );
}
