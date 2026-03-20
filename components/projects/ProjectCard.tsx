"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { useRef, useState } from "react";
import {
  Github,
  Globe,
  Code2,
  Cpu,
  Database,
  Layout,
  ExternalLink,
} from "lucide-react";
import { ProjectModal } from "./ProjectModal";

interface ProjectProps {
  project: {
    id: number | string;
    title: string;
    description: string;
    impact?: string[];
    technologies: string[];
    githubUrl: string;
    liveUrl: string;
    isFeatured?: boolean;
  };
}

// 🎨 Tech Icon Mapping
const techIcons: Record<string, any> = {
  "Next.js": Layout,
  "React.js": Layout,
  "React": Layout,
  "Node.js": Code2,
  "Express.js": Cpu,
  "MongoDB": Database,
  "PostgreSQL": Database,
  "Prisma": Database,
  "OpenAI": Cpu,
  "AI APIs": Cpu,
  "LangChain": Cpu,
  "WebRTC": Globe,
  "Stripe": Globe,
  "Razorpay": Globe,
  "Tailwind CSS": Layout,
  "Redux": Cpu,
  "JWT": Database,
  "Cloudinary": Layout,
  "Caching": Database,
  "Pagination": Layout,
};

export const ProjectCard = ({ project }: ProjectProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  // 🖱️ Mouse Tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);
  const scale = useSpring(1, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const yVal = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(yVal);

    const normalizedX = x / rect.width - 0.5;
    const normalizedY = yVal / rect.height - 0.5;

    rotateX.set(normalizedY * -10);
    rotateY.set(normalizedX * 10);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    y.set(-12);
    scale.set(1.05);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    y.set(0);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
  };

  const spotlight = useMotionTemplate`
    radial-gradient(400px circle at ${mouseX}px ${mouseY}px,
    var(--spotlight-color, rgba(34,211,238,0.1)), transparent 80%)
  `;

  return (
    <>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={toggleModal}
        initial={false}
        animate={{
          height: "auto",
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          rotateX,
          rotateY,
          scale,
          y,
          transformPerspective: 1000,
          transformOrigin: "center",
        }}
        className={`
          group relative w-full rounded-[2rem] sm:rounded-[2.5rem]
          bg-[#070708] light:bg-white border border-white/[0.05] light:border-black/[0.05]
          flex flex-col overflow-hidden transition-all duration-500
          ${isHovered
            ? "z-50 border-white/20 light:border-black/20 shadow-[0_0_100px_rgba(34,211,238,0.2)] light:shadow-[var(--shadow-soft)]"
            : "z-10 shadow-2xl"}
        `}
      >
        {/* 🌌 Unified Static Background (Sync with Header) */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.4]">
          <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-cyan-500/10 light:bg-cyan-400/5 blur-[80px] sm:blur-[100px] rounded-full transition-colors" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-blue-500/10 light:bg-sky-400/5 blur-[80px] sm:blur-[100px] rounded-full transition-colors" />
        </div>

        {/* 🔮 Interactive Spotlight (Sync with Header) */}
        <motion.div
          style={{ background: spotlight }}
          className="absolute inset-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* 🌫️ Grainy Texture (Sync with Global Aesthetic) */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] contrast-150" />

        {/* 📂 Content Wrapper */}
        <div className="relative p-7 sm:p-10 md:p-12 z-20 flex flex-col justify-end min-h-[460px] sm:min-h-[500px] md:min-h-[540px] w-full [transform:translateZ(0)]">
          {/* 🧩 Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.technologies.slice(0, 4).map((tech, idx) => {
              const Icon = techIcons[tech] || Code2;
              return (
                <span key={idx} className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/[0.04] light:bg-black/[0.04] border border-white/10 light:border-black/10 text-[10px] sm:text-[11px] font-bold tracking-widest text-gray-300 light:text-gray-600 backdrop-blur-xl transition-colors">
                  <Icon className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-cyan-400/80 light:text-sky-600/80 transition-colors" />
                  {tech}
                </span>
              );
            })}
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white light:text-[var(--text-primary)] mb-3 sm:mb-4 tracking-tight group-hover:text-cyan-400 light:group-hover:text-sky-600 transition-colors">
            {project.title}
          </h3>

          <p className={`text-gray-400 light:text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed mb-6 sm:mb-8 transition-all duration-500 ${isHovered ? "" : "line-clamp-2"}`}>
            {project.description}
          </p>

          {/* 📈 Impact Metrics (Expand on Hover) */}
          <motion.div
            animate={{
              height: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0,
              marginBottom: isHovered ? 32 : 0,
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/5"
          >
            <div className="pt-6 flex flex-col gap-4">
              {project.impact?.slice(0, 3).map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="h-[2px] w-4 mt-2 bg-cyan-500/40 light:bg-sky-500/40 shrink-0 transition-colors" />
                  <span className="text-xs md:text-sm font-medium text-gray-300 light:text-gray-600 transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 🔘 Actions */}
          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group/btn relative flex-1"
            >
              <div className="relative px-6 sm:px-8 py-4 sm:py-5 rounded-2xl bg-white light:bg-black text-black light:text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 sm:gap-3 transition-all hover:bg-cyan-50 light:hover:bg-slate-800 shadow-xl">
                <Globe className="w-3.5 h-3.5 sm:w-4 h-4" />
                <span>LAUNCH</span>
              </div>
            </motion.a>

            <motion.a
              href={project.githubUrl}
              target="_blank"
              onClick={(e) => e.stopPropagation()}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-4 sm:p-5 rounded-2xl bg-white/5 light:bg-black/5 border border-white/10 light:border-black/10 text-white light:text-[var(--text-primary)] hover:bg-white/10 light:hover:bg-black/10 transition-all active:scale-90"
            >
              <Github className="w-4 h-4 sm:w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </motion.div>

      <ProjectModal
        isOpen={isModalOpen}
        onClose={toggleModal}
        project={project}
      />
    </>
  );
};