// components/Footer.tsx
"use client";

import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Copyright Section */}
          <div className="order-3 md:order-1">
            <p className="text-slate-500 text-sm font-medium text-center md:text-left">
              © {currentYear} <span className="text-slate-900 font-bold">Azzahra Fatima.</span> 
              <span className="block md:inline md:ml-2">All rights reserved.</span>
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="order-1 md:order-2 flex flex-wrap justify-center gap-6 md:gap-8">
            {["About", "Projects", "Skills", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-bold text-slate-400 hover:text-indigo-600 transition-colors duration-300 uppercase tracking-widest"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social & Tech Info */}
          <div className="order-2 md:order-3 flex flex-col items-center md:items-end gap-4">
            <div className="flex gap-4">
              {[
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/fatimaazzahra-dev/" },
                { icon: FaGithub, href: "https://github.com/FatimaAzzahra" },
                { icon: FaInstagram, href: "https://www.instagram.com/rarfkyy/" },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="p-2 bg-slate-50 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
              Built with <span className="text-indigo-400">Next.js</span> • <span className="text-purple-400">Tailwind</span>
            </p>
          </div>

        </div>

        {/* Decorative Bottom Bar */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className="h-1 w-full bg-gradient-to-r from-transparent via-indigo-100 to-transparent mt-12"
        />
      </div>
    </footer>
  );
}