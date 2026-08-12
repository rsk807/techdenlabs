"use client";

import { motion } from "framer-motion";
import { BuildItem } from "@/data/domains";

interface WhatYouWillBuildProps {
  items: BuildItem[];
  domainTitle: string;
}

export default function WhatYouWillBuild({ items, domainTitle }: WhatYouWillBuildProps) {
  return (
    <section id="build" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Tangible Deliverables
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            What You Will Build
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Hands-on systems and real-world architectures you will construct throughout the {domainTitle} training.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 active:scale-[0.99] group flex flex-col justify-between"
            >
              <div>
                {item.category && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/[0.05] text-accent-sky uppercase tracking-wider border border-white/10 mb-3.5 inline-block">
                    {item.category}
                  </span>
                )}
                <h3 className="font-display text-base font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-400 font-sans text-xs sm:text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
