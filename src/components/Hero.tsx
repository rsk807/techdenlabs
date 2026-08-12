"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";
import AnoAI from "@/components/ui/animated-shader-background";
import TechEcosystemVisual from "./TechEcosystemVisual";
import { scrollToSection } from "@/utils/scroll";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[80vh] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-16 flex items-center justify-center bg-gradient-to-b from-[#060913] via-[#0A0F1D] to-[#060913] overflow-hidden text-white border-b border-white/[0.04] scroll-mt-24"
    >
      {/* Background Animated Shader Light */}
      <AnoAI />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Focused Headline, Description, Trust Card & CTAs */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-8">
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.14]">
                Transform Your Technical Skills{" "}
                <span className="block sm:inline">
                  Into{" "}
                  <span className="bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent sm:whitespace-nowrap">
                    Industry-Ready
                  </span>{" "}
                  <span className="bg-gradient-to-r from-sky-200 to-sky-400 bg-clip-text text-transparent">
                    Expertise
                  </span>
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-lg lg:text-xl text-slate-300 font-sans max-w-2xl leading-relaxed font-normal"
            >
              Hands-on training and direct professional mentorship in AWS Cloud Computing, DevOps operations, Cyber Security systems, Digital Forensics, and AI architectures.
            </motion.p>

            {/* Premium Enterprise Trust Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center px-4 sm:px-6 py-2 rounded-2xl sm:rounded-full bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300 max-w-xl"
            >
              <span className="text-xs sm:text-[13px] font-medium text-slate-300 tracking-wide leading-relaxed">
                Practical Training{" "}
                <span className="text-slate-500 mx-1.5">•</span>
                {" "}Expert Mentorship{" "}
                <span className="text-slate-500 mx-1.5">•</span>
                {" "}Real-World Project Experience
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1"
            >
              <a
                href={isValidSecureUrl(siteConfig.TRAINING_FORM_URL) ? siteConfig.TRAINING_FORM_URL : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 rounded-full text-sm font-semibold liquid-glass-btn text-white cursor-pointer shadow-lg shadow-primary-blue/25 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky transition-all min-h-[44px]"
              >
                <span>Join Training</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => scrollToSection("#leadership")}
                className="h-12 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 rounded-full text-sm font-medium bg-white/[0.05] hover:bg-white/[0.1] backdrop-blur-md text-slate-200 hover:text-white border border-white/10 hover:border-white/20 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky cursor-pointer shadow-sm min-h-[44px]"
              >
                <span>Contact Mentor</span>
                <MessageSquare className="w-4 h-4 text-accent-sky" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Living Technology Ecosystem Visual */}
          <div className="lg:col-span-5 flex items-center justify-center relative mt-6 lg:-mt-10 xl:-mt-12">
            <TechEcosystemVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
