// components/Hero.tsx
"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { HiDownload, HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white pt-20">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 -z-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0] 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[15%] w-72 h-72 bg-indigo-200/40 rounded-full blur-[100px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -60, 0],
            y: [0, -40, 0] 
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[10%] right-[15%] w-96 h-96 bg-purple-200/30 rounded-full blur-[120px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full py-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-center justify-between gap-16"
        >
          {/* Left Content */}
          <div className="flex-[1.2] text-center lg:text-left">
            <motion.div
              variants={fadeUpVariants}
              className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
              </span>
              <span className="text-indigo-600 text-xs md:text-sm font-bold uppercase tracking-wider">
                Available for Projects
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUpVariants}
              className="text-5xl md:text-6xl xl:text-8xl font-black text-slate-900 leading-[1.1] tracking-tight"
            >
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600">Digital</span>
              <br />
              Masterpieces
            </motion.h1>

            <motion.p
              variants={fadeUpVariants}
              className="mt-8 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              I am <span className="text-slate-900 font-bold">Azzahra Fatima</span>, a Full-Stack Wizard 
              transforming complex problems into elegant, high-performance web applications 
              using <span className="text-indigo-600 font-semibold underline decoration-indigo-200 underline-offset-4">Modern Tech Stacks.</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUpVariants}
              className="mt-10 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start"
            >
              <motion.a
                href="/fatima-azzahra (2).pdf"
                download
                whileHover={{ y: -4, boxShadow: "0 20px 25px -5px rgba(79, 70, 229, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className="group px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
              >
                Get My Resume
                <HiDownload className="text-xl group-hover:animate-bounce" />
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ y: -4, backgroundColor: "rgba(248, 250, 252, 1)" }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 border-2 border-slate-200 text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all"
              >
                View Works
                <HiArrowRight className="text-xl" />
              </motion.a>
            </motion.div>

            {/* Social Links Quick Access */}
            <motion.div variants={fadeUpVariants} className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-slate-400">
              <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Follow Me —</span>
              {[
                { Icon: FaGithub, href: "#" },
                { Icon: FaLinkedin, href: "#" },
                { Icon: FaInstagram, href: "#" }
              ].map((social, i) => (
                <a key={i} href={social.href} className="hover:text-indigo-600 transition-colors text-xl">
                  <social.Icon />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Avatar with Abstract Elements */}
          <motion.div
            variants={fadeUpVariants}
            className="flex-1 relative"
          >
            <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] mx-auto">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
              
              {/* Rotating Border */}
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-indigo-600 via-purple-500 to-pink-500 animate-spin-slow opacity-20" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-[3rem] overflow-hidden border-2 border-white shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image
                  src="/logo_rara.png"
                  alt="Azzahra Fatima"
                  fill
                  className="object-cover scale-110 hover:scale-100 transition-transform duration-700"
                  priority
                />
              </div>

              {/* Stats Card Floating */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 md:right-0 bg-white p-4 md:p-6 rounded-2xl shadow-xl border border-slate-100 hidden sm:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    2+
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Years Exp.</p>
                    <p className="text-xs text-slate-500">Full Stack Dev</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}