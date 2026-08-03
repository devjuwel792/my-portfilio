"use client";
import React, { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header className="max-w-7xl mx-auto flex justify-between py-6">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div
          onClick={() => handleLinkClick("home")}
          className="lg:hidden w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-sm select-none cursor-pointer"
        >
          JR
        </div>
        <span
          onClick={() => handleLinkClick("home")}
          className="font-semibold tracking-[0.15em] text-sm cursor-pointer hover:opacity-85 select-none"
        >
          JUWEL RANA
        </span>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-9 text-sm text-gray-400">
        {links.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={cn(
                "hover:text-white transition relative pb-1 cursor-pointer font-medium",
                isActive ? "text-white" : "text-gray-400"
              )}
            >
              {link.label}
              {isActive && (
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 nav-dot" />
              )}
            </button>
          );
        })}
      </nav>

      {/* CTA Button & Mobile Menu Toggle */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => handleLinkClick("contact")}
          className="glass flex items-center gap-2 p-1.5 sm:pl-5 sm:pr-1.5 rounded-full text-xs font-semibold hover:bg-white/5 transition group"
        >
          <span className="hidden sm:inline">Let's Talk</span>
          <span className="grad-btn w-7 h-7 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
            <ArrowUpRight size={13} className="text-white" strokeWidth={3} />
          </span>
        </button>

        {/* Mobile Hamburguer Menu */}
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
        <div className="absolute top-20 left-0 right-0 glass-card rounded-2xl p-6 flex flex-col gap-4 md:hidden animate-in fade-in slide-in-from-top-4 duration-200 z-50">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={cn(
                  "text-left py-2 px-3 rounded-lg hover:bg-white/5 transition font-medium",
                  isActive ? "text-violet-400 bg-violet-500/5" : "text-gray-300"
                )}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
