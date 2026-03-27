"use client";

import { animated, useSpring } from "@react-spring/web";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FadeInSection } from "../Animation/FadeInSection";
import { MovingElement } from "../navbar";
import { IProjectData } from "@/lib/projects";

export function Projects({ data }: { data: IProjectData[] }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <FadeInSection direction="up">
      <div
        id="projects"
        // className={`transition-all duration-300 ${isCollapsed ? "py-4" : "py-10"}`}
      >
        <div className="flex items-center justify-between">
          <MovingElement
            // change={() => setIsCollapsed(!isCollapsed)}
            ariaLabel="Toggle projects section"
            className="flex items-center gap-2 group cursor-pointer transition-all duration-300 hover:scale-105"
          >
            <h2 className="font-medium text-primary/90 text-base group-hover:text-primary transition-colors animate-in fade-in slide-in-from-left-2 duration-500">
              projects.
            </h2>
          </MovingElement>
          {/* <ChevronDown
            className={`w-4 h-4 text-primary/70 transition-transform duration-300 cursor-pointer ${isCollapsed ? "-rotate-180" : ""}`}
            onClick={() => setIsCollapsed(!isCollapsed)}
          /> */}
        </div>

        <div
        //   className={`overflow-hidden transition-all duration-500 ease-in-out ${
        //     isCollapsed ? "max-h-0 opacity-0" : "max-h-2500 opacity-100"
        //   }`}
        >
          <ul className="flex flex-col gap-12 mt-4 font-normal text-primary/90 text-base">
            {data
              // .filter((project) => project.FEATURED)
              .map((value) => (
                <ProjectCard key={value.ID} project={value} />
              ))}
          </ul>

          <div className="flex justify-center mt-8">
            <Link
              href={"/projects"}
              className="inline-flex justify-center items-center bg-linear-to-r from-blue-500/10 to-purple-600/10 hover:from-blue-500/20 hover:to-purple-600/20 disabled:opacity-50 shadow-sm hover:shadow-md px-6 py-2 border border-primary/20 hover:border-primary/40 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 h-10 font-medium text-primary/90 text-sm whitespace-nowrap transition-all duration-300 transform hover:scale-105 cursor-pointer disabled:pointer-events-none"
            >
              View all projects
            </Link>
          </div>
        </div>
      </div>
    </FadeInSection>
  );
}

function ProjectCard({ project }: { project: IProjectData }) {
  const [{ scale, boxShadow }, api] = useSpring(() => ({
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)",
    config: { mass: 1, tension: 170, friction: 26 },
  }));

  const handleMouseMove = () => {
    api.start({
      scale: 1.02,
      boxShadow: "0px 20px 50px rgba(59, 130, 246, 0.3)",
    });
  };

  const handleMouseLeave = () => {
    api.start({
      scale: 1,
      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.1)",
    });
  };

  return (
    <animated.li
      className="cursor-target"
      style={{
        scale,
        boxShadow,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div

        className="relative p-6 rounded-lg border border-primary/10 bg-linear-to-br from-muted/30 to-background backdrop-blur-sm overflow-hidden group"
      >
        {/* Animated border gradient */}
        <div className="absolute inset-0 rounded-lg bg-linear-to-r from-blue-500/0 via-purple-500/20 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 flex gap-6 items-center">
          <div className="flex-1">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-primary/90 text-lg font-semibold mb-1 bg-linear-to-r from-primary via-blue-400 to-purple-400 bg-clip-text">
                  {project.TITLE}
                </h3>

                <p className="flex items-center gap-3 text-sm">
                  {project.DEMO && (
                    <a
                      className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors"
                      href={project.DEMO}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      live preview <ArrowUpRight size={16} />
                    </a>
                  )}
                  {project.GITHUB && (
                    <a
                      className="flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors"
                      href={project.GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.GITHUB.includes("youtube.com") ||
                      project.GITHUB.includes("youtu.be")
                        ? "video"
                        : "github"}{" "}
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </p>
              </div>
            </div>

            <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
              {project.DESCRIPTION}
            </p>

            <ul className="space-y-1.5 mt-3 pl-4 text-muted-foreground text-sm list-disc">
              {project.FEATURES.map((feature, idx) => (
                <li key={idx} className="leading-relaxed">
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
              {project.TECHNOLOGIES.slice(0, 6).map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-linear-to-r from-blue-500/10 to-purple-500/10 border border-primary/20 text-primary/80 hover:border-primary/40 transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <Link
            href={`/projects/${project.ID}`}
            className="shrink-0 w-80 aspect-video relative rounded-lg border border-primary/10 bg-linear-to-br from-muted/30 to-background backdrop-blur-sm overflow-hidden group cursor-pointer"
          >
            <Image
              src={project.IMAGE}
              alt={project.TITLE}
              fill
              quality={90}
              priority
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
              <span className="text-white text-sm font-medium">
                View Details
              </span>
            </div>
          </Link>
        </div>
      </div>
    </animated.li>
  );
}
