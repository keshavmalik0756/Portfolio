"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { skills } from "@/data";
import { Code2, Server, Cpu, Sparkles } from "lucide-react";

const iconMap: { [key: string]: any } = {
  Frontend: Code2,
  Backend: Server,
  "AI & Tools": Cpu,
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0, scale: 0.96 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const skillVariants: Variants = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="
        py-24 relative overflow-hidden
        bg-transparent
        light:bg-[var(--bg-primary)]
        transition-colors duration-500
      "
    >
      {/* 🌈 Background Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 light:bg-transparent rounded-full blur-[100px] opacity-60 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 light:bg-transparent rounded-full blur-[100px] opacity-60 pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        {/* 🔥 Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <div
            className="
              inline-flex items-center gap-2 px-4 py-1.5 rounded-full
              bg-white/5 light:bg-white/70
              border border-white/10 light:border-[var(--border-light)]
              text-sm font-medium
              text-cyan-400 light:text-black
              mb-4
              backdrop-blur-md
              light:shadow-sm
              transition-all
            "
          >
            <Sparkles className="w-4 h-4" />
            <span>Core Expertise</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            <span className="gradient-text light:from-black light:via-gray-800 light:to-gray-600">
              Building Scalable Systems
            </span>
            <br />
            <span className="text-white light:text-[var(--text-primary)]">
              with Modern Tech
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-400 light:text-[var(--text-secondary)] max-w-2xl mx-auto text-lg transition-colors">
            Engineering high-performance, intelligent digital solutions with a
            focus on architecture, performance, and user experience.
          </p>
        </motion.div>

        {/* 💻 Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skills.map((category) => {
            const Icon = iconMap[category.category] || Code2;

            return (
              <motion.div
                key={category.category}
                variants={itemVariants}
                whileHover={{ y: -12, scale: 1.03 }}
                className={`
                  relative group p-8 rounded-3xl glass
                  
                  ${category.border}
                  bg-cyan-950/20

                  transition-all duration-500 overflow-hidden
                  
                  shadow-2xl hover:shadow-cyan-500/10

                  /* 🌞 Light Mode Upgrade */
                  light:bg-[var(--card-bg)]
                  light:border light:border-[var(--card-border)]
                  light:shadow-[var(--shadow-soft)]
                  light:hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)]
                `}
              >
                {/* 💫 Spotlight Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_70%)] light:bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.05),transparent_70%)]" />

                {/* 🌈 Gradient Glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
                />

                <div className="relative z-10 text-center">
                  {/* Icon */}
                   <div
                    className="
                      inline-flex p-4 rounded-2xl
                      bg-white/5
                      light:bg-white
                      border border-white/10
                      light:border-[var(--border-light)]
                      mb-6
                      group-hover:scale-110 group-hover:rotate-6
                      group-hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]
                      light:shadow-sm
                      transition-all duration-500
                    "
                  >
                    <Icon className="w-8 h-8 text-white light:text-[var(--text-primary)] group-hover:text-cyan-400 light:group-hover:text-black" />
                  </div>

                  {/* Category Title */}
                  <h3 className="text-2xl font-bold mb-6 text-white light:text-[var(--text-primary)] group-hover:text-cyan-300 light:group-hover:text-black transition-colors">
                    {category.category}
                  </h3>

                  {/* Skills */}
                  <div className="flex flex-wrap justify-center gap-3">
                    {category.items.map((skill) => (
                      <motion.span
                        key={skill}
                        variants={skillVariants}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="
                          px-4 py-2 rounded-xl
                          bg-white/[0.04]
                          light:bg-[var(--bg-tertiary)]
                          border border-white/10
                          light:border-[var(--border-light)]
                          text-sm
                          text-gray-300
                          light:text-[var(--text-secondary)]
                          backdrop-blur-md
                          cursor-default
                          transition-all duration-300
                          
                          hover:text-white
                          light:hover:text-black
                          
                          hover:border-cyan-400/40
                          light:hover:border-gray-400
                          
                          hover:shadow-[0_0_15px_rgba(34,211,238,0.2)]
                          light:hover:shadow-[0_10px_25px_rgba(0,0,0,0.1)]
                        "
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}