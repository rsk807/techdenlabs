"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";
import AnoAI from "@/components/ui/animated-shader-background";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A] overflow-hidden text-white"
    >
      <AnoAI />
      {/* Background Animated SVG Cloud Illustration */}
      <div className="absolute right-0 top-1/4 translate-y-[-80px] lg:translate-y-[-110px] w-full lg:w-1/2 h-1/2 opacity-25 lg:opacity-30 pointer-events-none z-0">
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-contain"
        >
          {/* Animated Circles/Nodes */}
          <motion.circle
            cx="400"
            cy="300"
            r="120"
            stroke="#2563EB"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <motion.circle
            cx="400"
            cy="300"
            r="180"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="8 8"
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <circle cx="400" cy="300" r="10" fill="#2563EB" className="animate-pulse" />
          
          {/* Cloud Nodes */}
          <circle cx="280" cy="180" r="8" fill="#38BDF8" />
          <path d="M 280 180 L 400 300" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.4" />

          <circle cx="520" cy="180" r="8" fill="#2563EB" />
          <path d="M 520 180 L 400 300" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.4" />

          <circle cx="280" cy="420" r="8" fill="#2563EB" />
          <path d="M 280 420 L 400 300" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.4" />

          <circle cx="520" cy="420" r="8" fill="#38BDF8" />
          <path d="M 520 420 L 400 300" stroke="#CBD5E1" strokeWidth="1" strokeOpacity="0.4" />

          {/* Database Stack icon floating */}
          <motion.g
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <rect x="365" y="100" width="70" height="40" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <line x1="375" y1="120" x2="425" y2="120" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="380" cy="112" r="3" fill="#38BDF8" />
            <circle cx="390" cy="112" r="3" fill="#38BDF8" />
          </motion.g>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-blue/10 border border-primary-blue/30 text-accent-sky text-xs font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-accent-sky animate-ping" />
                INDUSTRY-LED TRAINING & PLACEMENT SUPPORT
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-none text-white">
                Transform Your Technical Skills Into <span className="bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">Industry-Ready Expertise</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <p className="text-lg sm:text-xl text-slate-355 font-sans max-w-2xl leading-relaxed">
                Hands-on training and direct professional mentorship in AWS Cloud Computing, DevOps operations, Cyber Security systems, and Digital Forensics.
              </p>
              
              <div className="inline-flex items-center gap-2.5 text-sm text-slate-300 bg-slate-900/40 border border-white/5 px-4 py-2.5 rounded-xl max-w-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
                <span><strong>50+ learners</strong> secured jobs after completing this cloud and security training.</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <a
                href={isValidSecureUrl(siteConfig.TRAINING_FORM_URL) ? siteConfig.TRAINING_FORM_URL : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-base font-semibold liquid-glass-btn text-white cursor-pointer"
              >
                Join Training
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                onClick={() => handleScrollTo("#about")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-base font-semibold bg-slate-900/40 backdrop-blur-md text-white hover:bg-slate-800/60 border border-white/5 hover:border-white/10 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
              >
                Contact Mentor
                <MessageSquare className="w-5 h-5 text-accent-sky" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
