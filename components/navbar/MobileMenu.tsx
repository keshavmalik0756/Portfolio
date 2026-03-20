"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTES } from '../../constants/routes';

export const MobileMenu = ({ isOpen, navItems, setMobileMenuOpen }: any) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 0.95, y: -10, filter: "blur(10px)" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-[80px] w-[95%] max-w-7xl mx-auto rounded-2xl bg-[#0a0a0a]/90 backdrop-blur-3xl border border-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] p-6 flex flex-col gap-4 md:hidden overflow-hidden origin-top will-change-transform"
        >
          {navItems.map((item: any, i: number) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 + 0.1, ease: "easeOut" }}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-semibold tracking-tight text-zinc-400 hover:text-white hover:pl-4 transition-all duration-300 py-2 border-b border-white/5 focus:outline-none focus:text-white"
              aria-label={`Go to ${item.name} section`}
            >
              {item.name}
            </motion.a>
          ))}
          <motion.a
            href={ROUTES.CONTACT}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-white light:bg-black text-black light:text-white font-black text-sm tracking-widest rounded-2xl shadow-xl transition-all active:scale-95 transition-colors focus:outline-none focus:ring-4 focus:ring-white/50 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            aria-label="Hire Me"
          >
            Hire Me
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
