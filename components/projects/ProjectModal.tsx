"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Github, Globe, Code2, Cpu, Rocket, ChevronRight } from "lucide-react";
import React, { useEffect } from "react";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: {
    id: number | string;
    title: string;
    description: string;
    impact?: string[];
    technologies: string[];
    githubUrl: string;
    liveUrl: string;
  } | null;
}

export const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 light:bg-white/90 backdrop-blur-xl transition-colors duration-300"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden bg-[#0a0a0b] light:bg-white border border-white/10 light:border-black/5 rounded-[2rem] sm:rounded-[3rem] shadow-[0_0_100px_rgba(34,211,238,0.1)] light:shadow-[var(--shadow-soft)] flex flex-col transition-all duration-300"
          >
            {/* Header Glow */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-3 rounded-2xl bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 text-white light:text-[var(--text-primary)] hover:bg-white/10 light:hover:bg-black/10 hover:scale-110 transition-all active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="p-8 sm:p-12 md:p-16 space-y-12">
                {/* Header Section */}
                <div className="space-y-6">
                  <div className="flex flex-wrap gap-3">
                    {project.technologies.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="px-4 py-1.5 rounded-full bg-cyan-500/10 light:bg-sky-500/5 border border-cyan-500/30 light:border-sky-500/20 text-[10px] font-black tracking-widest text-cyan-400 light:text-sky-600 uppercase transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white light:text-[var(--text-primary)] tracking-tighter leading-tight italic transition-colors">
                    {project.title.split('—')[0]}
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 light:from-blue-600 light:via-sky-600 light:to-cyan-600">
                      {project.title.split('—')[1] || ''}
                    </span>
                  </h2>
                </div>

                <div className="grid lg:grid-cols-12 gap-12">
                  {/* Left Column: Description & Impact */}
                  <div className="lg:col-span-7 space-y-12">
                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-white/40 light:text-gray-400 uppercase tracking-[0.3em] text-xs font-black transition-colors">
                        <Code2 className="w-4 h-4 text-cyan-500 light:text-blue-600" />
                        Project Narrative
                      </div>
                      <p className="text-xl text-gray-400 light:text-gray-600 leading-relaxed font-light transition-colors">
                        {project.description}
                      </p>
                    </div>

                    {project.impact && (
                      <div className="space-y-8">
                        <div className="flex items-center gap-3 text-white/40 light:text-gray-400 uppercase tracking-[0.3em] text-xs font-black transition-colors">
                          <Rocket className="w-4 h-4 text-blue-500 light:text-sky-600" />
                          Key Impact & Engineering Results
                        </div>
                        <div className="grid gap-4">
                          {project.impact.map((item, i) => (
                            <motion.div 
                              key={i}
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="group p-6 rounded-2xl bg-white/[0.03] light:bg-black/[0.02] border border-white/5 light:border-black/5 hover:border-cyan-500/30 light:hover:border-sky-500/30 transition-all flex items-start gap-4"
                            >
                              <div className="w-8 h-8 rounded-full bg-cyan-500/10 light:bg-sky-500/5 border border-cyan-500/30 light:border-sky-500/10 flex items-center justify-center shrink-0 mt-1 transition-colors">
                                <ChevronRight className="w-4 h-4 text-cyan-400 light:text-sky-600" />
                              </div>
                              <span className="text-base sm:text-lg text-gray-300 light:text-gray-600 font-medium group-hover:text-white light:group-hover:text-[var(--text-primary)] transition-colors">
                                {item}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Meta & Actions */}
                  <div className="lg:col-span-5 space-y-8">
                    <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 space-y-8">
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-white/40 light:text-gray-400 uppercase tracking-[0.3em] text-xs font-black transition-colors">
                          <Cpu className="w-4 h-4 text-cyan-500 light:text-blue-600" />
                          Core Architecture
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <span 
                              key={idx} 
                              className="px-3 py-1.5 rounded-xl bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 text-xs text-gray-400 light:text-gray-500 font-medium transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center justify-center gap-3 px-8 py-5 bg-white light:bg-black text-black light:text-white font-black text-sm rounded-2xl transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] light:hover:shadow-[0_0_30px_rgba(0,0,0,0.1)]"
                        >
                          <Globe className="w-5 h-5" />
                          LAUNCH EXPERIENCE
                        </motion.a>
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center justify-center gap-3 px-8 py-5 bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 text-white light:text-[var(--text-primary)] font-black text-sm rounded-2xl transition-all"
                        >
                          <Github className="w-5 h-5" />
                          VIEW SOURCE CODE
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
