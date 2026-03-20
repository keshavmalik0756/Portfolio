"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  Variants,
} from "framer-motion";
import { hackathons } from "@/data";

/* ================= VARIANTS ================= */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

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

const FloatingNode = ({ mouseX, mouseY }: { mouseX: any; mouseY: any }) => {
  const xOffset = React.useMemo(() => Math.random() * 50 - 25, []);
  const yOffset = React.useMemo(() => Math.random() * 50 - 25, []);
  
  const x = useTransform(mouseX, [-0.5, 0.5], [xOffset, -xOffset]);
  const y = useTransform(mouseY, [-0.5, 0.5], [yOffset, -yOffset]);
  
  return (
    <motion.div
      style={{ x, y }}
      className="absolute w-1 h-1 bg-cyan-500/30 rounded-full blur-[1px]"
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: [0.2, 0.5, 0.2],
        scale: [1, 1.5, 1],
      }}
      transition={{ 
        duration: 3 + Math.random() * 4,
        repeat: Infinity,
        ease: "linear" 
      }}
    />
  );
};

/* ================= COMPONENT ================= */

const Hackathons = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = React.useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sectionRef.current) return;
    const { left, top, width, height } = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width - 0.5);
    mouseY.set((e.clientY - top) / height - 0.5);
  };

  return (
    <section 
      id="hackathons" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="py-32 relative overflow-hidden bg-[#050505] light:bg-[var(--bg-primary)] transition-colors duration-300"
    >
      {/* 🌌 Atmospheric Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-cyan-600/10 light:bg-cyan-400/5 blur-[150px] rounded-full transition-colors" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-blue-600/10 light:bg-sky-400/5 blur-[150px] rounded-full transition-colors" />
        
        {/* Floating tech nodes (Client Only) */}
        {mounted && Array.from({ length: 20 }).map((_, i) => (
          <div 
            key={i} 
            className="absolute"
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%` 
            }}
          >
            <FloatingNode mouseX={mouseX} mouseY={mouseY} />
          </div>
        ))}
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="container mx-auto px-6 relative z-10 max-w-7xl"
      >
        {/* 🔥 Super-Advanced Header Section */}
        <div className="text-center mb-28 flex flex-col items-center">
          <motion.div 
            variants={itemVariants} 
            className="flex items-center gap-4 mb-6"
          >
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-cyan-500"
            />
            <span className="text-cyan-400 light:text-blue-600 text-[10px] md:text-xs tracking-[0.5em] uppercase font-black transition-colors">
              Engineering Excellence
            </span>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-[1px] bg-gradient-to-l from-transparent via-cyan-500/50 to-cyan-500"
            />
          </motion.div>

          <h2 className="text-4xl sm:text-6xl md:text-8xl font-black text-white light:text-[var(--text-primary)] leading-tight sm:leading-[0.9] tracking-tight mb-8">
            <AnimatedText text="Hackathons &" className="block text-white light:text-[var(--text-primary)]" />
            <span className="relative inline-block pb-2">
              <AnimatedText 
                text="Achievements" 
                className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 light:from-blue-600 light:via-sky-600 light:to-cyan-600 drop-shadow-[0_0_25px_rgba(34,211,238,0.2)]" 
              />
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 1.2, ease: "circOut" }}
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 origin-left transition-colors"
              />
            </span>
          </h2>

          <motion.p 
            variants={itemVariants}
            className="text-gray-400 light:text-gray-600 max-w-2xl text-base md:text-lg leading-relaxed font-medium transition-colors"
          >
            A showcase of <span className="text-white light:text-[var(--text-primary)] transition-colors">high-intensity</span> problem solving and
            innovative architectural design in <span className="text-cyan-400 light:text-blue-600 transition-colors">competitive environments</span>.
          </motion.p>
        </div>

        {/* 🔥 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 items-stretch">
          {hackathons.map((hack) => (
            <motion.div key={hack.id} variants={itemVariants} className="h-full">
              <HackathonCard hack={hack} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Hackathons;

/* ================= ADVANCED CARD ================= */

const HackathonCard = ({ hack }: any) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const contentX = useTransform(mouseXSpring, [-0.5, 0.5], ["-5px", "5px"]);
  const contentY = useTransform(mouseYSpring, [-0.5, 0.5], ["-5px", "5px"]);

  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);
  const glareXSpring = useSpring(glareX, { stiffness: 300, damping: 30 });
  const glareYSpring = useSpring(glareY, { stiffness: 300, damping: 30 });

  const glareBackground = useMotionTemplate`
    radial-gradient(
      min(600px, 80vw) circle at ${glareXSpring}px ${glareYSpring}px,
      rgba(255, 255, 255, 0.12),
      transparent 80%
    )
  `;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
    glareX.set(e.clientX - rect.left);
    glareY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { x.set(0); y.set(0); setIsHovered(false); }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="relative flex flex-col h-full min-h-[480px] sm:min-h-[500px] w-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-[#0c0c0e] light:bg-white border border-white/[0.08] light:border-black/[0.05] transition-all duration-500 group cursor-pointer shadow-2xl"
    >
      <div className="relative h-[220px] sm:h-[260px] md:h-[300px] w-full shrink-0 overflow-hidden">
        <Image
          src={hack.image}
          alt={hack.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <motion.div
        className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: glareBackground }}
      />

      <motion.div 
        className="relative flex-1 z-30 p-5 sm:p-6 md:p-8 flex flex-col bg-black/20 light:bg-white/40 backdrop-blur-xl border-t border-white/[0.05] light:border-black/[0.05]"
        style={{ x: contentX, y: contentY }}
      >
        <div className="flex items-center justify-between mb-4 text-[10px] font-bold uppercase">
          <span className="px-3 py-1 rounded-lg bg-cyan-500/20 light:bg-sky-500/10 border border-cyan-500/30 light:border-sky-500/20 text-cyan-400 light:text-sky-600 tracking-widest transition-colors">
            {hack.highlight || "Achievement"}
          </span>
          <div className="flex items-center gap-1.5 text-gray-400 light:text-gray-500 tracking-tight transition-colors">
            <svg className="w-3.5 h-3.5 text-cyan-500 light:text-sky-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {hack.duration}
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-xl sm:text-2xl font-black text-white light:text-[var(--text-primary)] leading-tight group-hover:text-cyan-400 light:group-hover:text-sky-600 transition-colors duration-300">
            {hack.title}
          </h3>
          {hack.subtitle && (
            <p className="text-[11px] text-cyan-400/80 light:text-sky-600/80 font-bold uppercase tracking-[0.1em] mt-1.5 transition-colors">
              {hack.subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {hack.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 text-gray-500 light:text-gray-400 text-[9px] uppercase font-black transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="absolute top-6 right-6 z-40 w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
        <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full" />
        <svg className="w-4 h-4 text-cyan-400 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </div>

      <div className="absolute inset-0 rounded-[2rem] sm:rounded-[2.5rem] border border-white/0 group-hover:border-white/[0.15] transition-colors duration-700 pointer-events-none z-50" />
    </motion.div>
  );
};