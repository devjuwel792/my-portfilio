"use client";

import { AnimatedBackground } from "@/components/Animation/AnimatedBackground";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { CursorTracker } from "@/components/CursorTracker";
import GridPattern from "@/components/GridPattern";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AboutMe } from "@/components/sections/AboutMe";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/navbar";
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
        </main>
      </div>
    </div>
  );
}
