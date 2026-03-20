"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { ChevronRight } from "lucide-react";
import { heroData } from "@/data";

export const HeroContent = ({ mounted }: { mounted: boolean }) => {
  const prefersReducedMotion = useReducedMotion();

  // If user prefers reduced motion, we strip heavy animations
  const transitionSettings = prefersReducedMotion ? { duration: 0 } : { duration: 1, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <>
      {/* ✨ Ultra-Premium Badge */}
      <motion.div 
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30, scale: prefersReducedMotion ? 1 : 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...transitionSettings, delay: 0 }}
        className="mb-8 will-change-transform"
      >
        <div className="group relative flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 light:border-black/10 bg-white/[0.03] light:bg-black/[0.03] backdrop-blur-xl hover:bg-white/[0.08] light:hover:bg-black/[0.05] transition-all cursor-pointer overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.02)] light:shadow-[var(--shadow-soft)]">
          {/* ⚡ Animated Border Glow */}
          <div className="absolute inset-x-0 -bottom-px mx-auto w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <span className="relative flex h-2.5 w-2.5">
            {!prefersReducedMotion && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>}
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></span>
          </span>
          <h2 className="text-sm font-semibold text-gray-300 light:text-gray-600 tracking-widest uppercase text-xs">{heroData.badge}</h2>
          <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors group-hover:translate-x-1" />
        </div>
      </motion.div>

      {/* 👋 Personalized Intro */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.8 }}
        className="mb-4 text-gray-400 light:text-gray-500 font-medium tracking-widest uppercase text-xs md:text-sm flex items-center gap-3 will-change-transform"
      >
        <div className="w-10 h-[1px] bg-white/20 light:bg-black/10" />
        <span>Hi, I'm <span className="text-white light:text-[var(--accent-primary)] font-bold">{heroData.name}</span></span>
        <div className="w-10 h-[1px] bg-white/20 light:bg-black/10" />
      </motion.div>

      {/* 🧠 Heroic Heading */}
      <motion.div
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...transitionSettings, delay: 0.1 }}
        className="text-center relative will-change-transform"
      >
        <div className="absolute inset-0 blur-[100px] bg-gradient-to-r from-blue-600/30 via-cyan-600/30 to-blue-600/30 light:from-blue-600/10 light:via-cyan-600/10 light:to-blue-600/10 opacity-50 -z-10 rounded-full" />
        
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-black tracking-tighter leading-[1.1] sm:leading-[1.05] text-white light:text-[var(--text-primary)]">
          {heroData.headingLine1}
          <br />
          <span className="relative inline-block mt-4 pb-2">
            {!prefersReducedMotion && (
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent blur-3xl opacity-40 animate-pulse" aria-hidden="true" />
            )}
            <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 drop-shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              {heroData.headingLine2}
            </span>
          </span>
        </h1>
      </motion.div>

      {/* ✍️ Enhanced Typewriter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="mt-6 sm:mt-8 text-lg sm:text-2xl md:text-3xl font-light text-gray-400 light:text-gray-500 min-h-[40px] flex items-center justify-center gap-2 will-change-transform"
        aria-live="polite"
      >
        <span>I'm a</span>
        <div className="text-white light:text-[var(--accent-primary)] font-medium drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] light:drop-shadow-none">
          {mounted && !prefersReducedMotion ? (
            <Typewriter
              words={heroData.typewriterWords}
              loop
              cursor
              cursorStyle="_"
              typeSpeed={50}
              deleteSpeed={50}
              delaySpeed={2500}
            />
          ) : mounted && prefersReducedMotion ? (
            <span>{heroData.typewriterWords[0]}</span>
          ) : (
            <span className="opacity-0">{heroData.typewriterWords[0]}</span>
          )}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="mt-6 text-sm sm:text-base md:text-xl text-gray-400 light:text-gray-600 max-w-2xl mx-auto font-light leading-relaxed will-change-transform px-4"
      >
        {heroData.description}
      </motion.p>
    </>
  );
};
