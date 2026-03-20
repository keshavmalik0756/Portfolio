"use client";

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';
import { slideLeft } from '../../animations/variants';

interface AboutCardProps {
  y1: MotionValue<number>;
  y2: MotionValue<number>;
  scaleImage: MotionValue<number>;
}

export default function AboutCard({ y1, y2, scaleImage }: AboutCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt MotionValues
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // Smooth Springs
  const springRotateX = useSpring(rotateX, { damping: 20, stiffness: 150 });
  const springRotateY = useSpring(rotateY, { damping: 20, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate rotation (-10 to 10 degrees)
    const x = (e.clientY - centerY) / (rect.height / 2);
    const y = (e.clientX - centerX) / (rect.width / 2);
    
    rotateX.set(-x * 12); // Negative to tilt towards mouse
    rotateY.set(y * 12);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div 
      variants={slideLeft}
      className="lg:col-span-6 relative perspective-[2000px]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        ref={cardRef}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
        className="relative aspect-[4/3] sm:aspect-video lg:aspect-[4/5] w-full rounded-3xl overflow-hidden border border-white/10 light:border-black/10 bg-gradient-to-br from-white/5 light:from-black/[0.02] to-transparent p-[1px] group shadow-2xl shadow-blue-900/20 light:shadow-[var(--shadow-soft)] transform-gpu"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl" />
        
        <div 
          className="h-full w-full rounded-[23px] bg-black/40 light:bg-white/60 backdrop-blur-2xl flex flex-col items-center justify-center p-5 sm:p-6 md:p-8 relative overflow-hidden group-hover:bg-black/30 light:group-hover:bg-white/80 transition-all duration-500"
          style={{ transform: "translateZ(50px)" }} // Magnetic pop effect
        >
          
          {/* Animated Background Elements */}
          <motion.div 
            style={{ y: y1, willChange: "transform" }}
            className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-gradient-to-br from-blue-600/40 to-cyan-400/20 light:from-blue-500/15 light:to-cyan-400/10 blur-[60px] transition-colors"
          />
          <motion.div 
            style={{ y: y2, willChange: "transform" }}
            className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br from-cyan-600/40 to-sky-400/20 light:from-cyan-500/15 light:to-sky-400/10 blur-[60px] transition-colors"
          />

          {/* UI Composition */}
          <div className="relative z-10 flex flex-col w-full h-full justify-between" style={{ transform: "translateZ(80px)" }}>
            <div className="flex justify-between items-start w-full">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/50" />
                <div className="w-3 h-3 rounded-full bg-amber-500/50" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
              </div>
              <div className="px-3 py-1 rounded-full bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 text-xs text-gray-400 light:text-gray-500 backdrop-blur-md">
                main.tsx
              </div>
            </div>

            <motion.div 
              style={{ scale: scaleImage, willChange: "transform" }}
              className="my-auto text-left font-mono text-[10px] xs:text-xs sm:text-sm md:text-base leading-relaxed space-y-1 sm:space-y-2 select-none transition-colors"
            >
              <p className="text-gray-500 light:text-gray-400 transition-colors">
                <span className="text-blue-400 light:text-blue-600">import</span> {'{'} <span className="text-blue-300 light:text-blue-600">Innovation</span> {'}'} <span className="text-blue-400 light:text-blue-600">from</span> <span className="text-green-300 light:text-emerald-600">'@mindset/core'</span>;
              </p>
              <p className="text-gray-500 light:text-gray-400 transition-colors">
                <span className="text-blue-400 light:text-blue-600">const</span> <span className="text-yellow-200 light:text-amber-600">Engineer</span> = () =&gt; {'{'}
              </p>
              <p className="text-gray-500 light:text-gray-400 transition-colors pl-4">
                <span className="text-blue-400 light:text-blue-600">return</span> (
              </p>
              <p className="text-gray-500 light:text-gray-400 transition-colors pl-8 flex items-center gap-2">
                 &lt;<span className="text-cyan-400 light:text-cyan-600">Passion</span> <span className="text-blue-300 light:text-blue-600">level</span>=<span className="text-green-300 light:text-emerald-600">"infinite"</span> /&gt;
              </p>
              <p className="text-gray-500 light:text-gray-400 transition-colors pl-4">
                )
              </p>
              <p className="text-gray-500 light:text-gray-400 transition-colors">
                {'}'}
              </p>
              <div className="w-3 h-5 bg-blue-400 light:bg-sky-600 animate-pulse mt-2" />
            </motion.div>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </motion.div>
  );
}
