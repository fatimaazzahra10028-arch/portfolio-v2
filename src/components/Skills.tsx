// components/Skills.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image"; // Import Image Next.js
import {
  SiTypescript, SiReact, SiNextdotjs, SiNodedotjs,
  SiPostgresql, SiGit, SiTailwindcss, SiDrizzle, SiPostman
} from "react-icons/si";
import { HiOutlineCode, HiOutlineDatabase, HiOutlineChip } from "react-icons/hi";

// Definisikan tipe agar TypeScript tenang
interface CustomSkill {
  name: string;
  icon?: React.ElementType; // Untuk ikon react-icons
  isCustomImage?: boolean;   // Penanda kalau ini pake image custom
  imageSrc?: string;         // Path image (jika isCustomImage true)
  color: string;
}

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: CustomSkill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: HiOutlineCode,
    skills: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ]
  },
  {
    title: "Backend & Database",
    icon: HiOutlineDatabase,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      // --- PERBAIKAN ELYSIA DI SINI ---
      { 
        name: "ElysiaJS", 
        isCustomImage: true,       // Tandai pakai image
        imageSrc: "/elysia-icon.webp", // Path ke file di folder public
        color: "#C77DFF"           // Warna glow pastel ungu
      },
      // -------------------------------
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "Drizzle ORM", icon: SiDrizzle, color: "#C5F74F" },
    ]
  },
  {
    title: "Tools & DevOps",
    icon: HiOutlineChip,
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Postman", icon: SiPostman, color: "#FF6C37" },
    ]
  }
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="skills" ref={ref} className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-indigo-100/30 blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm">Capabilities</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-3">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">Arsenal.</span>
          </h2>
          <div className="w-24 h-1.5 bg-indigo-600 rounded-full mt-6 mx-auto" />
        </motion.div>

        <div className="space-y-16">
          {skillCategories.map((category, catIdx) => (
            <div key={category.title}>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: catIdx * 0.2 }}
                className="flex items-center gap-3 mb-10"
              >
                <div className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-100 text-indigo-600">
                  <category.icon size={26} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{category.title}</h3>
              </motion.div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {category.skills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: (catIdx * 0.2) + (idx * 0.1) }}
                    whileHover={{ 
                      y: -8,
                      boxShadow: "0 25px 30px -10px rgba(0, 0, 0, 0.08)"
                    }}
                    className="group bg-white rounded-[2rem] p-8 border border-slate-100 flex flex-col items-center justify-center transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Hover Glow Effect */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"
                      style={{ backgroundColor: skill.color }}
                    />

                    <div className="relative mb-5 flex items-center justify-center h-16 w-16">
                      {/* Glow Soft di belakang icon */}
                      <div 
                        className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity" 
                        style={{ backgroundColor: skill.color }}
                      />
                      
                      {/* LOGIKANYA DI SINI: Pilih pakai Icon atau Image */}
                      {skill.isCustomImage && skill.imageSrc ? (
                        // Opsi 1: Pake Gambar PNG (Untuk Elysia yang Imut)
                        <div className="relative h-14 w-14 z-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                          <Image 
                            src={skill.imageSrc} 
                            alt={skill.name} 
                            fill 
                            className="object-contain" // Agar gambar tidak penyok
                          />
                        </div>
                      ) : (
                        // Opsi 2: Pake React-Icon standar
                        skill.icon && (
                          <skill.icon
                            size={48}
                            style={{ color: skill.color }}
                            className="relative z-10 transition-transform duration-500 group-hover:scale-110"
                          />
                        )
                      )}
                    </div>
                    
                    <span className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors relative z-10">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}