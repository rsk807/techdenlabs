"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ProgressionStage } from "@/data/domains";

interface ProgressionRoadmapProps {
  stages?: ProgressionStage[];
  roadmap?: ProgressionStage[];
  domainTitle: string;
}

export default function ProgressionRoadmap({ stages, roadmap, domainTitle }: ProgressionRoadmapProps) {
  const activeStages = stages || roadmap || [];

  return (
    <section id="roadmap" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Learning Journey
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Curriculum Progression
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            A structured, outcome-driven progression taking you from foundational concepts to production engineering in {domainTitle}.
          </p>
        </div>

        {/* Visual Progress Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 lg:gap-4 relative">
          {activeStages.map((stage, idx) => {
            const isLast = idx === activeStages.length - 1;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="premium-glass-card p-4 sm:p-5 rounded-xl flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.05] text-accent-sky uppercase tracking-wider border border-white/10">
                      {stage.badge}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">0{idx + 1}</span>
                  </div>

                  <h3 className="font-display text-sm font-semibold text-white mb-2.5 leading-snug">
                    {stage.title}
                  </h3>

                  <ul className="space-y-1 text-xs text-slate-400">
                    {stage.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-1.5 truncate">
                        <span className="w-1 h-1 rounded-full bg-accent-sky/70 shrink-0" />
                        <span className="truncate">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {!isLast && (
                  <div className="hidden md:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-20 w-5 h-5 rounded-full bg-slate-950 border border-white/10 items-center justify-center text-slate-400 shadow-sm">
                    <ArrowRight className="w-2.5 h-2.5 text-accent-sky" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
