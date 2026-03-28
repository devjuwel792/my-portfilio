"use client";

import { FadeInSection } from "../Animation/FadeInSection";

export function AboutMe({ data }: { data: Record<string, string> }) {
  return (
    <FadeInSection direction="up">
      <div id="aboutme" className="py-10">
        <h2 className="font-medium text-[#e92063] text-xl ">about me.</h2>

        <div className="mt-4">
          <p className="font-normal text-muted-foreground text-base text-left sm:text-justify [&_strong]:text-primary [&_strong]:dark:text-primary-foreground [&_strong]:font-semibold">
            <span dangerouslySetInnerHTML={{ __html: data.INTRO }} />{" "}
           
          </p>
        </div>
      </div>
    </FadeInSection>
  );
}

