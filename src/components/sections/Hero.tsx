"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Briefcase } from "lucide-react";

// import { CalendlyModal } from "../ui/calendly-modal";
import { useSpring, animated } from "@react-spring/web";
import { MovingElement } from "../navbar";
import { Typewriter } from "../Animation/Typewriter";
import { AnimatedAge } from "../Animation/AnimatedAge";
import ScrambledText from "../ui/ScrambledText";

interface HeaderData {
  NAME: string;
  AGE: number;
  PRONOUN: string;
  HEADLINE: string;
  RESUME: string;
  EMAIL: string;
  GITHUB: string;
  LINKEDIN: string;
  PHONE: string;
  PHONE_ALT: string;
  ADDRESS: string;
}

export function Hero({ data }: { data: HeaderData }) {
  const bookingUrl = `https://calendly.com/`;
  const [showCalendly, setShowCalendly] = useState(false);

  const handleChange = (url: string, mailto?: boolean) => {
    if (mailto) {
      window.open(`mailto:${url}`, "_blank");
    } else {
      window.open(url, "_blank");
    }
  };

  const fadeIn = useSpring({
    from: { opacity: 0, transform: "translateY(30px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { tension: 280, friction: 60 },
  });

  const nameAnimation = useSpring({
    from: { opacity: 0, transform: "translateX(-50px)" },
    to: { opacity: 1, transform: "translateX(0px)" },
    delay: 200,
    config: { tension: 280, friction: 60 },
  });

  return (
    <section className="pt-12 relative">
      <animated.div style={fadeIn} className="space-y-2">
        <p className="font-normal text-muted-foreground text-base">
          hi there👋, I&apos;m
        </p>
        <div>
          <animated.h1
            style={nameAnimation}
            className="font-bold text-primary text-4xl tracking-tight"
          >
            <ScrambledText
              className="text-left"
              radius={120}
              duration={1}
              speed={0.6}
              scrambleChars="!@#$%^&*()_+"
              style={{
                color: "currentColor",
                fontFamily: "inherit",
              }}
            >
              {data.NAME}
            </ScrambledText>
          </animated.h1>
          <h2 className="flex flex-col gap-0 font-normal text-primary/90 text-base mt-2">
            <p>
              <AnimatedAge finalAge={Number(data.AGE)} />, {data.PRONOUN}
            </p>
            <div className="text-lg font-medium">
              <Typewriter text={data.HEADLINE} delay={800} speed={50} />
            </div>
          </h2>
        </div>{" "}
        <div className="flex items-center gap-2 text-sm mt-4 flex-wrap">
          <MovingElement
            className="inline-flex justify-center items-center bg-primary/10 hover:bg-button-primary-hover hover:text-white disabled:opacity-50 shadow-sm hover:shadow-md px-4 py-2 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 font-medium text-secondary-foreground text-sm whitespace-nowrap transition-all duration-300 disabled:pointer-events-none"
            change={() => handleChange(data.RESUME)}
            toChange={false}
            ariaLabel="Resume"
          >
            Resume
          </MovingElement>
          <MovingElement
            className="inline-flex justify-center items-center bg-primary/10 hover:bg-button-primary-hover hover:text-white disabled:opacity-50 shadow-sm hover:shadow-md px-4 py-2 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 font-medium text-secondary-foreground text-sm whitespace-nowrap transition-all duration-300 disabled:pointer-events-none"
            change={() => handleChange("/resume.html")}
            toChange={false}
            ariaLabel="View my CV"
          >
            View my CV
          </MovingElement>
          <MovingElement
            className="inline-flex justify-center items-center bg-primary/10  hover:bg-button-primary-hover hover:text-white disabled:opacity-50 shadow-sm hover:shadow-md  border-input px-4 py-2 rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 font-medium text-secondary-foreground text-sm whitespace-nowrap transition-all duration-300 disabled:pointer-events-none"
            change={() => setShowCalendly(true)}
            toChange={false}
            ariaLabel="Book Meeting"
          >
            Book Meeting
          </MovingElement>
          <div className="flex gap-2 ">
            <MovingElement
              change={() => handleChange(data.EMAIL, true)}
              ariaLabel="Email"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110  bg-primary/5 hover:bg-primary/10 "
            >
              <Mail />
            </MovingElement>

            <MovingElement
              change={() => handleChange(data.GITHUB)}
              ariaLabel="Github"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 bg-primary/5 hover:bg-primary/10 "
            >
              <Github />
            </MovingElement>
            <MovingElement
              change={() => handleChange(data.LINKEDIN)}
              ariaLabel="Linkedin"
              className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110  bg-primary/5 hover:bg-primary/10 "
            >
              <Linkedin />
            </MovingElement>
          </div>
        </div>
      </animated.div>

      {/* <CalendlyModal
        open={showCalendly}
        onClose={() => setShowCalendly(false)}
        url={bookingUrl}
      /> */}
    </section>
  );
}
