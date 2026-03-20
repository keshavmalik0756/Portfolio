// animations/variants.ts
// 🔥 Centralized Framer Motion Variants (Advanced + Scalable)

import { Easing } from "framer-motion";

const easeOut: Easing = [0.25, 0.46, 0.45, 0.94];
const easeInOut: Easing = [0.42, 0, 0.58, 1];

// 🌟 Fade In
export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: easeOut,
    },
  },
};

// 🚀 Slide Up (Most Used)
export const slideUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

// ⬅️ Slide From Left
export const slideLeft = {
  hidden: { opacity: 0, x: -80 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

// ➡️ Slide From Right
export const slideRight = {
  hidden: { opacity: 0, x: 80 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

// 🔄 Scale Up (Cards / Buttons)
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
};

// 💫 Rotate + Fade (Advanced Entry)
export const rotateIn = {
  hidden: { opacity: 0, rotate: -5, scale: 0.95 },
  show: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: easeOut,
    },
  },
};

// 🧩 Stagger Container (Parent)
export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// ⚡ Fast Stagger (for lists)
export const fastStagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

// 🌊 Container with Fade + Stagger
export const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// 🎯 Hover Effects (VERY IMPORTANT)
export const hoverScale = {
  scale: 1.05,
  transition: { duration: 0.3, ease: easeInOut },
};

export const hoverLift = {
  y: -8,
  transition: { duration: 0.3, ease: easeInOut },
};

// 🔘 Button Tap Animation
export const tap = {
  scale: 0.95,
};

// 🌌 Floating Animation (Hero / Background)
export const floating = {
  animate: {
    y: [0, -15, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};

// ✨ Glow Pulse Effect
export const glowPulse = {
  animate: {
    opacity: [0.6, 1, 0.6],
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  },
};