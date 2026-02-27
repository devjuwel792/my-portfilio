import { AnimatedBackground } from "@/components/Animation/AnimatedBackground";
import { FloatingShapes } from "@/components/Background/FloatingShapes";
import { CursorTracker } from "@/components/CursorTracker";
import GridPattern from "@/components/GridPattern";
import { Navbar } from "@/components/sections/navbar";

export default function Home() {
  return (
    <div className="mx-auto px-4 pt-6 sm:pt-12 w-full lg:w-225 xl:w-350 text-foreground min-h-screen relative">
      <div className="relative z-10">
        <AnimatedBackground />
        <FloatingShapes />
        <CursorTracker />

        <Navbar />
        <GridPattern
          height={30}
          y={-1}
          className="mask-[linear-gradient(to_bottom_right,white,transparent,transparent)]"
        />
      </div>
    </div>
  );
}
