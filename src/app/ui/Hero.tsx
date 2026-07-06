"use client";
import React, { useEffect, useState } from "react";
import { ArrowRight, Play, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import StatsBar from "./StatsBar";
import TechStack from "./TechStack";
import Header from "./Header";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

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
  // Shared animation variants
  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  });

  const fadeLeft = (delay = 0) => ({
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
  });

  const cardItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: 0.8 + i * 0.12, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
    }),
  };

  return (
    <section id="home" style={{
      background: "url('hero-bg.png')",
      backgroundPosition: "right 20%",
      backgroundSize: "100%",
    }} className="bg-no-repeat min-h-[calc(100vh-80px)] relative overflow-hidden">

      {/* Header fades in from top */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Header activeSection={activeSection} onNavigate={scrollToSection} />
      </motion.div>

      {/* Main grid */}
      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center pt-2 pb-16">

        {/* ── Left Text Content ── */}
        <div>
          {/* Badge line */}
          <motion.p
            className="text-violet-400 tracking-[0.2em] text-xs font-semibold mb-5 uppercase"
            {...fadeLeft(0.1)}
          >
            HEY, I'M SABBIR
          </motion.p>

          {/* Heading — each line staggers in */}
          <h1 className="display-font text-5xl md:text-6xl  leading-[1.08] mb-6 tracking-tight overflow-hidden">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              I build digital
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
            >
              <span className="grad-text"> experiences </span>   that{" "}
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.44 }}
            >

              <span className="grad-text">inspire</span>
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            className="text-gray-400 text-base leading-relaxed max-w-md mb-9"
            {...fadeUp(0.55)}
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
              className="grad-btn px-7 py-3.5 rounded-full font-medium text-sm flex items-center gap-2 text-white hover:opacity-90 transition shadow-lg shadow-violet-900/40 cursor-pointer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work
              <ArrowRight size={14} strokeWidth={2.5} />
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

        {/* ── Right Column: 3D Orb + Floating Card ── */}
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
              custom={0}
              variants={cardItemVariants}
              initial="hidden"
              animate="visible"
            >
              <span className="text-xs text-gray-300 font-medium">Available for projects</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </motion.div>

            {/* Response Time */}
            <motion.div
              className="mb-4"
              custom={1}
              variants={cardItemVariants}
              initial="hidden"
              animate="visible"
            >
              <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-semibold">Response Time</p>
              <p className="text-lg font-semibold text-white">&lt; 1 Hour</p>
            </motion.div>

            {/* Projects Completed */}
            <motion.div
              className="mb-5"
              custom={2}
              variants={cardItemVariants}
              initial="hidden"
              animate="visible"
            >
              <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1 font-semibold">Projects Completed</p>
              <p className="text-lg font-semibold text-white">20+</p>
            </motion.div>

            {/* Hire Me Button */}
            <motion.button
              onClick={() => onNavigate("contact")}
              className="grad-btn w-full flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold text-white hover:opacity-95 transition-all shadow-md shadow-violet-900/30 cursor-pointer group"
              custom={3}
              variants={cardItemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Hire Me</span>
              <ArrowUpRight size={12} strokeWidth={2.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Bar metrics */}
      <div className="relative hidden md:block z-10">
        <StatsBar />
      </div>

      {/* Tech Stack list */}
      <div className="relative hidden md:block  z-10">
        <TechStack />
      </div>
    </section>
  );
}
