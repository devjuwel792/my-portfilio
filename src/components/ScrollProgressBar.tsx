"use client";
import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 pointer-events-none bg-transparent">
      <motion.div
        className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 origin-left shadow-[0_0_12px_rgba(168,85,247,0.8)]"
        style={{ scaleX }}
      />
    </div>
  );
}
