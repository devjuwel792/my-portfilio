"use client";
import React from "react";
import { Home, User, Folder, Layers, Mail, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: Folder },
  { id: "services", label: "Services", icon: Layers },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden lg:flex flex-col items-center w-24 min-h-screen py-8 border-r border-white/5 relative bg-[#060608]/80 backdrop-blur-md sticky top-0 h-screen z-50">
      {/* Logo */}
      <div 
        className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-bold text-lg mb-14 shadow-lg shadow-violet-900/40 select-none cursor-pointer" 
        onClick={() => onNavigate("home")}
      >
        SS
      </div>

      {/* Nav List */}
      <nav className="flex flex-col gap-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn("sidebar-icon", isActive && "active")}
              title={item.label}
              aria-label={item.label}
            >
              <Icon size={20} strokeWidth={2} />
            </button>
          );
        })}
      </nav>

      {/* Scroll Down */}
      <div className="mt-auto flex flex-col items-center gap-4 text-[10px] tracking-widest text-gray-500 select-none">
        <span className="rotate-180" style={{ writingMode: "vertical-rl" }}>
          SCROLL DOWN
        </span>
        <ArrowDown size={14} className="animate-bounce text-violet-400 mt-1" />
      </div>
    </aside>
  );
}
