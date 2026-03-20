"use client";

import { motion } from "framer-motion";
import { ProjectsHeader } from "./ProjectsHeader";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/data";
import { staggerContainer } from "@/animations/variants";

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 bg-[#030014] light:bg-[var(--bg-primary)] overflow-hidden transition-colors duration-300">
      {/* 🌌 Atmospheric background elements */}
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-600/10 light:bg-sky-500/5 rounded-full blur-[100px] pointer-events-none transition-colors" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-cyan-600/10 light:bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none transition-colors" />

      <div className="container px-6 mx-auto relative z-10 max-w-7xl">
        <ProjectsHeader />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <motion.a
            href="https://github.com/keshavmalik0756"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-5 rounded-full border border-white/10 light:border-black/10 bg-white/[0.02] light:bg-black/[0.02] backdrop-blur-xl text-gray-400 light:text-gray-600 font-bold text-sm hover:text-white light:hover:text-blue-600 hover:border-cyan-500/30 light:hover:border-blue-400/30 transition-all cursor-pointer shadow-2xl transition-colors"
          >
            <div className="absolute inset-0 bg-cyan-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
            <span className="relative z-10 flex items-center gap-3">
              Explore more experiments on GitHub
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
