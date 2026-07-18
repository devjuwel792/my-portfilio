"use client";
import React, { useEffect, useState } from "react";
import SplashCursor from "@/components/SplashCursor";

function ClientProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full text-foreground min-h-screen relative">
      <div className="relative z-10">
        {children}
      </div>
      <SplashCursor
        RAINBOW_MODE={false}
        COLOR="#A855F7"
      />
    </div>
  );
}

export default ClientProvider;
