"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { CareerRole } from "@/data/domains";

interface CareerPathsProps {
  careers?: CareerRole[];
  careerPaths?: CareerRole[];
  domainTitle: string;
}

export default function CareerPaths({ careers, careerPaths, domainTitle }: CareerPathsProps) {
  const activeCareers = careers || careerPaths || [];

  return (
    <section id="careers" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Industry Opportunities
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Career Paths &amp; Roles
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Roles you will be qualified to pursue after mastering {domainTitle} with TechDenLab.
          </p>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {activeCareers.map((career, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="premium-glass-card p-5 sm:p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <TrendingUp className="w-2.5 h-2.5" />
                    {career.demand}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-white mb-1.5 leading-snug">
                  {career.role}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {career.description}
                </p>
              </div>

              {career.salaryRange && (
                <div className="pt-3 border-t border-white/[0.04] flex items-center justify-between text-xs">
                  <span className="text-slate-400 text-[11px]">Comp Range</span>
                  <span className="font-bold text-accent-sky font-mono text-xs">
                    {career.salaryRange}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
