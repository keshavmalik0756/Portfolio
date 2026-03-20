"use client";

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const MagneticLink = ({ children, href, index, hoveredIndex, setHoveredIndex, isActive }: any) => {
  const ref = useRef<HTMLAnchorElement>(null);

  // High-performance motion values (no React re-renders)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring physics for smooth return to 0
  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // 3D Depth
  const distance = useMotionValue(0);
  const distanceSpring = useSpring(distance, { damping: 20, stiffness: 200 });
  const scale = useTransform(distanceSpring, [0, 100], [1, 1.1]);

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;

    window.requestAnimationFrame(() => {
      const { height, width, left, top } = ref.current!.getBoundingClientRect();
      const middleX = e.clientX - (left + width / 2);
      const middleY = e.clientY - (top + height / 2);

      const dist = Math.sqrt(middleX * middleX + middleY * middleY);

      // Cursor Influence Radius
      if (dist < 100) {
        x.set(middleX * 0.2);
        y.set(middleY * 0.2);
        distance.set(100 - dist); // Scale up subtly
      } else {
        x.set(0);
        y.set(0);
        distance.set(0);
      }
    });
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    distance.set(0);
    setHoveredIndex(null);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onMouseEnter={() => setHoveredIndex(index)}
      onFocus={() => setHoveredIndex(index)}
      onBlur={reset}
      style={{ x: springX, y: springY, scale }}
      className={`relative px-5 py-2 text-sm font-semibold tracking-wide transition-colors rounded-full will-change-transform focus:outline-none focus:ring-2 focus:ring-white/50 ${isActive ? "text-white bg-white/10 light:text-blue-600 light:bg-blue-500/10 shadow-[inset_0_1px_4px_rgba(255,255,255,0.1)] light:shadow-none" : "text-zinc-400 light:text-gray-500 hover:text-white light:hover:text-blue-600"
        }`}
      aria-label={`Go to ${children} section`}
    >
      <span className="relative z-10">{children}</span>
      {hoveredIndex === index && (
        <motion.div
          layoutId="nav-pill"
          className="absolute inset-0 bg-white/5 light:bg-black/5 border border-white/10 light:border-black/5 rounded-full z-0 will-change-transform transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
    </motion.a>
  );
};
