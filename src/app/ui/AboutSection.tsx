"use client";
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import Image from "next/image";

const experiences = [
  {
    role: "Frontend Developer",
    company: "Join Venture AI",
    duration: "Sep 2025 – Present",
    location: "Dhaka, Bangladesh",
    points: [
      "Built responsive, user-friendly interfaces using modern UI/UX practices.",
      "Developed and maintained course selling and e-commerce platform interfaces.",
      "Integrated REST APIs for dynamic features (courses, products, user panels).",
    ],
  },
  {
    role: "Full Stack Web Developer",
    company: "Starsoft Ltd",
    duration: "Jan 2025 – Sep 2025",
    location: "Dhaka, Bangladesh",
    points: [
      "Developed Point of Sale (POS) and e-commerce systems with React.js frontend & .NET Core backend APIs.",
      "Engineered high-performance RESTful APIs connected to PostgreSQL databases.",
      "Collaborated with product designers to boost system application responsiveness by 35%.",
    ],
  },
  {
    role: "Full Stack Web Developer",
    company: "SoftTask",
    duration: "Feb 2024 – Dec 2024",
    location: "Dhaka, Bangladesh",
    points: [
      "Used C#, ASP.NET Core, and React.js to build and maintain scalable enterprise web applications.",
      "Coordinated with product managers to deliver optimized database architectures.",
    ],
  },
];

const education = [
  {
    degree: "B.Sc. in Computer Science and Engineering",
    school: "Northern University Bangladesh",
    duration: "2025 – Present",
    location: "Dhaka, Bangladesh",
    details: "Focusing on advanced software engineering, system designs, and intelligence frameworks.",
  },
  {
    degree: "Diploma in Computer Technology",
    school: "Dinajpur Polytechnic Institute",
    duration: "2019 – 2023",
    location: "Dinajpur, Bangladesh",
    details: "Graduated with 3.80 / 4.00 CGPA. Core foundations in programming languages, databases, and computer systems.",
  },
];

export default function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] } },
  };

  return (
    <section id="about" className="py-20 bg-[#020210] relative">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-violet-700/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        className="lg:max-w-6xl w-full mx-auto px-6 md:px-0"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Title */}
        <motion.div className="mb-14" variants={itemVariants}>
          <p className="text-violet-400 tracking-[0.2em] text-xs font-semibold mb-3 uppercase">
            MY JOURNEY
          </p>
          <h2 className="display-font text-3xl md:text-4xl font-bold">
            About <span className="grad-text">Me</span> &amp; My <span className="grad-text">Experience</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Bio Column */}
          <motion.div className="lg:col-span-5 flex flex-col gap-8" variants={itemVariants}>
            <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col gap-6 h-full justify-between">
              <div>
                <Image src={'/profile.jpeg'} alt="Profile Picture" width={520} height={520} className="w-full mb-4" />
                <h3 className="text-xl font-semibold mb-4 text-white">Who I Am</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  I'm a passionate <strong>Full Stack Web Developer</strong> with a strong track record of crafting 
                  responsive, clean, and highly performant web applications. 
                  My background spans enterprise level ERP solutions, e-learning management platforms, 
                  and highly optimized backend microservices.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  I specialize in bridging the gap between elegant client interfaces (React/Next.js) and 
                  robust, high-volume server infrastructures (ASP.NET Core / Node.js).
                </p>
              </div>

              {/* Core Skill Pills */}
              <div className="border-t border-white/5 pt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Core Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {["ASP.NET Core", "C#", "Next.js", "React.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Docker", "REST APIs"].map((skill, index) => (
                    <span 
                      key={index} 
                      className="text-[11px] font-semibold bg-violet-500/10 text-violet-400 border border-violet-500/20 px-2.5 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Timelines Column */}
          <motion.div className="lg:col-span-7 flex flex-col gap-10" variants={itemVariants}>
            {/* Work Experience Timeline */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Briefcase className="text-violet-400" size={20} />
                <h3 className="text-lg font-semibold text-white">Work Experience</h3>
              </div>

              <div className="flex flex-col gap-6 border-l border-white/10 pl-6 ml-2 relative">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative group">
                    {/* Node Dot */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#060608] border-2 border-violet-500 group-hover:bg-violet-500 transition-colors" />
                    
                    <div className="glass-card rounded-xl p-5 hover:border-violet-500/20 transition-all duration-300">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                        <div>
                          <h4 className="font-semibold text-sm bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                            {exp.role}
                          </h4>
                          <p className="text-xs font-medium bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{exp.company}</p>
                        </div>
                        <div className="flex flex-col items-end text-[10px] text-gray-500">
                          <span className="flex items-center gap-1"><Calendar size={10} /> {exp.duration}</span>
                          <span className="flex items-center gap-1 mt-0.5"><MapPin size={10} /> {exp.location}</span>
                        </div>
                      </div>
                      <ul className="list-disc list-inside text-xs text-gray-400 leading-relaxed flex flex-col gap-1">
                        {exp.points.map((pt, pIdx) => (
                          <li key={pIdx} className="list-none flex gap-1.5 items-start">
                            <span className="text-violet-400 mt-1.5 w-1 h-1 rounded-full bg-violet-400 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Timeline */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="text-violet-400" size={20} />
                <h3 className="text-lg font-semibold text-white">Education</h3>
              </div>

              <div className="flex flex-col gap-6 border-l border-white/10 pl-6 ml-2 relative">
                {education.map((edu, index) => (
                  <div key={index} className="relative group">
                    {/* Node Dot */}
                    <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#060608] border-2 border-violet-500 group-hover:bg-violet-500 transition-colors" />
                    
                    <div className="glass-card rounded-xl p-5 hover:border-violet-500/20 transition-all duration-300">
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                        <div>
                          <h4 className="font-semibold text-sm text-white group-hover:text-violet-400 transition-colors">
                            {edu.degree}
                          </h4>
                          <p className="text-xs text-gray-400 font-medium">{edu.school}</p>
                        </div>
                        <div className="flex flex-col items-end text-[10px] text-gray-500">
                          <span className="flex items-center gap-1"><Calendar size={10} /> {edu.duration}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{edu.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
