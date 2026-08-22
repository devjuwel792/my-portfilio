"use client";
import React from "react";
import { X, Sparkles, Film } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  title?: string;
  description?: string;
}

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl = "/hero-bg.mp4",
  title = "Project Showcase & Video Overview",
  description = "High-definition interactive video showcase featuring full stack architecture, UI animations, and design workflows.",
}: VideoModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-4xl bg-[#0e0b1c] border border-violet-500/30 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-400" />
                <h3 className="font-semibold text-base sm:text-lg text-white font-mono">{title}</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Video Player Frame */}
            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
              <video
                key={videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              >
                <source src={videoUrl} type="video/mp4" />
                <source src="/hero-bg.mp4" type="video/mp4" />
                <source src="/hero-bg2.mp4" type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            {/* Modal Footer Description */}
            <div className="p-6 bg-[#090713] border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-2xl">{description}</p>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-violet-300 bg-violet-500/10 px-3 py-1.5 rounded-full border border-violet-500/20 whitespace-nowrap">
                <Film size={12} />
                <span>Local HD Video</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
