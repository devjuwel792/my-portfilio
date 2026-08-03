"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  {
    name: "ASP.NET Core",
    icon: (
      <span className="tech-icon-box bg-indigo-600 text-white text-[10px] font-bold">
        .NET
      </span>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <span className="tech-icon-box border border-white text-white rounded-full text-[12px] font-bold font-mono">
        N
      </span>
    ),
  },
  {
    name: "React",
    icon: (
      <span className="tech-icon-box text-cyan-400">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c-2.5 0-4.5 2-4.5 4.5S9.5 11 12 11s4.5-2 4.5-4.5S14.5 2 12 2zM6 13c-2.5 0-4.5 2-4.5 4.5S3.5 22 6 22s4.5-2 4.5-4.5S8.5 13 6 13zm12 0c-2.5 0-4.5 2-4.5 4.5S15.5 22 18 22s4.5-2 4.5-4.5S20.5 13 18 13z" />
        </svg>
      </span>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <span className="tech-icon-box bg-blue-600 text-white text-[10px] font-bold">
        TS
      </span>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <span className="tech-icon-box text-cyan-400">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      </span>
    ),
  },
  {
    name: "SQL Server",
    icon: (
      <span className="tech-icon-box text-red-500">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4 4h16v16H4z" opacity="0" />
          <path d="M2 12c0-3 4.5-5 10-5s10 2 10 5-4.5 5-10 5-10-2-10-5zm4-3.5C4.5 9 4 10.3 4 12s.5 3 2 3.5V8.5zM18 8.5v7c1.5-.5 2-1.8 2-3.5s-.5-3-2-3.5z" />
        </svg>
      </span>
    ),
  },
  {
    name: "Docker",
    icon: (
      <span className="tech-icon-box text-blue-400">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22 12.5c-.5-.7-1.3-1-2.1-.8.1-.8-.3-1.6-1-2-.7-.4-1.6-.3-2.2.2-.3-1.4-1.5-2.4-3-2.4s-2.8 1-3.1 2.4c-.6-.5-1.5-.6-2.2-.2-.7.4-1.1 1.2-1 2-.8-.2-1.6.1-2.1.8-.5.7-.5 1.6 0 2.3H22c.5-.7.5-1.6 0-2.3z" />
        </svg>
      </span>
    ),
  },
  {
    name: "AWS",
    icon: (
      <span className="tech-icon-box text-orange-400 font-black text-[9px] uppercase tracking-tighter">
        aws
      </span>
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <span className="tech-icon-box text-sky-400 font-bold text-[9px]">
        PG
      </span>
    ),
  },
  {
    name: "Node.js",
    icon: (
      <span className="tech-icon-box text-green-400 font-bold text-[9px]">
        JS
      </span>
    ),
  },
  {
    name: "Git",
    icon: (
      <span className="tech-icon-box text-orange-500">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.5 11.5L12.5.5a1.7 1.7 0 00-2.4 0l-2.4 2.4 3 3a2 2 0 012.5 2.6l2.9 2.9a2 2 0 112.4 2.9 2 2 0 01-3.3-2l-2.7-2.7v7.1a2 2 0 11-2.4.2 2 2 0 01.6-1.4V9.4a2 2 0 01-1.1-2.6L7 3.9.5 10.4a1.7 1.7 0 000 2.4l11 11a1.7 1.7 0 002.4 0l9.6-9.6a1.7 1.7 0 000-2.4z" />
        </svg>
      </span>
    ),
  },
  {
    name: "C#",
    icon: (
      <span className="tech-icon-box text-purple-400 font-bold text-[11px]">
        C#
      </span>
    ),
  },
];

// Duplicate array for seamless infinite loop
const doubledSkills = [...skills, ...skills];

function SkillBadge({ skill }: { skill: (typeof skills)[0] }) {
  return (
    <div className="flex items-center gap-2.5 bg-white/[0.03] border border-white/[0.06] pl-3 pr-4 py-2 rounded-xl hover:border-violet-500/30 hover:bg-white/[0.06] transition-all duration-300 cursor-default select-none shrink-0 group">
      {skill.icon}
      <span className="font-medium text-xs md:text-sm text-gray-300 group-hover:text-white transition-colors whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={sectionRef}
      className="glass-card rounded-2xl mx-4 sm:mx-6 lg:mx-auto lg:max-w-7xl py-6 md:py-7 mb-10 overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6 }}
    >
      {/* Section Label */}
      <p className="text-violet-400 tracking-[0.2em] text-xs font-semibold mb-5 uppercase px-6 md:px-8">
        TECHNOLOGY I WORK WITH
      </p>

      {/* Marquee Track — wraps both scroll rows */}
      <div className="relative">
        {/* Left fade gradient */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 md:w-20 z-10 bg-gradient-to-r from-[#14121e] to-transparent" />
        {/* Right fade gradient */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 md:w-20 z-10 bg-gradient-to-l from-[#14121e] to-transparent" />

        {/* Row 1 — scrolls left */}
        <div
          className="flex gap-4 group/row mb-3"
          style={{ width: "max-content" }}
        >
          <motion.div
            className="flex gap-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 28,
              ease: "linear",
              repeat: Infinity,
            }}
            style={{ display: "flex", gap: "1rem" }}
          >
            {doubledSkills.map((skill, i) => (
              <SkillBadge key={`r1-${i}`} skill={skill} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 — scrolls right (reverse direction) */}
        {/* <div
          className="flex gap-4"
          style={{ width: "max-content" }}
        >
          <motion.div
            className="flex gap-4"
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              duration: 32,
              ease: "linear",
              repeat: Infinity,
            }}
            style={{ display: "flex", gap: "1rem" }}
          >
            {[...doubledSkills].reverse().map((skill, i) => (
              <SkillBadge key={`r2-${i}`} skill={skill} />
            ))}
          </motion.div>
        </div> */}
      </div>
    </motion.section>
  );
}
