"use client";
import React, { use, useState } from "react";
import Link from "next/link";
import { getProjectById, IProjectData } from "@/lib/projects";
import {
  ShoppingBag,
  ShieldCheck,
  Activity,
  Search,
  BarChart2,
  Smartphone,
  BookOpen,
  Users,
  Mail,
  Database,
  Calendar,
  User,
  Folder,
  Clock,
  ArrowUpRight,
  Github,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Menu,
  X,
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Icon mapper helper
const getIcon = (name?: string) => {
  switch (name) {
    case "shopping-bag":
      return <ShoppingBag size={20} className="text-violet-400" />;
    case "shield-check":
      return <ShieldCheck size={20} className="text-violet-400" />;
    case "activity":
      return <Activity size={20} className="text-violet-400" />;
    case "search":
      return <Search size={20} className="text-violet-400" />;
    case "bar-chart-2":
      return <BarChart2 size={20} className="text-violet-400" />;
    case "smartphone":
      return <Smartphone size={20} className="text-violet-400" />;
    case "book-open":
      return <BookOpen size={20} className="text-violet-400" />;
    case "users":
      return <Users size={20} className="text-violet-400" />;
    case "mail":
      return <Mail size={20} className="text-violet-400" />;
    case "database":
      return <Database size={20} className="text-violet-400" />;
    default:
      return <ShoppingBag size={20} className="text-violet-400" />;
  }
};

const links = [
  { id: "home", label: "Home", path: "/#home" },
  { id: "about", label: "About", path: "/#about" },
  { id: "projects", label: "Projects", path: "/#projects" },
  { id: "services", label: "Services", path: "/#services" },
  { id: "contact", label: "Contact", path: "/#contact" },
];

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const project = getProjectById(id);
  const [isOpen, setIsOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#060608] text-white p-6">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-gray-400 mb-8">The project case study you are looking for could not be found.</p>
        <Link href="/" className="grad-btn px-6 py-2.5 rounded-full text-sm font-semibold">
          Return to Home
        </Link>
      </div>
    );
  }

  // Gallery Navigation
  const handlePrevSlide = () => {
    if (project.GALLERY && project.GALLERY.length > 0) {
      setCurrentSlide((prev) => (prev - 1 + project.GALLERY!.length) % project.GALLERY!.length);
    }
  };

  const handleNextSlide = () => {
    if (project.GALLERY && project.GALLERY.length > 0) {
      setCurrentSlide((prev) => (prev + 1) % project.GALLERY!.length);
    }
  };

  return (
    <div className="min-h-screen bg-[#060608] text-white relative">
      {/* Background ambient glow effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-violet-700/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-fuchsia-600/5 rounded-full blur-[140px]" />
      </div>

      {/* Floating Header */}
      <header className="max-w-7xl mx-auto flex justify-between items-center py-6 px-6 relative z-50">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-sm select-none cursor-pointer"
          >
            JR
          </Link>
          <Link
            href="/"
            className="font-semibold tracking-[0.15em] text-sm cursor-pointer hover:opacity-85 select-none text-white"
          >
            JUWEL RANA
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-9 text-sm text-gray-400">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.path}
              className="hover:text-white transition relative pb-1 font-medium text-gray-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Let's Talk & Mobile toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/#contact"
            className="glass flex items-center gap-2 pl-5 pr-1.5 py-1.5 rounded-full text-xs font-semibold hover:bg-white/5 transition group text-white"
          >
            <span>Let's Talk</span>
            <span className="grad-btn w-7 h-7 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <ArrowUpRight size={13} className="text-white" strokeWidth={3} />
            </span>
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="absolute top-20 left-6 right-6 glass-card rounded-2xl p-6 flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4 duration-200 z-50">
            {links.map((link) => (
              <Link
                key={link.id}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className="text-left py-2 px-3 rounded-lg hover:bg-white/5 transition font-medium text-gray-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-6 py-8 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-500 mb-12" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white transition">Home</Link>
          <span>&gt;</span>
          <Link href="/#projects" className="hover:text-white transition">Projects</Link>
          <span>&gt;</span>
          <span className="text-violet-400 font-medium">{project.TITLE}</span>
        </nav>

        {/* Hero Section */}
        <section className="grid lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Hero Left Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-violet-400 tracking-[0.2em] text-[10px] uppercase font-bold">
                {project.SUBTITLE || "CASE STUDY"}
              </span>
            </div>
            <h1 className="display-font text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {project.TITLE.split(" ").slice(0, -2).join(" ")}{" "}
              <span className="grad-text block md:inline">
                {project.TITLE.split(" ").slice(-2).join(" ")}
              </span>
            </h1>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              {project.DESCRIPTION}
            </p>

            {/* Meta Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 border-t border-white/5 pt-8 my-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-center text-gray-400">
                  <User size={15} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Client</p>
                  <p className="text-xs text-gray-300 font-medium">{project.CLIENT || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-center text-gray-400">
                  <Calendar size={15} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Date</p>
                  <p className="text-xs text-gray-300 font-medium">{project.DATE || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-center text-gray-400">
                  <Folder size={15} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Category</p>
                  <p className="text-xs text-gray-300 font-medium">{project.CATEGORY}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-center text-gray-400">
                  <Clock size={15} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">Duration</p>
                  <p className="text-xs text-gray-300 font-medium">{project.DURATION || "N/A"}</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4 mt-4">
              {project.DEMO && (
                <a
                  href={project.DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grad-btn flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold transition text-white"
                >
                  <span>Live Project</span>
                  <ArrowUpRight size={14} strokeWidth={2.5} />
                </a>
              )}
              {project.GITHUB && (
                <a
                  href={project.GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold hover:bg-white/5 transition text-white"
                >
                  <span>View on GitHub</span>
                  <Github size={14} />
                </a>
              )}
            </div>
          </div>

          {/* Hero Right Column (Laptop Mockup Visual) */}
          <div className="lg:col-span-6 flex flex-col items-center relative">
            <div className="relative w-full max-w-lg aspect-video bg-[#131124]/40 border border-white/5 rounded-2xl p-4 overflow-hidden group shadow-2xl">
              {/* Laptop screen mock overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
              
              {project.MOCKUP_IMAGE ? (
                <img
                  src={project.MOCKUP_IMAGE}
                  alt={project.TITLE}
                  className="w-full h-full object-cover rounded-lg border border-white/5 filter brightness-95 group-hover:scale-[1.02] transition duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#1b1932] to-[#0c0a15] rounded-lg border border-white/5 flex items-center justify-center">
                  <span className="font-mono text-violet-400 font-bold text-lg uppercase tracking-widest">
                    {project.TITLE.split(" ").slice(0, 2).join(" ")}
                  </span>
                </div>
              )}

              {/* Ambient Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-violet-500/10 rounded-full blur-[60px] pointer-events-none" />
            </div>

            {/* Project Status */}
            <div className="mt-8 flex items-center gap-3 bg-[#0d0c18] border border-white/5 rounded-2xl px-5 py-3 self-end md:mr-10">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Project Status</span>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-gray-200 font-bold">{project.STATUS || "Completed"}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 01. Overview & 02. Key Features */}
        <section className="grid md:grid-cols-12 gap-12 py-16 border-t border-white/5 relative">
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-fuchsia-600/5 rounded-full blur-[140px] pointer-events-none" />

          {/* Overview */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">01. Overview</span>
            <h2 className="display-font text-2xl md:text-3xl font-bold">Project Overview</h2>
            <div className="text-gray-400 text-xs md:text-sm leading-relaxed space-y-4">
              {project.LONG_DESCRIPTION.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p>It is built with performance, scalability, and SEO in mind to ensure the best user experience and business growth.</p>
            </div>
          </div>

          {/* Key Features */}
          <div className="md:col-span-7 flex flex-col gap-6">
            <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">02. Key Features</span>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.KEY_FEATURES_LIST ? (
                project.KEY_FEATURES_LIST.map((feat, index) => (
                  <div
                    key={index}
                    className="glass-card border border-white/5 rounded-xl p-5 hover:border-violet-500/25 transition duration-300 flex flex-col gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center transition-colors group-hover:bg-violet-500/20">
                      {getIcon(feat.iconName)}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-violet-400 transition-colors">
                        {feat.title}
                      </h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                project.FEATURES.map((feat, index) => {
                  const parts = feat.split(":");
                  const title = parts[0];
                  const desc = parts.slice(1).join(":");
                  return (
                    <div
                      key={index}
                      className="glass-card border border-white/5 rounded-xl p-5 hover:border-violet-500/25 transition duration-300 flex flex-col gap-3 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                        <CheckCircle2 size={16} className="text-violet-400" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white mb-1 group-hover:text-violet-400 transition-colors">
                          {title}
                        </h4>
                        <p className="text-[11px] text-gray-400 leading-relaxed">
                          {desc || "Detailed features of the application system implementation."}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* 03. Tech Stack */}
        <section className="py-16 border-t border-white/5 flex flex-col gap-8">
          <div>
            <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">03. Tech Stack</span>
            <h2 className="display-font text-2xl md:text-3xl font-bold mt-2">Technologies Used</h2>
          </div>
          <div className="flex flex-wrap gap-4">
            {project.TECHNOLOGIES.map((tech, index) => (
              <div
                key={index}
                className="flex items-center gap-3 px-5 py-3 bg-[#0d0c18] border border-white/5 rounded-xl hover:border-violet-500/20 transition-all duration-300 hover:scale-[1.03]"
              >
                <div className="w-6 h-6 rounded bg-violet-500/10 flex items-center justify-center font-bold text-[10px] text-violet-400 font-mono">
                  {tech.charAt(0)}
                </div>
                <span className="text-xs font-semibold text-gray-300">{tech}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Project Gallery */}
        {project.GALLERY && project.GALLERY.length > 0 && (
          <section className="py-16 border-t border-white/5 flex flex-col gap-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">04. Project Gallery</span>
                <h2 className="display-font text-2xl md:text-3xl font-bold mt-2">Interface Gallery</h2>
              </div>
              {/* Arrow controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrevSlide}
                  className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition"
                  aria-label="Previous image"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={handleNextSlide}
                  className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition"
                  aria-label="Next image"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Slider view */}
            <div className="relative w-full aspect-video rounded-2xl border border-white/5 overflow-hidden bg-black/40">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide}
                  src={project.GALLERY[currentSlide]}
                  alt={`Gallery screenshot ${currentSlide + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>

              {/* Slider count indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {project.GALLERY.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      currentSlide === idx ? "bg-violet-400 w-5" : "bg-white/20"
                    )}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 05. Results & Impact & 06. Client Feedback */}
        <section className="grid lg:grid-cols-2 gap-12 py-16 border-t border-white/5">
          {/* Results & Impact */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">05. Results & Impact</span>
              <h2 className="display-font text-2xl md:text-3xl font-bold mt-2">Metrics & Success</h2>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 my-4">
              {project.RESULTS_METRICS ? (
                project.RESULTS_METRICS.slice(0, 4).map((metric, i) => (
                  <div key={i} className="flex flex-col gap-1 border-l-2 border-violet-500/40 pl-4">
                    <span className="text-2xl md:text-3xl font-bold grad-text leading-none">{metric.value}</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">{metric.label}</span>
                  </div>
                ))
              ) : (
                <>
                  <div className="flex flex-col gap-1 border-l-2 border-violet-500/40 pl-4">
                    <span className="text-2xl md:text-3xl font-bold grad-text leading-none">100%</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Success Delivery</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l-2 border-violet-500/40 pl-4">
                    <span className="text-2xl md:text-3xl font-bold grad-text leading-none">Sub-second</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Speed Performance</span>
                  </div>
                </>
              )}
            </div>

            {/* SVG graph */}
            <div className="glass-card border border-white/5 rounded-2xl p-5 mt-4">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">Performance Trend Chart</p>
              <svg viewBox="0 0 400 150" className="w-full h-44 overflow-visible">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c6dfb" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#7c6dfb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="70" x2="400" y2="70" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="110" x2="400" y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <path
                  d="M 10 130 C 60 110, 100 80, 150 90 C 200 100, 250 50, 300 40 C 350 30, 380 15, 390 10 L 390 130 Z"
                  fill="url(#chartGradient)"
                />
                <path
                  d="M 10 130 C 60 110, 100 80, 150 90 C 200 100, 250 50, 300 40 C 350 30, 380 15, 390 10"
                  fill="none"
                  stroke="#7c6dfb"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="10" cy="130" r="4" fill="#ffffff" stroke="#7c6dfb" strokeWidth="2" />
                <circle cx="150" cy="90" r="4" fill="#ffffff" stroke="#7c6dfb" strokeWidth="2" />
                <circle cx="300" cy="40" r="4" fill="#ffffff" stroke="#7c6dfb" strokeWidth="2" />
                <circle cx="390" cy="10" r="4" fill="#ffffff" stroke="#7c6dfb" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Client Feedback */}
          {project.CLIENT_FEEDBACK && (
            <div className="flex flex-col gap-6 justify-between">
              <div>
                <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">06. Client Feedback</span>
                <h2 className="display-font text-2xl md:text-3xl font-bold mt-2">Client Testimonial</h2>
              </div>

              {/* Quote block */}
              <div className="glass-card border border-white/5 rounded-2xl p-8 flex flex-col gap-6 relative flex-1 mt-6">
                <span className="text-violet-400 text-6xl font-serif leading-none absolute top-4 left-6 select-none opacity-30">“</span>
                <p className="text-xs md:text-sm text-gray-300 italic leading-relaxed relative z-10 pt-4">
                  {project.CLIENT_FEEDBACK.quote}
                </p>

                <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-violet-600/20 border border-violet-500/20 flex items-center justify-center text-xs font-bold text-violet-400">
                    {project.CLIENT_FEEDBACK.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{project.CLIENT_FEEDBACK.name}</h4>
                    <p className="text-[10px] text-gray-500">{project.CLIENT_FEEDBACK.role}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 07. Next / Previous Project Navigation */}
        {(project.PREV_PROJECT || project.NEXT_PROJECT) && (
          <section className="py-16 border-t border-white/5">
            <div>
              <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em] font-semibold">07. Next / Previous Project</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {/* Previous Project */}
              {project.PREV_PROJECT ? (
                <Link
                  href={`/projects/${project.PREV_PROJECT.ID}`}
                  className="glass-card border border-white/5 rounded-2xl p-6 hover:border-violet-500/20 transition group flex items-center justify-between text-left"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                      <ArrowLeft size={10} /> Previous Project
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">
                      {project.PREV_PROJECT.TITLE}
                    </h3>
                    <span className="text-[10px] text-violet-400 font-semibold mt-2 group-hover:underline">View Project</span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-white/5 transition">
                    <ArrowLeft size={16} />
                  </div>
                </Link>
              ) : (
                <div className="glass-card border border-white/5 rounded-2xl p-6 opacity-40 flex items-center justify-center">
                  <span className="text-xs text-gray-500">No Previous Project</span>
                </div>
              )}

              {/* Next Project */}
              {project.NEXT_PROJECT ? (
                <Link
                  href={`/projects/${project.NEXT_PROJECT.ID}`}
                  className="glass-card border border-white/5 rounded-2xl p-6 hover:border-violet-500/20 transition group flex items-center justify-between text-left"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                      Next Project <ArrowRight size={10} />
                    </span>
                    <h3 className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">
                      {project.NEXT_PROJECT.TITLE}
                    </h3>
                    <span className="text-[10px] text-violet-400 font-semibold mt-2 group-hover:underline">View Project</span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-white/5 transition">
                    <ArrowRight size={16} />
                  </div>
                </Link>
              ) : (
                <div className="glass-card border border-white/5 rounded-2xl p-6 opacity-40 flex items-center justify-center">
                  <span className="text-xs text-gray-500">No Next Project</span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Let's Talk CTA Section */}
        <section className="mt-16 bg-gradient-to-r from-violet-900/40 to-fuchsia-900/10 border border-white/5 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violet-600/5 to-fuchsia-600/5" />
          
          <div className="flex flex-col gap-3 relative z-10 max-w-xl text-center md:text-left">
            <h2 className="display-font text-2xl md:text-3xl font-bold">Have a project in mind?</h2>
            <p className="text-xs md:text-sm text-gray-400">Let's build something amazing together. Reach out for custom software, web design, or API solutions.</p>
          </div>

          <Link
            href="/#contact"
            className="grad-btn px-8 py-3.5 rounded-full text-xs font-semibold hover:scale-105 transition-transform flex items-center gap-2 relative z-10 text-white"
          >
            <span>Let's Talk</span>
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-12 border-t border-white/5 mt-16 text-center text-xs text-gray-600 relative z-10">
        <p>&copy; {new Date().getFullYear()} Md. Juwel Rana. All rights reserved.</p>
      </footer>
    </div>
  );
}
