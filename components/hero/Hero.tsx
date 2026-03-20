"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion } from "framer-motion";
import { Code2 } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";
import { HeroCTA } from "./HeroCTA";
import { heroData } from "@/data";
import { ROUTES } from "../../constants/routes";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Framer Motion native values for zero-lag smooth 60fps tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mouseXabs = useMotionValue(0);
  const mouseYabs = useMotionValue(0);

  useEffect(() => {
    setMounted(true);

    if (typeof window !== "undefined") {
      // Safe hydration initialization
      mouseXabs.set(window.innerWidth / 2);
      mouseYabs.set(window.innerHeight / 2);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      mouseXabs.set(e.clientX);
      mouseYabs.set(e.clientY);

      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth) * 2 - 1);
      mouseY.set((e.clientY / innerHeight) * 2 - 1);
    };

    if (typeof window !== "undefined") {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, [mouseX, mouseY, mouseXabs, mouseYabs, prefersReducedMotion]);

  // 🎯 Smooth Parallax for scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // 🖱️ Mouse-driven 3D Tilt Values
  const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-15, 15]), springConfig);

  // Depth Layers for Parallax Stack
  const depthZ = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#010103] light:bg-[var(--bg-primary)] selection:bg-cyan-500/30"
      aria-label="Introduction Hero Section"
    >
      <HeroBackground mouseXabs={mouseXabs} mouseYabs={mouseYabs} mounted={mounted} />

      {/* 💻 Floating Abstract UI Element */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute top-[20%] right-[10%] hidden xl:flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] light:bg-black/[0.03] backdrop-blur-xl border border-white/[0.08] light:border-black/10 shadow-2xl light:shadow-[var(--shadow-soft)] pointer-events-none will-change-transform z-20"
      >
        <Code2 className="text-cyan-400 w-5 h-5" />
        <span className="text-gray-300 light:text-gray-600 font-mono text-sm" aria-hidden="true">npm run build:magic</span>
      </motion.div>

      {/* 🔥 Main Content Wrapper with Parallax, 3D Tilt & Depth Stack */}
      <motion.div
        style={{
          y: prefersReducedMotion ? 0 : y,
          opacity,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          z: prefersReducedMotion ? 0 : depthZ,
          transformPerspective: 1000
        }}
        className="relative z-10 flex flex-col items-center px-4 w-full max-w-5xl mx-auto will-change-transform"
      >
        <HeroContent mounted={mounted} />
        <HeroCTA
          textPrimary={heroData.primaryButton}
          textSecondary={heroData.secondaryButton}
          hrefPrimary={ROUTES.PROJECTS}
          hrefSecondary="/Keshav_Resume.pdf"
        />
      </motion.div>

      {/* ⬇️ Animated Scroll Indicator Line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10 will-change-transform"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 light:text-gray-400 font-semibold mb-2">
          Scroll
        </span>
        <div className="w-[1px] h-24 bg-white/10 light:bg-black/10 relative overflow-hidden">
          {!prefersReducedMotion && (
            <motion.div
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-transparent via-cyan-400 to-transparent will-change-transform"
            />
          )}
        </div>
      </motion.div>

      {/* Bottom Fade Mask to seamless transition into next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#010103] light:from-[var(--bg-primary)] to-transparent pointer-events-none z-0" aria-hidden="true" />
    </section>
  );
}
