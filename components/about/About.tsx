"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, useMotionValue } from 'framer-motion';
import { fadeIn, slideUp, staggerContainer, slideRight, container } from '../../animations/variants';
import { aboutData } from '../../data/index';

// Sub-components
import AboutGlow from './AboutGlow';
import AboutStats from './AboutStats';
import AboutCard from './AboutCard';

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Reduced intensity for a more "premium" feel (150 -> 100, -100 -> 70)
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-70, 70]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [0.95, 1.05]);

  // Section entry blur transition
  const blurValue = useTransform(scrollYProgress, [0, 0.2], [10, 0]);
  const opacityValue = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  const { badge, title, subtitle, description } = aboutData.content;

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-16 sm:py-24 md:py-32 overflow-hidden bg-black/50 light:bg-[var(--bg-secondary)] transition-colors duration-300"
      aria-labelledby="about-heading"
    >
      {/* Optimized Mouse Glow (60fps) */}
      {!shouldReduceMotion && <AboutGlow />}

      <motion.div
        style={{
          filter: shouldReduceMotion ? "none" : `blur(${blurValue}px)`,
          opacity: opacityValue,
          willChange: "filter, opacity"
        }}
        className="container px-4 mx-auto relative z-10 max-w-7xl"
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col items-center"
        >
          {/* Section Header */}
          <motion.div variants={fadeIn} className="inline-block mb-6">
            <span className="px-5 py-2 rounded-full border border-white/10 light:border-black/10 bg-white/5 light:bg-black/5 text-sm font-semibold tracking-widest text-blue-400 light:text-blue-600 backdrop-blur-md uppercase shadow-lg shadow-blue-500/10 light:shadow-none transition-all">
              {badge}
            </span>
          </motion.div>

          <motion.h2 
            id="about-heading"
            variants={slideUp}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-12 sm:mb-16 md:mb-20 text-center tracking-tight text-white light:text-[var(--text-primary)] drop-shadow-2xl light:drop-shadow-none px-4 transition-colors"
          >
            {title.split(' ')[0]} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 light:from-blue-600 light:via-cyan-600 light:to-sky-600 transition-all">{title.split(' ')[1]}</span> {title.split(' ').slice(2).join(' ')}
          </motion.h2>

          <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 md:gap-16 items-center w-full">
            {/* Left Content */}
            <motion.div
              variants={slideRight}
              className="lg:col-span-6 space-y-8"
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-white light:text-[var(--text-primary)] mb-6 transition-colors">
                {subtitle.split(' — ')[0]} — <span className="text-gray-400 light:text-gray-500 italic font-serif transition-colors">{subtitle.split(' — ')[1]}</span>
              </h3>

              <div className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
                {description.map((text, i) => (
                  <p key={i} className={i === 2 ? "text-gray-400 light:text-gray-500 text-sm sm:text-base border-l-2 border-blue-500 light:border-blue-600 pl-4 py-1" : "text-sm sm:text-lg text-gray-300 light:text-gray-600 transition-colors"}>
                    {text}
                  </p>
                ))}
              </div>


              {/* Dynamic Stats with Counter */}
              <AboutStats stats={aboutData.stats} />
            </motion.div>

            {/* Right Visual Element with 3D Tilt */}
            <AboutCard
              y1={shouldReduceMotion ? useMotionValue(0) : y1}
              y2={shouldReduceMotion ? useMotionValue(0) : y2}
              scaleImage={shouldReduceMotion ? useMotionValue(1) : scaleImage}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
