"use client";

import { ParticleBackground } from "@/components/ParticleBackground";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Project";
import useMobileDetection from "@/hooks/use-mobile";
import { heroData, projectsData } from "@/lib/data";

export default function ProjectsPage() {
  const isMobileScreen = useMobileDetection();
  return (
    <div className="">
      {!isMobileScreen && <ParticleBackground />}

      <main className="px-4 pb-8 overflow-hidden">
      
        <Projects data={projectsData} />
      </main>
    </div>
  );
}
