"use client";

import { motion, useMotionTemplate, MotionValue } from "framer-motion";

export const HeroBackground = ({
  mouseXabs,
  mouseYabs,
  mounted,
}: {
  mouseXabs: MotionValue<number>;
  mouseYabs: MotionValue<number>;
  mounted: boolean;
}) => {
  const spotlightBackground = useMotionTemplate`radial-gradient(circle 600px at ${mouseXabs}px ${mouseYabs}px, var(--spotlight-color, rgba(14,165,233,0.08)), transparent 80%)`;

  return (
    <>
      {/* 🔮 Interactive Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 will-change-transform"
        style={{
          background: spotlightBackground,
          opacity: mounted ? 1 : 0,
        }}
        aria-hidden="true"
      />

      {/* 🌫️ Premium Noise Texture Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] light:opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" aria-hidden="true" />

      {/* 🕸️ Abstract Animated Grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] light:bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] aria-hidden='true'" />

      {/* 🌌 Atmospheric Orbs - Different depth layers using z-index and scale adjustments */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[300px] sm:w-[500px] md:w-[800px] h-[300px] sm:h-[500px] md:h-[800px] bg-blue-900/20 light:bg-sky-400/10 blur-[80px] sm:blur-[120px] md:blur-[150px] rounded-full top-[-10%] sm:top-[-20%] left-[-10%] pointer-events-none will-change-transform transition-colors"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2], x: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute w-[250px] sm:w-[400px] md:w-[600px] h-[250px] sm:h-[400px] md:h-[600px] bg-cyan-900/20 light:bg-emerald-400/5 blur-[70px] sm:blur-[100px] md:blur-[120px] rounded-full bottom-[-5%] sm:bottom-[-10%] right-[-5%] sm:right-[-10%] pointer-events-none will-change-transform transition-colors"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />

      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute w-[400px] h-[400px] bg-blue-600/10 light:bg-sky-600/5 blur-[100px] rounded-full top-[20%] right-[20%] pointer-events-none transition-colors animate-pulse will-change-transform"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      />
    </>
  );
};
