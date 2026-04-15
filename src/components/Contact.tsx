// components/Contact.tsx
"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { 
  HiOutlineMail, 
  HiOutlineUser, 
  HiOutlineChatAlt2,
  HiOutlineSparkles 
} from "react-icons/hi";
import { HiPaperAirplane } from "react-icons/hi2";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Background Decor - Disamakan dengan About.tsx */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-indigo-50/30 skew-x-12 -translate-x-1/2 -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2">
            <HiOutlineSparkles /> Connect
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mt-2">
            Let's Make Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Magical</span>
          </h2>
          <div className="w-24 h-1.5 bg-indigo-600 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] relative overflow-hidden"
          >
            {/* Subtle Gradient Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 opacity-[0.03] rounded-bl-full" />

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="relative">
                  <HiOutlineUser className="absolute left-5 top-1/2 -translate-y-1/2 text-indigo-500 text-xl" />
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all text-slate-900 font-medium"
                  />
                </div>
                <div className="relative">
                  <HiOutlineMail className="absolute left-5 top-1/2 -translate-y-1/2 text-indigo-500 text-xl" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full pl-14 pr-6 py-5 bg-slate-50 border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all text-slate-900 font-medium"
                  />
                </div>
              </div>
              
              <div className="relative">
                <HiOutlineChatAlt2 className="absolute left-5 top-6 text-indigo-500 text-xl" />
                <textarea
                  placeholder="Tell me about your project idea..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full pl-14 pr-6 py-6 bg-slate-50 border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all resize-none text-slate-900 font-medium"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/25 transition-all ${
                  isSubmitting ? "opacity-70 cursor-wait" : "hover:shadow-indigo-500/40"
                }`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Send Happiness
                    <HiPaperAirplane className="text-2xl rotate-45" />
                  </>
                )}
              </motion.button>

              <AnimatePresence>
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-white/95 backdrop-blur-sm rounded-[2.5rem] flex flex-col items-center justify-center p-10 text-center z-20"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 text-4xl">✓</div>
                    <h4 className="text-2xl font-black text-slate-900 mb-2">Message Received!</h4>
                    <p className="text-slate-600 font-medium italic">I'll get back to you faster than a sparkling spell! ✨</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
<motion.div
  initial={{ opacity: 0, x: 40 }}
  animate={isInView ? { opacity: 1, x: 0 } : {}}
  transition={{ duration: 0.8, delay: 0.2 }}
>
  <h3 className="text-3xl font-bold text-slate-800 mb-6 leading-tight">
    Let's collaborate on <br />
    <span className="italic font-serif text-indigo-600">your next big idea.</span>
  </h3>
  
  <div className="space-y-4 mb-10">
    <div className="flex items-center gap-4 text-slate-600">
      <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
        <HiOutlineMail size={20} />
      </div>
      <span className="font-medium">fatimaazzahra10028@gmail.com</span>
    </div>
    <div className="flex items-center gap-4 text-slate-600">
      <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
        <span className="text-lg font-bold">@</span>
      </div>
      <span className="font-medium">Semarang Regency, Central Java, Indonesia</span>
    </div>
  </div>

  <div className="grid grid-cols-2 gap-4">
    {[
      { icon: FaLinkedin, label: "LinkedIn", color: "hover:text-blue-600", link: "https://www.linkedin.com/in/fatimaazzahra-dev/" },
      { icon: FaGithub, label: "GitHub", color: "hover:text-slate-900", link: "https://github.com/FatimaAzzahra" },
      { icon: FaInstagram, label: "Instagram", color: "hover:text-pink-500", link: "https://www.instagram.com/rarfkyy/" },
      { icon: HiPaperAirplane, label: "WhatsApp", color: "hover:text-green-500", link: "https://wa.me/6285713679951" },
    ].map((social) => (
      <motion.a
        key={social.label}
        href={social.link}
        target="_blank"
        whileHover={{ x: 5 }}
        className={`flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-white transition-all font-bold text-slate-400 ${social.color}`}
      >
        <social.icon size={24} />
        <span className="text-sm">{social.label}</span>
      </motion.a>
    ))}
  </div>
</motion.div>
        </div>
      </div>
    </section>
  );
}