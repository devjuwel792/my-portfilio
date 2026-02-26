import GridPattern from "@/components/GridPattern";
import { Navbar } from "@/components/sections/navbar";

export default function Home() {
  return (
    <div className="mx-auto px-4 pt-6 sm:pt-12 w-full lg:w-2/3 xl:w-1/2 text-foreground min-h-screen relative">
      <div className="relative z-10">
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
