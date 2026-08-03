"use client";
import React from "react";
import { projectsData } from "@/lib/data";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function ProjectsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  };

  return (
    <section id="projects" className="py-20 border-t border-white/5 relative">
      {/* Glow effect in background */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-fuchsia-600/5 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Heading */}
        <motion.div className="mb-14" variants={itemVariants}>
          <p className="text-violet-400 tracking-[0.2em] text-xs font-semibold mb-3 uppercase">
            SELECTED WORKS
          </p>
          <h2 className="display-font text-3xl md:text-4xl font-bold">
            Featured <span className="grad-text">Projects</span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <motion.div
              key={project.ID}
              className="glass-card rounded-2xl flex flex-col justify-between overflow-hidden group hover:border-violet-500/25 transition-all duration-500"
              variants={itemVariants}
              whileHover={{ y: -6 }}
            >
              <div>
                {/* Project Header Backdrop/Visual */}
                {(() => {
                  const content = (
                    <div className={cn(
                      "relative h-44 bg-gradient-to-br from-[#131124] to-[#1c183a] flex items-center justify-center border-b border-white/5 p-6 overflow-hidden",
                      (!project.NO_DETAILS || project.DEMO) && "cursor-pointer"
                    )}>
                      {/* Subtle Grid overlay */}
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

                      {/* Emulating complex screen visual using gradients */}
                      <div className="absolute -bottom-8 w-4/5 h-2/3 bg-violet-600/20 rounded-t-xl border-t border-x border-white/10 p-3 shadow-2xl transition-transform group-hover:translate-y-[-4px] duration-500">
                        <div className="w-full h-full bg-[#0a0815] rounded-md flex items-center justify-center font-bold text-lg text-violet-400 select-none border border-white/5 font-mono">
                          {project.TITLE.split(" ").slice(0, 2).join(" ")}
                        </div>
                      </div>

                      {/* Ambient Glow */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 bg-violet-500/10 rounded-full blur-[35px] group-hover:bg-violet-500/20 transition-all duration-500" />
                    </div>
                  );

                  if (project.NO_DETAILS) {
                    if (project.DEMO) {
                      return (
                        <a href={project.DEMO} target="_blank" rel="noopener noreferrer">
                          {content}
                        </a>
                      );
                    }
                    return content;
                  }
                  return <Link href={`/projects/${project.ID}`}>{content}</Link>;
                })()}

                {/* Project Details */}
                <div className="p-6">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-violet-400 bg-violet-500/5 px-2.5 py-1 rounded-full border border-violet-500/10">
                    {project.CATEGORY || "Web Application"}
                  </span>

                  {project.NO_DETAILS ? (
                    project.DEMO ? (
                      <a href={project.DEMO} target="_blank" rel="noopener noreferrer">
                        <h3 className="font-semibold text-lg text-white mt-4 group-hover:text-violet-400 transition-colors cursor-pointer">
                          {project.TITLE}
                        </h3>
                      </a>
                    ) : (
                      <h3 className="font-semibold text-lg text-white mt-4">
                        {project.TITLE}
                      </h3>
                    )
                  ) : (
                    <Link href={`/projects/${project.ID}`}>
                      <h3 className="font-semibold text-lg text-white mt-4 group-hover:text-violet-400 transition-colors cursor-pointer">
                        {project.TITLE}
                      </h3>
                    </Link>
                  )}

                  <p className="text-gray-400 text-xs mt-3 leading-relaxed">
                    {project.DESCRIPTION}
                  </p>
                </div>
              </div>

              {/* Bottom Details (Tech & Links) */}
              <div className="px-6 pb-6 mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.TECHNOLOGIES.slice(0, 4).map((tech, index) => (
                    <span
                      key={index}
                      className="text-[10px] font-medium bg-white/[0.02] border border-white/[0.04] text-gray-400 px-2 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.TECHNOLOGIES.length > 4 && (
                    <span className="text-[10px] font-medium text-gray-500 px-2 py-0.5">
                      +{project.TECHNOLOGIES.length - 4} more
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  {!project.NO_DETAILS && (
                    <Link
                      href={`/projects/${project.ID}`}
                      className="flex items-center gap-1 text-[11px] text-violet-400 hover:text-violet-300 font-semibold transition"
                    >
                      <span>Details</span>
                      <ArrowUpRight size={12} />
                    </Link>
                  )}

                  {project.GITHUB && (
                    <a
                      href={project.GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-white transition ml-auto"
                    >
                      <Github size={12} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.DEMO && (
                    <a
                      href={project.DEMO}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center gap-1 text-[11px] text-gray-400 hover:text-white transition group/link",
                        !project.GITHUB && "ml-auto"
                      )}
                    >
                      <span>Live</span>
                      <ExternalLink size={11} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
