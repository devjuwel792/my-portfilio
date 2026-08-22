"use client";
import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Hero from "./Hero";
import StatsBar from "./StatsBar";
import TechStack from "./TechStack";
import AboutSection from "./AboutSection";
import ProjectsSection from "./ProjectsSection";
import ServicesSection from "./ServicesSection";
import ContactSection from "./ContactSection";
import DotBackground from "./DotBackground";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import ParallaxSection from "@/components/ParallaxSection";

export default function PortfolioHome() {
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
    <div className="flex min-h-screen bg-[#060608] text-white">
      {/* Sleek Top Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Floating Scroll To Top Button with Circular Progress */}
      <ScrollToTopButton />

      {/* ── Global dot background (fixed, covers entire page) ── */}
      {/* <DotBackground /> */}

      {/* Sticky Left Sidebar Navigation */}
      <Sidebar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Main Content Area */}
      <div className="flex-1 min-h-screen relative flex flex-col">
        {/* Background ambient glow effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-violet-700/10 rounded-full blur-[140px]" />
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-fuchsia-600/5 rounded-full blur-[120px]" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 mx-auto w-full flex-1 flex flex-col">
          {/* Hero Section */}
          <Hero onNavigate={scrollToSection} />

          {/* Detail sections with Parallax Scroll Motion */}
          <ParallaxSection speed={0.06}>
            <AboutSection />
          </ParallaxSection>

          <ParallaxSection speed={0.08}>
            <ProjectsSection />
          </ParallaxSection>

          <ParallaxSection speed={0.06}>
            <ServicesSection />
          </ParallaxSection>

          <ParallaxSection speed={0.05}>
            <ContactSection />
          </ParallaxSection>
        </div>
      </div>
    </div>
  );
}
