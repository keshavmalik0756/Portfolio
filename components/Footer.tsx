"use client";

import React from 'react';
import { motion, Variants, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, ArrowUpRight, Cpu, Globe, Zap } from 'lucide-react';
import { SOCIALS } from '../constants/socialLinks';
import { ROUTES } from '../constants/routes';
import { fadeIn, slideUp, staggerContainer } from '../animations/variants';
import { MagneticButton } from './ui/MagneticButton';

/* ================= VARIANTS ================= */

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.04,
      type: "spring",
      stiffness: 150,
      damping: 12,
    },
  }),
};

/* ================= UTILS ================= */

const AnimatedText = ({ text, className }: { text: string; className?: string }) => {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (char === " " ? (
        <span key={i}>&nbsp;</span>
      ) : (
        <motion.span
          key={i}
          custom={i}
          variants={letterVariants}
          className="inline-block"
        >
          {char}
        </motion.span>
      )))}
    </span>
  );
};

export default function Footer() {
  const socialIcons: Record<string, any> = {
    Github: Github,
    Linkedin: Linkedin,
    Mail: Mail,
  };

  const quickLinks = [
    { name: 'About', href: ROUTES.ABOUT },
    { name: 'Projects', href: ROUTES.PROJECTS },
    { name: 'Skills', href: ROUTES.SKILLS },
    { name: 'Contact', href: ROUTES.CONTACT },
  ];

  // Mouse movement for background mesh (Subtle Parallax)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const moveX = useTransform(springX, [-1, 1], [-40, 40]);
  const moveY = useTransform(springY, [-1, 1], [-40, 40]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth) * 2 - 1);
    mouseY.set((clientY / innerHeight) * 2 - 1);
  };

  return (
    <footer
      onMouseMove={handleMouseMove}
      className="relative pt-32 pb-12 overflow-hidden bg-[#050505] light:bg-[var(--bg-secondary)] border-t border-white/[0.03] light:border-[var(--border-color)] transition-all duration-300"
    >
      {/* 🔮 Cinematographic Background Engine */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <motion.div
          style={{ x: moveX, y: moveY }}
          className="absolute top-[-10%] left-1/4 w-[600px] h-[400px] bg-blue-600/10 light:bg-blue-400/5 blur-[150px] mix-blend-screen light:mix-blend-multiply opacity-50 transition-all duration-300"
        />
        <motion.div
          style={{ x: -moveX, y: -moveY }}
          className="absolute bottom-[-10%] right-1/4 w-[600px] h-[400px] bg-cyan-600/10 light:bg-sky-400/5 blur-[150px] mix-blend-screen light:mix-blend-multiply opacity-50 transition-all duration-300"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150" />
      </div>

      <div className="container px-6 mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12 lg:gap-24 mb-24"
        >
          {/* 🏢 Brand Engine Column */}
          <motion.div variants={slideUp} className="md:col-span-5 space-y-8 flex flex-col items-center md:items-start text-center md:text-left">
            <motion.div
              className="group cursor-pointer flex flex-col gap-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="relative w-12 h-12 rounded-2xl bg-white flex items-center justify-center p-[2px] overflow-hidden group-hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-500">
                  <div className="absolute inset-0 animate-spin-slow bg-gradient-to-tr from-cyan-400 via-transparent to-blue-500" />
                  <div className="relative w-full h-full bg-black light:bg-white rounded-[14px] flex items-center justify-center transition-colors">
                    <div className="w-5 h-5 bg-white light:bg-black rounded-full group-hover:scale-90 transition-all" />
                  </div>
                </div>
                <h3 className="text-3xl font-black tracking-tight text-white light:text-[var(--text-primary)] uppercase italic">
                  <AnimatedText text="Keshav" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 ml-1">.Dev</span>
                </h3>
              </div>
              <div className="h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-cyan-400 to-transparent transition-all duration-700 ease-in-out" />
            </motion.div>

            <p className="text-gray-400 light:text-gray-600 text-lg leading-relaxed max-w-sm">
              Architecting <span className="text-white light:text-[var(--text-primary)]">production-scale systems</span> and AI experiences with a focus on high-performance and modern design aesthetics.
            </p>

            <div className="flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] light:bg-black/[0.03] border border-white/[0.05] light:border-black/10 backdrop-blur-md">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
              </div>
              <span className="text-sm text-gray-300 light:text-gray-600 font-semibold tracking-wide uppercase">System Global Status: <span className="text-green-400 light:text-green-600">Stable</span></span>
            </div>
          </motion.div>

          {/* 🗺️ Navigation Column */}
          <motion.div variants={slideUp} className="md:col-span-3 space-y-8">
            <h4 className="flex items-center gap-2 text-white font-black uppercase tracking-[0.3em] text-[10px] opacity-40 justify-center md:justify-start">
              <Globe className="w-3 h-3" />
              Navigation
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 light:text-gray-500 hover:text-white light:hover:text-blue-600 transition-all duration-500 flex items-center justify-center md:justify-start gap-2 group text-base sm:text-lg font-medium"
                  >
                    <span className="w-0 group-hover:w-1.5 h-[1.5px] bg-cyan-400 light:bg-blue-600 transition-all duration-300" />
                    {link.name}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-cyan-400 light:text-blue-600" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ⚡ Social & CTA Hub */}
          <motion.div variants={slideUp} className="md:col-span-4 space-y-8 flex flex-col items-center md:items-start">
            <h4 className="flex items-center gap-2 text-white font-black uppercase tracking-[0.3em] text-[10px] opacity-40">
              <Zap className="w-3 h-3" />
              Social Frequency
            </h4>

            <div className="flex items-center gap-4">
              {SOCIALS.map((social) => {
                const Icon = socialIcons[social.icon];
                if (!Icon) return null;
                return (
                  <MagneticButton key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-2xl bg-white/[0.03] light:bg-black/[0.05] border border-white/10 light:border-black/10 flex items-center justify-center text-gray-500 light:text-gray-600 hover:text-cyan-400 light:hover:text-blue-600 hover:border-cyan-400/40 light:hover:border-blue-400/40 transition-all duration-500 relative group overflow-hidden"
                      title={social.label}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <Icon className="w-6 h-6 z-10" />
                    </a>
                  </MagneticButton>
                );
              })}
            </div>

            <motion.a
              href={ROUTES.CONTACT}
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-8 py-4 rounded-2xl bg-white light:bg-black text-black light:text-white font-black text-sm uppercase tracking-widest overflow-hidden transition-all flex items-center gap-3 shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              <span>Initialize Project</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* 🏛️ Infrastructure Monitoring Bar */}
        <motion.div
          variants={fadeIn}
          className="pt-12 border-t border-white/[0.05] light:border-black/10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0"
        >
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="text-gray-500 light:text-gray-600 text-xs font-medium tracking-tight">
              © {new Date().getFullYear()} — Keshav Malik. All Rights Reserved.
            </div>
            <div className="text-gray-600 text-[10px] uppercase tracking-widest font-black">
              Deployed via <span className="text-blue-500/80 hover:text-blue-500 transition-colors cursor-help">Vercel V3 Engine</span>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3 group">
              <Cpu className="w-4 h-4 text-gray-600 group-hover:text-cyan-400 transition-colors" />
              <div className="flex flex-col text-[10px]">
                <span className="text-gray-500 font-bold uppercase tracking-tighter">Stack</span>
                <span className="text-gray-400 font-medium">Next.js 14 / TS</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-red-500/40 animate-pulse" />
              <div className="flex flex-col text-[10px]">
                <span className="text-gray-500 font-bold uppercase tracking-tighter">Powered By</span>
                <span className="text-gray-400 font-medium">Creativity</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
