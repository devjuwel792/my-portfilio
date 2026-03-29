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

import { heroData, aboutData, experienceData, projectsData, educationData, blogsData, skillsData, contactData } from "@/lib/data";

export default function Home() {
  const isMobileScreen = useMobileDetection();
  return (
    <div className="">
      {!isMobileScreen && <ParticleBackground />}

      <main className="px-4 pb-8 overflow-hidden">
        <Hero
          data={heroData}
        />
        <AboutMe
          data={aboutData}
        />
        <Experience
          data={experienceData}
        />
        <Projects
          data={projectsData}
        />
        <Education
          data={educationData}
        />
        <Blogs
          data={blogsData}
        />
        <Skills
          data={skillsData}
        />
        <Contact
          data={contactData}
        />
      </main>
    </div>
  );
}
