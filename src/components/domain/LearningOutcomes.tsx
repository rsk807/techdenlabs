"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface LearningOutcomesProps {
  outcomes: string[];
  domainTitle: string;
}

export default function LearningOutcomes({ outcomes, domainTitle }: LearningOutcomesProps) {
  return (
    <section id="outcomes" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Core Competencies
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Practical Learning Outcomes
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            By completing this training in {domainTitle}, you will demonstrate the following industry-ready capabilities.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {outcomes.map((outcome, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="premium-glass-card p-4 sm:p-5 rounded-xl flex items-start gap-3.5"
            >
              <div className="w-6 h-6 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-sky" />
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                {outcome}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
