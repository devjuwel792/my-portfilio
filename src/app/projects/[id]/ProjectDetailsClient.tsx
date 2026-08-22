"use client";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  Search,
  Shield,
  LayoutDashboard,
  Globe,
  Smartphone,
  Package,
  CreditCard,
  BarChart3,
  Bell,
  Warehouse,
  Quote,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IProjectData, IProjectFeature } from "@/lib/projects";

// ── Icon map for dynamic feature icon resolution ──
const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Search,
  Shield,
  LayoutDashboard,
  Globe,
  Smartphone,
  Package,
  CreditCard,
  BarChart3,
  Bell,
  Warehouse,
};

interface Props {
  project: IProjectData;
  prevProject: IProjectData | null;
  nextProject: IProjectData | null;
}

// ── Animation variants ──
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

export default function ProjectDetailsClient({
  project,
  prevProject,
  nextProject,
}: Props) {
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: "left" | "right") => {
    if (!galleryRef.current) return;
    const scrollAmount = 340;
    galleryRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // Resolve features as IProjectFeature[]
  const features: IProjectFeature[] = (project.FEATURES || []).map((f) =>
    typeof f === "string" ? { icon: "CheckCircle2", title: f, description: "" } : f
  );

  return (
    <div className="min-h-screen bg-[#060608] text-white">
      {/* ═══════════════════════════════════════════════ */}
      {/*  HEADER / NAVIGATION                           */}
      {/* ═══════════════════════════════════════════════ */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#060608]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-sm select-none">
              JR
            </div>
            <span className="font-semibold tracking-[0.15em] text-sm group-hover:opacity-85 transition">
              JUWEL RANA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            {["Home", "About", "Projects", "Services", "Contact"].map(
              (link) => (
                <Link
                  key={link}
                  href={link === "Home" ? "/" : `/#${link.toLowerCase()}`}
                  className={`hover:text-white transition font-medium ${
                    link === "Projects" ? "text-white" : ""
                  }`}
                >
                  {link}
                </Link>
              )
            )}
          </nav>

          <Link
            href="/#contact"
            className="glass flex items-center gap-2 p-1.5 pl-5 pr-1.5 rounded-full text-xs font-semibold hover:bg-white/5 transition group"
          >
            <span className="hidden sm:inline">Let&apos;s Talk</span>
            <span className="grad-btn w-7 h-7 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <ArrowUpRight size={13} className="text-white" strokeWidth={3} />
            </span>
          </Link>
        </div>
      </header>

      {/* ═══════════════════════════════════════════════ */}
      {/*  HERO SECTION                                  */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-white/5">
        {/* Background glows */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-violet-700/10 rounded-full blur-[160px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-fuchsia-600/8 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 relative z-10">
          {/* Breadcrumb */}
          <motion.nav
            className="flex items-center gap-2 text-xs text-gray-400 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link href="/#projects" className="hover:text-white transition">
              Projects
            </Link>
            <ChevronRight size={12} />
            <span className="text-violet-400">{project.TITLE}</span>
          </motion.nav>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.p
                className="text-violet-400 tracking-[0.2em] text-xs font-semibold mb-4 uppercase flex items-center gap-2"
                variants={fadeUp}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                FEATURED PROJECT
              </motion.p>

              <motion.h1
                className="display-font text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
                variants={fadeUp}
              >
                {project.TITLE.split(" ").slice(0, 2).join(" ")}{" "}
                <span className="grad-text">
                  {project.TITLE.split(" ").slice(2).join(" ") || project.TITLE}
                </span>
              </motion.h1>

              <motion.p
                className="text-gray-400 text-sm md:text-base leading-relaxed max-w-lg mb-8"
                variants={fadeUp}
              >
                {project.DESCRIPTION}
              </motion.p>

              {/* Metadata chips */}
              <motion.div
                className="flex flex-wrap gap-6 mb-8 text-xs text-gray-400"
                variants={fadeUp}
              >
                {project.CLIENT && (
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-[8px] text-violet-400">
                      ●
                    </span>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Client</p>
                      <p className="text-white font-medium">{project.CLIENT}</p>
                    </div>
                  </div>
                )}
                {project.DATE && (
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-[8px] text-violet-400">
                      ●
                    </span>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Date</p>
                      <p className="text-white font-medium">{project.DATE}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-[8px] text-violet-400">
                    ●
                  </span>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">Category</p>
                    <p className="text-white font-medium">{project.CATEGORY}</p>
                  </div>
                </div>
                {project.DURATION && (
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-[8px] text-violet-400">
                      ●
                    </span>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Duration</p>
                      <p className="text-white font-medium">{project.DURATION}</p>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div className="flex flex-wrap items-center gap-4" variants={fadeUp}>
                {project.DEMO && (
                  <a
                    href={project.DEMO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grad-btn px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 text-white"
                  >
                    Live Project
                    <ArrowUpRight size={16} />
                  </a>
                )}
                {project.GITHUB && (
                  <a
                    href={project.GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 hover:bg-white/5 transition"
                  >
                    View on GitHub
                    <Github size={16} />
                  </a>
                )}
              </motion.div>
            </motion.div>

            {/* Right Column — Project Mockup */}
            <motion.div
              className="relative flex items-center justify-center"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Laptop mockup */}
              <div className="relative w-full max-w-lg">
                <div className="relative bg-gradient-to-br from-[#1a1635] to-[#0c0a18] rounded-xl border border-white/10 p-3 shadow-2xl shadow-violet-900/20">
                  <div className="w-full aspect-[16/10] bg-[#0a0815] rounded-lg overflow-hidden border border-white/5 relative">
                    <Image
                      src={project.IMAGE}
                      alt={project.TITLE}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                    {/* Subtle overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0815]/30 to-transparent" />
                  </div>
                  {/* Laptop hinge */}
                  <div className="w-16 h-1 bg-white/5 rounded-full mx-auto mt-2" />
                </div>

                {/* Phone mockup (overlapping) */}
                <div className="absolute -right-4 -bottom-4 w-24 lg:w-28 bg-gradient-to-br from-[#1a1635] to-[#0c0a18] rounded-2xl border border-white/10 p-1.5 shadow-2xl shadow-violet-900/20">
                  <div className="w-full aspect-[9/18] bg-[#0a0815] rounded-xl overflow-hidden border border-white/5 relative">
                    <Image
                      src={project.IMAGE}
                      alt={`${project.TITLE} mobile`}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                  </div>
                </div>

                {/* Ambient glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-500/10 rounded-full blur-[60px] pointer-events-none" />
              </div>

              {/* Project Status Badge */}
              {project.STATUS && (
                <div className="absolute top-4 right-4 lg:top-0 lg:right-0 glass px-4 py-2 rounded-xl flex items-center gap-2 text-xs">
                  <span className="text-gray-400">Project Status</span>
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 size={14} />
                    {project.STATUS}
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/*  OVERVIEW + KEY FEATURES                       */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Overview */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              <motion.p className="section-number mb-4" variants={fadeUp}>
                01. OVERVIEW
              </motion.p>
              <motion.h2
                className="display-font text-2xl md:text-3xl font-bold mb-6"
                variants={fadeUp}
              >
                Project Overview
              </motion.h2>
              {(project.LONG_DESCRIPTION || project.DESCRIPTION)
                .split("\n")
                .filter(Boolean)
                .map((paragraph, i) => (
                  <motion.p
                    key={i}
                    className="text-gray-400 text-sm leading-relaxed mb-4"
                    variants={fadeUp}
                  >
                    {paragraph}
                  </motion.p>
                ))}
            </motion.div>

            {/* Key Features */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              <motion.p className="section-number mb-4" variants={fadeUp}>
                02. KEY FEATURES
              </motion.p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, i) => {
                  const IconComponent = iconMap[feature.icon] || CheckCircle2;
                  return (
                    <motion.div
                      key={i}
                      className="glass-card rounded-xl p-5 group hover:border-violet-500/20 transition-all duration-300"
                      variants={fadeUp}
                      whileHover={{ y: -3 }}
                    >
                      <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-3 group-hover:bg-violet-500 group-hover:text-white transition-all duration-300">
                        <IconComponent />
                      </div>
                      <h4 className="font-semibold text-sm text-white mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-gray-500 text-xs leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/*  TECH STACK                                    */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="border-b border-white/5">
        <motion.div
          className="max-w-7xl mx-auto px-6 py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
        >
          <motion.p className="section-number mb-8" variants={fadeUp}>
            03. TECH STACK
          </motion.p>
          <motion.div className="flex flex-wrap gap-3" variants={fadeUp}>
            {project.TECHNOLOGIES.map((tech, i) => (
              <motion.div
                key={i}
                className="glass px-5 py-2.5 rounded-xl text-sm font-medium text-gray-300 flex items-center gap-2.5 hover:border-violet-500/25 hover:text-white transition-all duration-300 cursor-default"
                variants={fadeUp}
                whileHover={{ y: -2 }}
              >
                <span className="w-6 h-6 rounded-md bg-violet-500/10 border border-violet-500/15 flex items-center justify-center text-[9px] font-bold text-violet-400">
                  {tech.substring(0, 2).toUpperCase()}
                </span>
                {tech}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/*  PROJECT GALLERY                               */}
      {/* ═══════════════════════════════════════════════ */}
      {project.GALLERY && project.GALLERY.length > 0 && (
        <section className="border-b border-white/5">
          <motion.div
            className="max-w-7xl mx-auto px-6 py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.div
              className="flex items-center justify-between mb-8"
              variants={fadeUp}
            >
              <p className="section-number">04. PROJECT GALLERY</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollGallery("left")}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white hover:border-violet-500/25 transition"
                  aria-label="Scroll gallery left"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={() => scrollGallery("right")}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white hover:border-violet-500/25 transition"
                  aria-label="Scroll gallery right"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>

            <motion.div
              ref={galleryRef}
              className="gallery-scroll flex gap-5"
              variants={fadeUp}
            >
              {project.GALLERY.map((img, i) => (
                <div
                  key={i}
                  className="relative w-72 md:w-80 aspect-[4/3] rounded-xl overflow-hidden border border-white/5 group flex-shrink-0"
                >
                  <Image
                    src={img}
                    alt={`${project.TITLE} screenshot ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="320px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════ */}
      {/*  RESULTS & IMPACT  +  CLIENT FEEDBACK          */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Results */}
            {project.STATS && project.STATS.length > 0 && (
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={stagger}
              >
                <motion.p className="section-number mb-8" variants={fadeUp}>
                  05. RESULTS & IMPACT
                </motion.p>
                <motion.div
                  className="grid grid-cols-2 gap-6 mb-8"
                  variants={fadeUp}
                >
                  {project.STATS.map((stat, i) => (
                    <div key={i}>
                      <p className="display-font text-3xl md:text-4xl font-bold grad-text">
                        {stat.value}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                    </div>
                  ))}
                </motion.div>
                <motion.p
                  className="text-gray-400 text-sm leading-relaxed"
                  variants={fadeUp}
                >
                  The platform has significantly improved user engagement and
                  business efficiency. Key metrics demonstrate measurable
                  improvements across all tracked KPIs.
                </motion.p>
              </motion.div>
            )}

            {/* Testimonial */}
            {project.TESTIMONIAL && (
              <motion.div
                className="glass-card rounded-2xl p-8 lg:p-10 flex flex-col justify-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={stagger}
              >
                <motion.p className="section-number mb-6" variants={fadeUp}>
                  06. CLIENT FEEDBACK
                </motion.p>
                <motion.div variants={fadeUp}>
                  <Quote
                    size={40}
                    className="text-violet-500/30 mb-4"
                    fill="currentColor"
                  />
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                    {project.TESTIMONIAL.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-xs select-none">
                      {project.TESTIMONIAL.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">
                        {project.TESTIMONIAL.author}
                      </p>
                      <p className="text-gray-500 text-xs">
                        {project.TESTIMONIAL.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/*  NEXT / PREVIOUS PROJECT                       */}
      {/* ═══════════════════════════════════════════════ */}
      {(prevProject || nextProject) && (
        <section className="border-b border-white/5">
          <motion.div
            className="max-w-7xl mx-auto px-6 py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <motion.p className="section-number mb-8" variants={fadeUp}>
              07. NEXT / PREVIOUS PROJECT
            </motion.p>
            <motion.div
              className="grid md:grid-cols-2 gap-6"
              variants={fadeUp}
            >
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.ID}`}
                  className="glass-card rounded-2xl p-6 group hover:border-violet-500/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                    <ArrowLeft size={12} />
                    Previous Project
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-violet-400 transition-colors text-lg mb-3">
                    {prevProject.TITLE}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-violet-400 text-xs font-semibold glass px-4 py-2 rounded-lg hover:bg-white/5 transition">
                    View Project
                  </span>
                </Link>
              )}

              {/* Center divider icon (only if both exist) */}
              {prevProject && nextProject && (
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
              )}

              {nextProject && (
                <Link
                  href={`/projects/${nextProject.ID}`}
                  className={`glass-card rounded-2xl p-6 group hover:border-violet-500/20 transition-all duration-300 ${
                    !prevProject ? "md:col-start-2" : ""
                  }`}
                >
                  <div className="flex items-center justify-end gap-2 text-xs text-gray-500 mb-3">
                    Next Project
                    <ArrowRight size={12} />
                  </div>
                  <h4 className="font-semibold text-white group-hover:text-violet-400 transition-colors text-lg mb-3 text-right">
                    {nextProject.TITLE}
                  </h4>
                  <div className="flex justify-end">
                    <span className="inline-flex items-center gap-1 text-violet-400 text-xs font-semibold glass px-4 py-2 rounded-lg hover:bg-white/5 transition">
                      View Project
                    </span>
                  </div>
                </Link>
              )}
            </motion.div>
          </motion.div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════ */}
      {/*  CTA BANNER                                    */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 p-8 md:p-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-900/30 rounded-full blur-[60px] pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="display-font text-2xl md:text-3xl font-bold text-white mb-2">
                  Have a project in mind?
                </h3>
                <p className="text-white/70 text-sm">
                  Let&apos;s build something amazing together.
                </p>
              </div>
              <Link
                href="/#contact"
                className="bg-white text-violet-700 px-8 py-3.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-white/90 transition shadow-xl shadow-violet-900/30 whitespace-nowrap"
              >
                Let&apos;s Talk
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/*  FOOTER                                        */}
      {/* ═══════════════════════════════════════════════ */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Juwel Rana. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <Link href="/#projects" className="hover:text-white transition">
              Projects
            </Link>
            <Link href="/#contact" className="hover:text-white transition">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
