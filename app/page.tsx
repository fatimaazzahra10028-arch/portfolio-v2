"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
// Impor komponen dipastikan aman jika langkah 1 & 2 sudah benar
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mengatur progress scroll untuk seluruh halaman
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Efek meredup (fade) tipis saat scroll ke bawah
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0.98]);

  return (
    <div ref={containerRef} className="relative bg-white">
      <Navbar />
      <motion.main style={{ opacity }} className="overflow-hidden">
        <Hero />
        {/* Tambahkan id di setiap section agar navbar bisa scroll ke sini */}
        <section id="about">
          <About />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </motion.main>
      <Footer />
    </div>
  );
}