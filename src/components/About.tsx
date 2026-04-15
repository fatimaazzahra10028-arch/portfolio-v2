// components/About.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HiBriefcase, HiAcademicCap, HiLightningBolt, HiExternalLink } from "react-icons/hi";

const experience = [
  {
    company: "Babaiyu Academy",
    role: "Fullstack Developer Intern",
    period: "Jan 2026 - Apr 2026",
    location: "Susukan, Central Java",
    details: [
      "Engineered RalyTicket using ElysiaJS, React.js, and TypeScript for sub-second API responses.",
      "Integrated Xendit Payment Gateway and designed secure RESTful APIs with Webhooks.",
      "Architected backends using Drizzle ORM & PostgreSQL focusing on query optimization.",
      "Built modular components for MomsCare (AI Platform) using Astro and Supabase."
    ]
  }
];

const education = [
  {
    school: "SMKN Tengaran",
    major: "Software Engineering",
    period: "July 2023 - May 2026",
    details: [
      "Developed a Village Information System for local administrative services.",
      "Built a Full-Stack 'Rocket Chicken' E-commerce clone.",
      "Mastered React.js, JavaScript, and database management with phpMyAdmin."
    ]
  }
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="about" ref={ref} className="py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-50/30 -skew-x-12 translate-x-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm">Professional Journey</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-2">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Education</span>
          </h2>
          <div className="w-24 h-1.5 bg-indigo-600 rounded-full mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Experience Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <HiBriefcase className="text-indigo-600" /> Work Experience
            </h3>
            <div className="space-y-10">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-indigo-100">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white shadow-sm" />
                  <span className="text-xs font-black text-indigo-500 uppercase tracking-widest">{exp.period}</span>
                  <h4 className="font-bold text-slate-900 text-xl">{exp.role}</h4>
                  <p className="text-indigo-600 font-semibold mb-4">{exp.company} • {exp.location}</p>
                  <ul className="space-y-3">
                    {exp.details.map((item, i) => (
                      <li key={i} className="text-slate-600 text-sm leading-relaxed flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-400 rounded-full flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <HiAcademicCap className="text-purple-600" /> Education
            </h3>
            <div className="space-y-10">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-purple-100">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 bg-purple-600 rounded-full border-4 border-white shadow-sm" />
                  <span className="text-xs font-black text-purple-500 uppercase tracking-widest">{edu.period}</span>
                  <h4 className="font-bold text-slate-900 text-xl">{edu.major}</h4>
                  <p className="text-purple-600 font-semibold mb-4">{edu.school}</p>
                  <ul className="space-y-3">
                    {edu.details.map((item, i) => (
                      <li key={i} className="text-slate-600 text-sm leading-relaxed flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-purple-400 rounded-full flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Resume Call-to-action */}
            <div className="mt-12 p-6 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-indigo-500/5">
              <p className="text-slate-600 text-sm italic mb-4">
                "Specialized in TypeScript, React, & Laravel with a focus on high-performance Software Engineering."
              </p>
              <a 
                href="https://www.linkedin.com/in/fatimaazzahra-dev/" 
                target="_blank"
                className="flex items-center justify-center gap-2 w-full py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors"
              >
                View LinkedIn Profile <HiExternalLink />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}