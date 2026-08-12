"use client";

import { motion } from "framer-motion";
import { Target, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-transparent relative overflow-hidden border-t border-white/5 scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Why TechDenLab Exists */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider">
              About TechDenLab
            </h2>
            <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Bridging the Gap Between Academy and Enterprise
            </p>
            <div className="space-y-4 text-slate-300 font-sans text-base leading-relaxed">
              <p>
                Traditional computing education and video-on-demand tutorials focus heavily on theoretical concepts and basic syntax, leaving graduates underprepared for the operational complexities of production environments.
              </p>
              <p>
                TechDenLab was established to address this gap. We provide live-laboratory training modeled around actual enterprise layouts, preparing students to confidently operate systems, automate infrastructure, and secure networks at scale.
              </p>
            </div>
          </div>

          {/* Right Column: Vision & Mission Cards */}
          <div className="lg:col-span-6 space-y-6">
            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="liquid-glass-card p-6 sm:p-8 rounded-2xl flex gap-4 items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800/60 flex items-center justify-center border border-white/5 shrink-0">
                <Target className="w-6 h-6 text-accent-sky" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-white">
                  Our Vision
                </h3>
                <p className="text-slate-400 font-sans text-sm leading-relaxed">
                  To build the industry standard for outcome-based cloud and security upskilling, delivering highly competent practitioners directly to enterprise teams.
                </p>
              </div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="liquid-glass-card p-6 sm:p-8 rounded-2xl flex gap-4 items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800/60 flex items-center justify-center border border-white/5 shrink-0">
                <ShieldCheck className="w-6 h-6 text-primary-blue" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-white">
                  Our Mission
                </h3>
                <p className="text-slate-400 font-sans text-sm leading-relaxed">
                  To equip learners with validated operational skills, structured project experience, and direct technical review from experienced industry professionals.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
