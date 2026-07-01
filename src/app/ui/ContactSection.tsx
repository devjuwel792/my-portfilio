"use client";
import React, { useState } from "react";
import { Mail, Github, Linkedin, Send, MessageSquare, User, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    
    setStatus("sending");
    // Simulate sending API request
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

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
    <section id="contact" className="py-20 border-t border-white/5 relative">
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-purple-700/5 rounded-full blur-[140px] pointer-events-none" />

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
            GET IN TOUCH
          </p>
          <h2 className="display-font text-3xl md:text-4xl font-bold">
            Let's <span className="grad-text">Connect</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Column: Contact details */}
          <motion.div className="lg:col-span-5 flex flex-col gap-6" variants={itemVariants}>
            <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col gap-6">
              <h3 className="text-xl font-semibold text-white">Contact Information</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Have an exciting project you want to build, need help with scaling, or just want to say hi? 
                Feel free to reach out. I reply within 1 hour!
              </p>

              <div className="flex flex-col gap-5 mt-4">
                <a
                  href="mailto:developerjuwel792@gmail.com"
                  className="flex items-center gap-4 text-gray-300 hover:text-violet-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-violet-400 group-hover:border-violet-500/20 transition-all">
                    <Mail size={16} />
                  </div>
                  <div className="text-xs md:text-sm">
                    <p className="text-[10px] uppercase font-bold text-gray-500">Email Me</p>
                    <p className="font-medium mt-0.5">developerjuwel792@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://github.com/devjuwel792"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-gray-300 hover:text-violet-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-violet-400 group-hover:border-violet-500/20 transition-all">
                    <Github size={16} />
                  </div>
                  <div className="text-xs md:text-sm">
                    <p className="text-[10px] uppercase font-bold text-gray-500">GitHub</p>
                    <p className="font-medium mt-0.5">github.com/devjuwel792</p>
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/dev-juwel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-gray-300 hover:text-violet-400 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-violet-400 group-hover:border-violet-500/20 transition-all">
                    <Linkedin size={16} />
                  </div>
                  <div className="text-xs md:text-sm">
                    <p className="text-[10px] uppercase font-bold text-gray-500">LinkedIn</p>
                    <p className="font-medium mt-0.5">linkedin.com/in/dev-juwel</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div className="lg:col-span-7" variants={itemVariants}>
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8 flex flex-col gap-6">
              <h3 className="text-xl font-semibold text-white">Send Message</h3>

              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Your Name
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Your Email
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Message
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-4 text-gray-500">
                    <MessageSquare size={16} />
                  </span>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Let's talk about..."
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all duration-300 resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="grad-btn w-full py-3.5 rounded-xl font-semibold text-xs text-white uppercase tracking-wider flex items-center justify-center gap-2 mt-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer group"
              >
                {status === "idle" && (
                  <>
                    <span>Send Message</span>
                    <Send size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
                {status === "sending" && <span>Sending Message...</span>}
                {status === "success" && <span>Message Sent Successfully!</span>}
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
