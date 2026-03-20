import { SOCIALS } from '../constants/socialLinks';

export const projects = [
  {
    id: 1,
    title: "IntelliHire — AI Interview Platform",
    description:
      "Developed an AI-powered interview preparation platform that simulates real-world interview scenarios through voice and text interactions, providing real-time feedback on communication, confidence, and answer quality.",

    impact: [
      "Real-time AI feedback on answers and communication",
      "Role-based mock interviews with dynamic question generation",
      "Integrated payment system using Razorpay",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux",
      "AI APIs",
      "JWT",
      "Razorpay",
    ],

    githubUrl: "https://github.com/keshavmalik0756/IntelliHire",
    liveUrl: "https://intellihire-silk.vercel.app/",
    isFeatured: false,
  },

  {
    id: 2,
    title: "LibraFlow — Library Management System",
    description:
      "Built a full-stack library management system with secure authentication and role-based access, enabling efficient book management, borrowing workflows, and automated fine calculation with integrated payments.",

    impact: [
      "Secure JWT authentication with role-based access control",
      "Automated fine calculation and payment integration",
      "Optimized workflows for book issue, return, and tracking",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "Razorpay",
    ],

    githubUrl:
      "https://github.com/keshavmalik0756/LibraryManagementSystem",
    liveUrl:
      "https://library-management-system-kappa-fawn.vercel.app/",
    isFeatured: false,
  },

  {
    id: 3,
    title: "EduPulse — Learning Management System",
    description:
      "Designed and developed a scalable LMS platform that allows educators to create structured courses with lectures, quizzes, and notes, while providing real-time progress tracking for students.",

    impact: [
      "Real-time student progress tracking dashboard",
      "Optimized backend performance using caching and pagination",
      "Scalable architecture for handling multiple courses and users",
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Tailwind CSS",
      "Caching",
      "Pagination",
    ],

    githubUrl: "https://github.com/keshavmalik0756/EduPulse",
    liveUrl: "https://edupulse-theta.vercel.app/",
    isFeatured: false,
  },
];

export const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js", "Redux", "Zustand"],
    icon: "🎨",
    gradient: "from-cyan-500/20 to-sky-500/20",
    border: "border-cyan-500/30"
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "GraphQL", "Prisma", "Redis"],
    icon: "⚙️",
    gradient: "from-sky-500/20 to-cyan-500/20",
    border: "border-sky-500/30"
  },
  {
    category: "AI & Tools",
    items: ["OpenAI API", "LangChain", "Git", "Docker", "AWS", "Vercel", "Firebase"],
    icon: "🚀",
    gradient: "from-cyan-400/20 to-emerald-500/20",
    border: "border-cyan-400/30"
  }
];

export const hackathons = [
  {
    id: 1,
    title: "NASA Space Apps Challenge",
    subtitle: "Global Hackathon Experience",
    image: "/Hackathon/Nasa.jpeg",
    tags: ["Global", "Problem Solving", "Innovation"],
    highlight: "🌍 Global Level",
    duration: "24 Hours",
  },
  {
    id: 2,
    title: "TechInertia 3.0 Hackathon",
    subtitle: "Full-Stack Development & Team Collaboration",
    image: "/Hackathon/TechInertia.jpeg",
    tags: ["Full Stack", "Teamwork", "Execution"],
    highlight: "⚡ Hackathon",
    duration: "24 Hours",
  },
  {
    id: 3,
    title: "Hack O’ Clock — GDG (Google Developer Group)",
    subtitle: "24-Hour High-Intensity Hackathon",
    image: "/Hackathon/Hack.jpeg",
    tags: ["GDG", "Creativity", "Performance"],
    highlight: "🚀 GDG Event",
    duration: "24 Hours",
  },
];

export const heroData = {
  badge: "Available for Software Development Roles",
  name: "Keshav Malik",
  headingLine1: "Building Intelligent",
  headingLine2: "Digital Experiences",
  typewriterWords: [
    "Full Stack Developer.",
    "AI-Driven Problem Solver.",
    "Scalable System Builder.",
    "Frontend Performance Specialist.",
  ],
  description:
    "I design and develop high-performance, scalable web applications with a strong focus on user experience, system architecture, and real-world impact. Currently building IntelliHire — an AI-powered interview platform.",
  primaryButton: "View Projects",
  secondaryButton: "Download Resume",
  resumeUrl: "/Keshav_Resume.pdf",
};

export const aboutData = {
  stats: [
    {
      label: "Years of Experience",
      value: 4,
      suffix: "+",
      gradient: "from-white to-gray-500",
      hoverGradient: "from-blue-400 to-sky-300",
    },
    {
      label: "Projects Built",
      value: 50,
      suffix: "+",
      gradient: "from-white to-gray-500",
      hoverGradient: "from-cyan-400 to-emerald-400",
    },
  ],

  content: {
    badge: "About Me",

    title: "Designing Systems That Perform & Scale.",

    subtitle:
      "I don’t just build interfaces — I engineer complete digital solutions.",

    description: [
      "Hi, I’m Keshav Malik — a Full Stack Developer focused on building scalable, high-performance applications with modern technologies. I specialize in React, Next.js, and backend systems that deliver real-world impact.",
      "I enjoy solving complex problems and turning ideas into production-ready products. My work combines clean architecture, performance optimization, and visually engaging UI to create experiences that are both functional and memorable.",
      "Currently, I’m working on IntelliHire — an AI-powered interview preparation platform designed to simulate real-world interview scenarios and help users improve their performance."
    ],
  },
};

export const contactData = {
  badge: "Contact Me",
  title: "Let’s Build Something",
  subtitle: "Extraordinary",
  description: "I’m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
  email: "keshavmalik0756@gmail.com",
  location: "New Delhi, India",
  socials: SOCIALS.map(social => ({
    name: social.label,
    url: social.href,
    icon: social.icon
  }))
};
