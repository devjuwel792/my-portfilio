"use client";
import React, { useEffect, useState } from "react";
import { ArrowRight, Play, ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import StatsBar from "./StatsBar";
import TechStack from "./TechStack";
import Header from "./Header";

import ShinyText from "./reactbits/ShinyText";
import BlurText from "./reactbits/BlurText";
import RotatingText from "./reactbits/RotatingText";
import GradientText from "@/components/GradientText";
import AnimatedContent from "@/components/AnimatedContent";
import GlassSurface from "@/components/GlassSurface";
import Magnet from "@/components/Magnet";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const roles = [
  "Full Stack Developer",
  "ASP.NET Core Specialist",
  "Next.js Expert",
  "UI Innovator",
  "Problem Solver",
  "Tech Enthusiast",
  "NODE.JS DEVELOPER",
  "REACT.JS DEVELOPER",
  "POSTGRESQL DEVELOPER",
  "C# DEVELOPER",
  "TYPESCRIPT DEVELOPER",
];

export default function Hero({ onNavigate }: HeroProps) {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "services", "contact"];
      const scrollPosition = window.scrollY + 300;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      style={{
        background: "url('hero-bg.png')",
        backgroundPosition: "right 20%",
        backgroundSize: "100%",
      }}
      className="min-h-[calc(100vh)] px-5 flex flex-col w-full justify-between  relative overflow-hidden"
    >
      {/* animated gradient orbs */}
      <div className="pointer-events-none  absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-violet-600/10 blur-[160px]"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/3 -left-1/4 w-[600px] h-[600px] rounded-full bg-fuchsia-500/8 blur-[140px]"
          animate={{
            scale: [1.1, 1, 1.1],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Header */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Header activeSection={activeSection} onNavigate={scrollToSection} />
      </motion.div>

      {/* Main grid */}
      <div className="relative z-10 w-7xl mx-auto ">
        {/* Left Content */}
        <div className="grid lg:grid-cols-2 gap-10 items-center pt-2 pb-16">

          <div>
            {/* Shiny badge */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <ShinyText
                text="HEY, I'M JUWEL"
                speed={3}
                shineColor="#c084fc"
                color="#7c6dfb"
                spread={80}
                className="tracking-[0.2em] text-xs font-semibold mb-5"
              />
            </motion.div>

            {/* BlurText heading lines */}
            <h1 className="display-font text-5xl md:text-6xl leading-[1.08] mb-6 tracking-tight overflow-hidden">
              <BlurText
                text="I build digital"
                delay={150}
                direction="top"
                animateBy="letters"
                stepDuration={0.5}
                className="block text-5xl md:text-6xl"
              />
              <div className="flex flex-wrap">
                <BlurText
                  text="experiences "
                  delay={120}
                  direction="top"
                  animateBy="letters"
                  stepDuration={0.45}
                  className="block text-5xl md:text-6xl  "
                  spanClassName="bg-gradient-to-r from-blue-400 via-blue-700 to-purple-600 bg-clip-text text-transparent"
                />
                <BlurText
                  text="that "
                  delay={220}
                  direction="top"
                  animateBy="letters"
                  stepDuration={0.95}
                  className="sm:block hidden text-5xl md:text-6xl  "

                />
              </div>
              <div className="flex flex-wrap">
                <BlurText
                  text="that"
                  delay={220}
                  direction="top"
                  animateBy="letters"
                  stepDuration={0.45}
                  className="block sm:hidden text-5xl md:text-6xl  "

                />
                <BlurText
                  text="inspire"
                  delay={100}
                  direction="top"
                  animateBy="letters"
                  stepDuration={0.4}
                  className="block text-5xl md:text-6xl"
                  spanClassName="bg-gradient-to-r from-blue-400 via-blue-700 to-purple-600 bg-clip-text text-transparent"
                />
              </div>


            </h1>

            {/* Rotating roles */}
            <motion.div
              className="mb-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >

              <RotatingText
                texts={roles}
                rotationInterval={2500}
                splitBy="characters"
                staggerDuration={0.02}
                transition={{ type: "spring", damping: 22, stiffness: 280 }}
                initial={{ y: "60%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-60%", opacity: 0 }}
                className="text-base md:text-lg font-medium inline-flex"
              />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-gray-400 text-base leading-relaxed max-w-md mb-9"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
            >
              Full Stack Developer specializing in ASP.NET Core &amp; Next.js.
              I create fast, secure, and scalable web applications with
              exceptional user experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-6 md:gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.68 }}
            >
              <motion.button
                onClick={() => onNavigate("projects")}
                className="grad-btn px-7 py-3.5 rounded-full font-medium text-sm flex items-center gap-2 text-white hover:opacity-90 transition shadow-lg shadow-violet-900/40 cursor-pointer group"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                View My Work
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={14} strokeWidth={2.5} />
                </motion.span>
              </motion.button>

              <motion.button
                onClick={() => onNavigate("about")}
                className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition group cursor-pointer"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="w-9 h-9 rounded-full glass flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Play size={12} fill="white" className="text-white ml-0.5" />
                </span>
                Watch Intro
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: 3D Sphere + Floating Card */}
          <motion.div
            className="relative hidden md:flex justify-center items-center min-h-[480px]"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >


            {/* Floating Info Card */}
            <motion.div
              className="glass-card absolute right-4 md:right-0 bottom-10 w-50 rounded-2xl p-5 shadow-2xl z-20"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            >
              {/* Available row */}
              <motion.div
                className="flex items-center justify-between mb-5"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                <span className="text-xs text-gray-300 font-medium">Available for projects</span>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
              </motion.div>

              {/* Response Time */}
              <motion.div
                className="mb-4"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
              >
                <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-semibold">Response Time</p>
                <p className="text-lg font-semibold text-white">&lt; 1 Hour</p>
              </motion.div>

              {/* Projects */}
              <motion.div
                className="mb-5"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0 }}
              >
                <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-semibold">Projects Completed</p>
                <p className="text-lg font-semibold text-white">20+</p>
              </motion.div>

              {/* Hire Me Button */}
              <motion.button
                onClick={() => onNavigate("contact")}
                className="grad-btn w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold text-white hover:opacity-95 transition-all shadow-md shadow-violet-900/30 cursor-pointer group"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Hire Me</span>
                <ArrowUpRight
                  size={12}
                  strokeWidth={2.5}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative hidden md:block z-10">
        <StatsBar />
      </div>

      {/* Tech Stack */}
      {/* <div className="relative hidden md:block z-10">
        <TechStack />
      </div> */}
    </section>
  );
}
