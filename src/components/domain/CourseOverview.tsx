"use client";

import { motion } from "framer-motion";
import { Shield, Cpu, Layers } from "lucide-react";
import { DomainConfig } from "@/data/domains";

interface CourseOverviewProps {
  overview: DomainConfig["overview"];
  domainTitle?: string;
}

export default function CourseOverview({ overview, domainTitle: _domainTitle }: CourseOverviewProps) {
  const pillarIcons = [
    <Shield key="1" className="w-5 h-5 text-accent-sky" />,
    <Cpu key="2" className="w-5 h-5 text-accent-sky" />,
    <Layers key="3" className="w-5 h-5 text-accent-sky" />,
  ];

  return (
    <section id="overview" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Program Architecture
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Course Overview &amp; Curriculum Design
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            {overview.summary}
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {overview.pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="premium-glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-5">
                  {pillarIcons[idx % pillarIcons.length]}
                </div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 font-sans text-xs sm:text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
