"use client";

import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { hoverScale } from '../../animations/variants';

interface StatProps {
  label: string;
  value: number;
  suffix: string;
  gradient: string;
  hoverGradient: string;
}

const StatItem = ({ label, value, suffix, gradient, hoverGradient }: StatProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      animate(count, value, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, value, count]);

  return (
    <motion.div
      ref={ref}
      whileHover={hoverScale}
      className="space-y-3 cursor-default group"
    >
      <h4 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br ${gradient} light:from-slate-700 light:to-slate-900 group-hover:${hoverGradient} light:group-hover:from-blue-600 light:group-hover:to-cyan-600 transition-all duration-500 select-none`}>
        <motion.span>{rounded}</motion.span>{suffix}
      </h4>
      <p className="text-xs text-gray-500 light:text-gray-400 uppercase tracking-[0.2em] font-medium transition-colors group-hover:text-gray-300 light:group-hover:text-gray-800">
        {label}
      </p>
    </motion.div>
  );
};

export default function AboutStats({ stats }: { stats: StatProps[] }) {
  return (
    <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 gap-6 sm:gap-8 pt-6 sm:pt-8 border-t border-white/5 light:border-black/5 mt-6 sm:mt-8 w-full transition-colors">
      {stats.map((stat, index) => (
        <StatItem key={index} {...stat} />
      ))}
    </div>
  );
}
