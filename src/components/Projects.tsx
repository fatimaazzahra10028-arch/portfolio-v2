// components/Projects.tsx
"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { HiExternalLink, HiCode, HiOutlineLightningBolt } from "react-icons/hi";

// 1. Interface Proyek
interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  gradient: string;
  number: string;
  liveLink: string;
  githubLink: string;
  image: string; 
}

const projects: Project[] = [
  {
    title: "RalyTicket",
    category: "Full-stack Platform",
    description:
      "A high-performance ticketing ecosystem featuring Xendit payment gateway integration and real-time polling updates. Optimized for massive concurrent traffic.",
    tech: ["ElysiaJS", "PostgreSQL", "React", "Drizzle ORM", "Xendit API"],
    gradient: "from-indigo-600 via-blue-600 to-cyan-500",
    number: "01",
    liveLink: "",
    githubLink: "https://github.com/fadhilatul1lmiyah14-arch/Ticket_Konser",
    image: "/ticket.png", 
  },
  {
    title: "MomsCare AI",
    category: "Health-Tech Solution",
    description:
      "Personalized maternal health platform powered by OpenAI. Delivers adaptive learning paths and real-time health guidance for expecting mothers.",
    tech: ["React.js", "Vite", "Tailwind CSS", "Framer Motion"],
    gradient: "from-emerald-500 via-teal-600 to-cyan-600",
    number: "02",
    liveLink: "https://carenest-health-pi.vercel.app/",
    githubLink: "https://github.com/fatimaazzahra10028-arch/carenest-health",
    image: "/momscare.png", 
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { 
      delay: i * 0.1, 
      duration: 0.6, 
      ease: [0.22, 1, 0.36, 1] 
    },
  }),
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="projects" ref={ref} className="py-20 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-slate-50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs flex items-center gap-2">
              <HiOutlineLightningBolt /> Selected Works
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2">
              Case <span className="text-slate-400">Studies.</span>
            </h2>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="text-slate-500 max-w-xs text-sm font-medium leading-relaxed"
          >
            Merging clean architecture with intuitive interfaces to solve real-world problems.
          </motion.p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="group flex flex-col bg-slate-50 rounded-3xl p-3 border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:shadow-slate-200/50"
            >
              {/* Image Container - Clean: No text inside */}
              <div className="relative h-56 rounded-2xl overflow-hidden bg-slate-200 shadow-inner mb-5">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-500 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
              </div>

              {/* Content Container - Title & Category moved here */}
              <div className="px-3 pb-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-indigo-600 text-[10px] font-black uppercase tracking-wider mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-slate-900 text-xl font-bold tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-slate-200 text-3xl font-black italic">
                    {project.number}
                  </span>
                </div>

                <p className="text-slate-600 mb-6 text-sm leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-8">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-white text-slate-700 border border-slate-200 text-[10px] font-bold rounded-lg shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons Container */}
                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <motion.a
                    href={project.liveLink || project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold transition-all hover:bg-indigo-600"
                  >
                    <HiExternalLink size={16} />
                    {project.liveLink ? "Live Preview" : "System Arch"}
                  </motion.a>
                  <motion.a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl text-xs font-bold transition-all hover:border-slate-900"
                  >
                    <HiCode size={16} />
                    Codebase
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
