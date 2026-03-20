"use client";

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { MagneticLink } from './MagneticLink';
import { MobileMenu } from './MobileMenu';
import { ROUTES } from '../../constants/routes';
import { ThemeToggle } from '../theme/ThemeToggle';

const navItems = [
  { name: 'Home', href: ROUTES.HOME },
  { name: 'About', href: ROUTES.ABOUT },
  { name: 'Projects', href: ROUTES.PROJECTS },
  { name: 'Skills', href: ROUTES.SKILLS },
  { name: 'Contact', href: ROUTES.CONTACT },
  { name: 'Resume', href: '/Keshav_Resume.pdf' },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Active Link Tracking
  const [activeSection, setActiveSection] = useState<string>('#home');

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;

    if (latest > 50) setIsScrolled(true);
    else setIsScrolled(false);

    if (latest > 150 && latest > previous) {
      setIsHidden(true);
      setMobileMenuOpen(false);
    } else {
      setIsHidden(false);
    }

    // Scroll Spy for Active Section
    const windowHalfHeight = window.innerHeight / 2.5;
    let current = activeSection;

    for (let i = navItems.length - 1; i >= 0; i--) {
      const href = navItems[i].href;
      if (!href.startsWith('#')) continue;
      
      try {
        const el = document.querySelector(href) as HTMLElement;
        if (el && el.offsetTop <= latest + windowHalfHeight) {
          current = href;
          break;
        }
      } catch (e) {
        // Ignore invalid selectors
      }
    }

    // Force Home at the absolute top of the page
    if (latest < 50) {
      current = '#home';
    }

    if (current && current !== activeSection) {
      setActiveSection(current);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" }
      }}
      animate={isHidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 flex justify-center will-change-transform ${isScrolled ? "pt-4" : "pt-6"
        }`}
    >
      <div
        className={`w-[95%] max-w-7xl mx-auto rounded-2xl flex items-center justify-between transition-all duration-500 px-6 ${isScrolled
          ? "bg-[#0a0a0a]/80 light:bg-[var(--bg-glass)] backdrop-blur-2xl border border-white/5 light:border-[var(--border-color)] shadow-[0_8px_32px_0_rgba(255,255,255,0.02)] light:shadow-[var(--shadow-soft)] h-16"
          : "bg-transparent h-20"
          }`}
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-bold text-2xl tracking-tighter cursor-pointer flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-full bg-white light:bg-black flex items-center justify-center transition-colors shadow-sm" aria-hidden="true">
            <div className="w-3 h-3 bg-black light:bg-white rounded-full transition-colors" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-600 light:from-slate-900 light:via-slate-800 light:to-slate-600 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            PORTFOLIO.
          </span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-2" aria-label="Main Navigation">
          {navItems.map((item, index) => (
            <MagneticLink
              key={item.name}
              href={item.href}
              index={index}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
              isActive={activeSection === item.href}
            >
              {item.name}
            </MagneticLink>
          ))}
          <ThemeToggle />
          <motion.a
            href={ROUTES.CONTACT}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="ml-4 px-6 py-2.5 bg-white light:bg-black text-black light:text-white font-bold text-sm tracking-wide rounded-full hover:bg-zinc-200 light:hover:bg-slate-800 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] light:shadow-[0_0_20px_rgba(0,0,0,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] focus:outline-none focus:ring-4 focus:ring-white/50"
            aria-label="Hire Me"
          >
            Hire Me
          </motion.a>
        </nav>

        <div className="md:hidden flex items-center gap-4">
          <ThemeToggle />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white/80 light:text-[var(--text-primary)] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 rounded-lg"
            aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </motion.button>
        </div>
      </div>

      <MobileMenu isOpen={mobileMenuOpen} navItems={navItems} setMobileMenuOpen={setMobileMenuOpen} />
    </motion.header>
  );
}
