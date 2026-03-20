"use client";

import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';

export default function AboutGlow() {
  const mouse = useMousePosition();

  // Use MotionValues for 60fps performance (no React re-renders)
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);

  // Smooth springs for "liquid" feel
  const springConfig = { damping: 50, stiffness: 50 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    const updateMotionValues = () => {
      if (!mouse.current) return;

      // Calculate position based on normalized mouse coords
      // -400 is half the width/height of the glow element to center it
      x.set(mouse.current.normalizedX * -60 - 400);
      y.set(mouse.current.normalizedY * -60 - 400);

      requestAnimationFrame(updateMotionValues);
    };

    const raf = requestAnimationFrame(updateMotionValues);
    return () => cancelAnimationFrame(raf);
  }, [mouse, x, y]);

  return (
    <motion.div
      className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-blue-600/10 light:bg-sky-500/5 rounded-full blur-[120px] pointer-events-none z-0 transition-colors"
      style={{
        x: springX,
        y: springY,
        willChange: "transform",
      }}
    />
  );
}
