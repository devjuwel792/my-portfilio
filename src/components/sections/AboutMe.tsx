"use client";

import { FadeInSection } from "../Animation/FadeInSection";



export function AboutMe({ data }: { data: Record<string, string> }) {
  return (
    <FadeInSection direction="up">
      <div id="aboutme" className="py-10">
        <h2 className="font-medium text-primary/90 text-base">about me.</h2>

        <div className="mt-4 ">
          <p className="font-normal text-muted-foreground text-base text-left sm:text-justify">
            {data.INTRO}{" "}
            <span className="hidden sm:inline">{data.EXPERTISE}</span>
          </p>
        </div>
      </div>
    </FadeInSection>
  );
}