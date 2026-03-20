"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

/* ================= VARIANTS ================= */

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
};

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.03,
      type: "spring",
      stiffness: 150,
      damping: 10,
    },
  }),
};

/* ================= UTILS ================= */

const AnimatedText = ({ text, className }: { text: string; className?: string }) => {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i}
          variants={letterVariants}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

export const ProjectsHeader = () => {
  return (
    <div className="text-center mb-28 flex flex-col items-center relative z-10">
      {/* 🔥 Super-Advanced Header Section (Matching Hackathons) */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex items-center gap-4 mb-6"
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-cyan-500"
        />
        <span className="text-cyan-400 light:text-blue-600 text-[10px] md:text-xs tracking-[0.5em] uppercase font-black transition-colors">
          Selected Works
        </span>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: 64 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-[1px] bg-gradient-to-l from-transparent via-cyan-500/50 to-cyan-500"
        />
      </motion.div>

      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-4xl sm:text-6xl md:text-8xl font-black text-white light:text-[var(--text-primary)] leading-tight sm:leading-[0.9] tracking-tight mb-8"
      >
        <AnimatedText text="Real Work," className="block text-white light:text-[var(--text-primary)]" />
        <span className="relative inline-block pb-2">
          <AnimatedText
            text="Real Impact"
            className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 light:from-blue-600 light:via-sky-600 light:to-cyan-600 drop-shadow-[0_0_25px_rgba(34,211,238,0.2)]"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: "circOut" }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 origin-left transition-colors"
          />
        </span>
      </motion.h2>

      <motion.p
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="text-gray-400 light:text-gray-600 max-w-2xl text-base md:text-lg leading-relaxed font-medium px-4 transition-colors"
      >
        A selection of <span className="text-white light:text-[var(--text-primary)] transition-colors">production-grade applications</span> focused on performance, scalability, and
        <span className="text-cyan-400 light:text-blue-600 transition-colors"> real-world problem solving</span> — from AI systems to full-stack platforms.
      </motion.p>
    </div>
  );
};
