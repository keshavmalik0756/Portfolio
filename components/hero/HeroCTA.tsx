"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const HeroCTA = ({ 
  textPrimary, 
  textSecondary,
  hrefPrimary,
  hrefSecondary
}: { 
  textPrimary: string; 
  textSecondary: string;
  hrefPrimary: string;
  hrefSecondary: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="mt-12 flex flex-col sm:flex-row gap-6 w-full sm:w-auto relative z-20"
    >
      <MagneticButton className="w-full sm:w-auto">
        <motion.a
          href={hrefPrimary}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          aria-label={textPrimary}
          className="group relative px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white light:bg-black text-black light:text-white font-extrabold text-base sm:text-lg overflow-hidden flex items-center justify-center gap-3 shadow-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] light:hover:shadow-[0_0_40px_rgba(0,0,0,0.2)] transition-all modal-transition will-change-transform w-full sm:w-auto ring-1 ring-black/5 hover:ring-white/30"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sky-500/20 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Sparkles className="w-5 h-5 text-sky-600 light:text-white group-hover:animate-spin" />
          <span className="relative z-10">{textPrimary}</span>
        </motion.a>
      </MagneticButton>

      <MagneticButton className="w-full sm:w-auto">
        <motion.a
          href={hrefSecondary}
          whileTap={{ scale: 0.95 }}
          aria-label={textSecondary}
          className="group relative px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-white/10 light:border-black/10 bg-white/[0.03] light:bg-black/[0.03] backdrop-blur-2xl text-white light:text-[var(--text-primary)] font-semibold text-base sm:text-lg hover:border-white/30 light:hover:border-black/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] light:shadow-[var(--shadow-soft)] transition-all w-full sm:w-auto flex items-center justify-center overflow-hidden will-change-transform"
        >
          <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span>{textSecondary}</span>
        </motion.a>
      </MagneticButton>
    </motion.div>
  );
};
