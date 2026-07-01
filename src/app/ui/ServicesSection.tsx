"use client";
import React from "react";
import { Laptop, Database, Globe, Cpu } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Laptop,
    title: "Full-Stack Development",
    description: "End-to-end web architectures built using ASP.NET Core, Next.js, and Node.js. Tailored for extreme speed, scalability, and robust security.",
    tech: ["C#", ".NET Core", "React", "Next.js"]
  },
  {
    icon: Globe,
    title: "Futuristic UI/UX Engineering",
    description: "Responsive, custom interfaces designed from scratch using Tailwind CSS, glassmorphism, and high-fidelity 3D interactions.",
    tech: ["Tailwind CSS", "Framer Motion", "Three.js"]
  },
  {
    icon: Cpu,
    title: "API Design & Integrations",
    description: "Building production-grade, highly secure RESTful APIs, third-party payment gateways, and real-time WebSockets modules.",
    tech: ["REST APIs", "WebSockets", "JWT", "Swagger"]
  },
  {
    icon: Database,
    title: "Database & Cloud Architecture",
    description: "Relational and non-relational database design, data modeling, ORM setups (EF Core, Prisma), and containerized Docker deployments.",
    tech: ["PostgreSQL", "SQL Server", "Docker", "AWS"]
  }
];

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  };

  return (
    <section id="services" className="py-20 border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/4 w-[350px] h-[350px] bg-violet-700/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Heading */}
        <motion.div className="mb-14" variants={itemVariants}>
          <p className="text-violet-400 tracking-[0.2em] text-xs font-semibold mb-3 uppercase">
            WHAT I OFFER
          </p>
          <h2 className="display-font text-3xl md:text-4xl font-bold">
            Professional <span className="grad-text">Services</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                className="glass-card rounded-2xl p-6 md:p-8 flex flex-col justify-between group hover:border-violet-500/25 transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -4 }}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-6 group-hover:scale-110 group-hover:bg-violet-500 group-hover:text-white transition-all duration-300">
                    <Icon size={22} />
                  </div>
                  
                  <h3 className="font-semibold text-lg text-white group-hover:text-violet-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-6 pt-6 border-t border-white/5">
                  {service.tech.map((t, idx) => (
                    <span 
                      key={idx}
                      className="text-[10px] font-semibold bg-white/[0.02] border border-white/[0.04] text-gray-400 px-2 py-0.5 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
