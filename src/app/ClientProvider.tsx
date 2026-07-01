"use client";
import React, { useEffect, useState } from "react";

function ClientProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loader immediately after mount for faster initial hide
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full text-foreground min-h-screen relative">
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default ClientProvider;
