"use client";

import { useEffect, useState } from "react";

interface LoadingScreenProps {
  isLoading: boolean;
}

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  // Controlled by parent prop only - instant response, no internal state needed
  if (!isLoading) return null;

  // Short animation timer for polish (100ms)
  const [showLoader, setShowLoader] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!showLoader) return null;

  return (
    <>
      {/* Optional skeleton/content behind loader - progressive enhancement */}
      <div className="fixed inset-0 z-[99] pointer-events-none opacity-20">
        {/* Minimal skeleton to hint content loading */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-black to-slate-900/50 animate-pulse" />
      </div>

      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a] transition-opacity duration-500">
        {/* Dark theme-safe background - prevents white flash */}

        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        </div>

        <div className="relative flex flex-col items-center gap-8 p-8">
          {/* Logo/Name with animation */}
          <div className="relative">
            <h1 className="font-bold text-4xl md:text-5xl tracking-tighter animate-in fade-in slide-in-from-bottom-4 duration-700 text-white">
              Juwel.
            </h1>
            <div
              className="absolute -bottom-2 left-0 h-[2px] bg-white animate-[shimmer_2s_ease-in-out_infinite]"
              style={{ width: "100%" }}
            ></div>
          </div>

          {/* Loading dots */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce"></div>
            </div>
          </div>

          {/* Loading text */}
          <p className="text-gray-400 text-sm animate-pulse">
            Loading portfolio...
          </p>
        </div>

        <style jsx>{`
          @keyframes shimmer {
            0% {
              transform: translateX(-100%);
              opacity: 0;
            }
            25% {
              opacity: 1;
            }
            50% {
              transform: translateX(100%);
              opacity: 1;
            }
            75% {
              opacity: 1;
            }
            100% {
              transform: translateX(-100%);
              opacity: 0;
            }
          }
        `}</style>
      </div>
    </>
  );
}
