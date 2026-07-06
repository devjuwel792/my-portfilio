"use client";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import CountUp from "@/components/CountUp";

export default function StatsBar() {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0, 0, 0.2, 1] as [number, number, number, number],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      className="glass-card rounded-2xl lg:max-w-7xl mx-auto px-6 lg:px-24 py-6 md:px-8 md:py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 items-center mb-6"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {/* Profile Column */}
      <motion.div className="flex items-center gap-4 col-span-1 sm:col-span-2 lg:col-span-1" variants={itemVariants}>
        <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-violet-500/50 bg-gradient-to-br from-violet-800 to-fuchsia-800 flex items-center justify-center text-lg font-semibold select-none">
          JR
        </div>
        <div>
          <p className="font-semibold text-sm text-white">Juwel Rana</p>
          <p className="text-xs text-gray-400">Full Stack Developer</p>
          <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-1">
            <MapPin size={11} className="text-violet-400" />
            Dhaka, Bangladesh
          </p>
        </div>
      </motion.div>

      {/* Metric 1 — Years Experience */}
      <motion.div className="stat-divider lg:pl-8 text-center lg:text-left" variants={itemVariants}>
        <p className="display-font text-3xl font-semibold text-white">
          <CountUp from={0} to={4} duration={2} delay={0.2} />
          <span>+</span>
        </p>
        <p className="text-[11px] uppercase tracking-wider text-gray-500 mt-1 font-semibold">Years Experience</p>
      </motion.div>

      {/* Metric 2 — Projects Delivered */}
      <motion.div className="stat-divider lg:pl-8 text-center lg:text-left" variants={itemVariants}>
        <p className="display-font text-3xl font-semibold text-white">
          <CountUp from={0} to={20} duration={2} delay={0.3} />
          <span>+</span>
        </p>
        <p className="text-[11px] uppercase tracking-wider text-gray-500 mt-1 font-semibold">Projects Delivered</p>
      </motion.div>

      {/* Metric 3 — Happy Clients */}
      <motion.div className="stat-divider lg:pl-8 text-center lg:text-left" variants={itemVariants}>
        <p className="display-font text-3xl font-semibold text-white">
          <CountUp from={0} to={15} duration={2} delay={0.4} />
          <span>+</span>
        </p>
        <p className="text-[11px] uppercase tracking-wider text-gray-500 mt-1 font-semibold">Happy Clients</p>
      </motion.div>

      {/* Metric 4 — Client Satisfaction */}
      <motion.div className="stat-divider lg:pl-8 text-center lg:text-left" variants={itemVariants}>
        <p className="display-font text-3xl font-semibold text-white">
          <CountUp from={0} to={100} duration={2.5} delay={0.5} />
          <span>%</span>
        </p>
        <p className="text-[11px] uppercase tracking-wider text-gray-500 mt-1 font-semibold">Client Satisfaction</p>
      </motion.div>
    </motion.section>
  );
}
