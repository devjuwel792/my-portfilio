"use client";
import { AnimatedBackground } from "@/components/Animation/AnimatedBackground";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { CursorTracker } from "@/components/CursorTracker";
import GridPattern from "@/components/GridPattern";
import { ParticleBackground } from "@/components/ParticleBackground";
import { Navbar } from "@/components/sections/navbar";
import useMobileDetection from "@/hooks/use-mobile";
import React from "react";

function ClientProvider({ children }: { children: React.ReactNode }) {
  const isMobileScreen = useMobileDetection();
  return (
    <div className="mx-auto px-4  sm:pt-12 w-full lg:w-250  text-foreground min-h-screen relative ">
      <div className="relative z-10">
        {!isMobileScreen && <ParticleBackground />}
        <AnimatedBackground />
        <FloatingShapes />
        <CursorTracker />
       
        <Navbar />
        {children}
      </div>
    </div>
  );
}

export default ClientProvider;
