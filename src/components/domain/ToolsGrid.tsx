"use client";

import { motion } from "framer-motion";
import { ToolItem } from "@/data/domains";

interface ToolsGridProps {
  tools: ToolItem[];
  domainTitle: string;
}

export default function ToolsGrid({ tools, domainTitle }: ToolsGridProps) {
  return (
    <section id="tools" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Enterprise Toolchain
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Tools &amp; Technologies Covered
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Gain practical, production-level proficiency across the standard tools used in {domainTitle}.
          </p>
        </div>

        {/* Tools Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {tools.map((tool, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.03 }}
              className="p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] hover:border-white/15 transition-all active:scale-95 flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-semibold text-accent-sky uppercase tracking-wider block mb-1.5 opacity-90">
                  {tool.category}
                </span>
                <h3 className="font-display text-sm font-bold text-white mb-1 group-hover:text-accent-sky transition-colors">
                  {tool.name}
                </h3>
              </div>
              {tool.description && (
                <p className="text-[11px] text-slate-400 leading-tight mt-1 line-clamp-2">
                  {tool.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
