"use client";
import { AnimatedBackground } from "@/components/Animation/AnimatedBackground";
import { LoadingScreen } from "@/components/Animation/Loading";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { CursorTracker } from "@/components/CursorTracker";
import GridPattern from "@/components/GridPattern";
import { ChatBot } from "@/components/sections/Chatbot";
import { Navbar } from "@/components/sections/navbar";
import React, { useEffect, useState } from "react";

function ClientProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader immediately after mount for faster initial hide
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mx-auto px-4 sm:pt-12 w-full lg:w-250 text-foreground min-h-screen relative">
      <div className="relative z-10">
        <AnimatedBackground />
        <FloatingShapes />
        <CursorTracker />
        <LoadingScreen isLoading={isLoading} />
        {/* <ChatBot /> */}
        <GridPattern
          height={30}
          y={-1}
          className="mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"
        />
        <Navbar />
        {children}
      </div>
    </div>
  );
}

export default ClientProvider;
