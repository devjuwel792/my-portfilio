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
  <aside className="hidden fixed top-1/2 -translate-y-1/2 left-16 lg:flex flex-col items-center px-3 rounded-full py-8 border border-white/5 bg-[#060608]/80 backdrop-blur-md z-50">
  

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

    
    </aside>
  );
}
