"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, CheckCircle, ListPlus, ListMinus } from "lucide-react";
import { CurriculumModule } from "@/data/domains";

interface CurriculumAccordionProps {
  modules: CurriculumModule[];
  domainTitle?: string;
}

export default function CurriculumAccordion({ modules, domainTitle: _domainTitle }: CurriculumAccordionProps) {
  // All modules collapsed by default
  const [openModules, setOpenModules] = useState<number[]>([]);

  const toggleModule = (moduleNum: number) => {
    setOpenModules((prev) =>
      prev.includes(moduleNum)
        ? prev.filter((n) => n !== moduleNum)
        : [...prev, moduleNum]
    );
  };

  const handleExpandAll = () => {
    setOpenModules(modules.map((m) => m.moduleNumber));
  };

  const handleCollapseAll = () => {
    setOpenModules([]);
  };

  const isAllExpanded = openModules.length === modules.length;

  return (
    <section id="curriculum" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Official Syllabus
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Curriculum Roadmap
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Click on any module to review technical topics, covered tooling, and hands-on deliverables.
          </p>

          {/* Quick Toggle Expand/Collapse */}
          <div className="mt-5 flex justify-center">
            <button
              onClick={isAllExpanded ? handleCollapseAll : handleExpandAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/10 transition-colors"
            >
              {isAllExpanded ? (
                <>
                  <ListMinus className="w-3.5 h-3.5 text-accent-sky" /> Collapse All
                </>
              ) : (
                <>
                  <ListPlus className="w-3.5 h-3.5 text-accent-sky" /> Expand All
                </>
              )}
            </button>
          </div>
        </div>

        {/* Modules Accordion List */}
        <div className="space-y-3.5">
          {modules.map((module) => {
            const isOpen = openModules.includes(module.moduleNumber);

            return (
              <motion.div
                key={module.moduleNumber}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className={`premium-glass-card rounded-2xl overflow-hidden transition-all ${
                  isOpen ? "bg-white/[0.05] border-white/15" : ""
                }`}
              >
                {/* Header (Clickable Trigger) */}
                <button
                  onClick={() => toggleModule(module.moduleNumber)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none min-h-[44px]"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 text-accent-sky font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      0{module.moduleNumber}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          Module {module.moduleNumber}
                        </span>
                        {module.duration && (
                          <>
                            <span className="text-slate-600">•</span>
                            <span className="text-[10px] text-accent-sky">
                              {module.duration}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="font-display text-sm sm:text-base font-semibold text-white leading-snug break-words whitespace-normal">
                        {module.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-1.5 rounded-lg text-slate-400 shrink-0">
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-accent-sky" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Body Content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden border-t border-white/[0.06] bg-black/20"
                    >
                      <div className="p-5 sm:p-6 space-y-5">
                        {/* Topics Covered */}
                        <div>
                          <h4 className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                            Key Topics Covered
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {module.topics.map((topic, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                                <CheckCircle className="w-3.5 h-3.5 text-accent-sky shrink-0 mt-0.5" />
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tools & Deliverables Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3.5 border-t border-white/[0.04]">
                          {/* Tools */}
                          <div>
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                              Tools &amp; Frameworks
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {module.tools.map((tool, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-medium text-slate-300"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Deliverable */}
                          {module.deliverable && (
                            <div>
                              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
                                Hands-On Deliverable
                              </span>
                              <p className="text-xs text-slate-300 bg-white/[0.03] p-2.5 rounded-xl border border-white/5 leading-relaxed">
                                💡 {module.deliverable}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
