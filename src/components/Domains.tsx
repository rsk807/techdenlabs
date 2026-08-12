"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";
import { domainsData, DomainConfig } from "@/data/domains";
import { renderDomainIcon } from "./domain/DomainIcons";
import { siteConfig, isValidSecureUrl } from "@/config";
import { lockBodyScroll } from "@/utils/scroll";

export default function Domains() {
  const [selectedDomain, setSelectedDomain] = useState<DomainConfig | null>(null);

  // Listen for custom events from Footer domain links
  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const customEvent = e as CustomEvent<{ slug: string }>;
      const domain = domainsData.find((d) => d.slug === customEvent.detail.slug);
      if (domain) {
        setSelectedDomain(domain);
      }
    };

    window.addEventListener("openDomainModal", handleOpenModal);
    return () => window.removeEventListener("openDomainModal", handleOpenModal);
  }, []);

  useEffect(() => {
    lockBodyScroll(!!selectedDomain);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedDomain) {
        setSelectedDomain(null);
      }
    };
    if (selectedDomain) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      if (selectedDomain) {
        lockBodyScroll(false);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDomain]);

  return (
    <section id="domains" className="py-12 sm:py-16 bg-transparent text-white relative border-t border-white/5 scroll-mt-24">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider mb-2">
            Training Curriculums
          </h2>
          <p className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Specialized Technology Domains
          </p>
          <p className="mt-4 text-slate-400 font-sans text-sm sm:text-base">
            Click on any domain to review key topics, syllabus details, practical learning outcomes, and full curriculum roadmaps.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {domainsData.map((domain) => (
            <motion.div
              key={domain.slug}
              onClick={() => setSelectedDomain(domain)}
              className="liquid-glass-card p-6 sm:p-8 rounded-2xl cursor-pointer flex flex-col justify-between group hover:border-accent-sky/30 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky transition-all"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-slate-850/60 flex items-center justify-center border border-white/5 mb-6 group-hover:bg-slate-800/80 transition-colors shadow-md">
                  {renderDomainIcon(domain.iconName, "w-8 h-8 text-accent-sky")}
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-sky-200 transition-colors">
                  {domain.title}
                </h3>
                <p className="text-slate-400 font-sans text-sm leading-relaxed mb-6">
                  {domain.description}
                </p>
              </div>

              {/* Tools / Modules preview pills */}
              <div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {domain.toolsAndTechnologies.slice(0, 3).map((tool) => (
                    <span
                      key={tool.name}
                      className="px-2.5 py-1 rounded bg-slate-900/60 border border-white/5 text-xs font-semibold text-slate-350"
                    >
                      {tool.name}
                    </span>
                  ))}
                  {domain.toolsAndTechnologies.length > 3 && (
                    <span className="px-2.5 py-1 rounded bg-slate-900/30 border border-white/5 text-xs font-semibold text-slate-450">
                      +{domain.toolsAndTechnologies.length - 3} more
                    </span>
                  )}
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-sky group-hover:text-white transition-colors min-h-[44px]">
                  Explore Curriculum
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedDomain && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDomain(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0b0f19]/95 backdrop-blur-2xl border border-white/10 w-[95vw] sm:w-full sm:max-w-2xl rounded-2xl relative overflow-hidden shadow-2xl max-h-[90vh] flex flex-col z-10 text-white"
            >
              {/* Header */}
              <div className="p-4 sm:p-6 border-b border-white/5 flex items-start justify-between">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-slate-800/60 flex items-center justify-center border border-white/5 shrink-0">
                    {renderDomainIcon(selectedDomain.iconName, "w-5 h-5 sm:w-6 sm:h-6 text-accent-sky")}
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-2xl font-bold">
                      {selectedDomain.title}
                    </h3>
                    <span className="text-[10px] sm:text-xs text-accent-sky font-semibold tracking-wider uppercase">
                      {selectedDomain.badge}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDomain(null)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Content (Scrollable) */}
              <div data-lenis-prevent className="p-6 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Program Overview
                  </h4>
                  <p className="text-slate-300 font-sans text-sm leading-relaxed">
                    {selectedDomain.overview.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Tools & Technologies Covered
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDomain.toolsAndTechnologies.map((tool) => (
                      <span
                        key={tool.name}
                        className="px-3 py-1.5 rounded-lg bg-slate-900/60 text-xs sm:text-sm font-semibold text-white border border-white/5"
                      >
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Core Learning Outcomes
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedDomain.learningOutcomes.slice(0, 4).map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3 text-slate-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-accent-sky shrink-0 mt-0.5" />
                        <span className="font-sans leading-relaxed">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-6 border-t border-white/5 bg-slate-950/60 flex flex-wrap items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedDomain(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Close
                </button>

                <a
                  href={isValidSecureUrl(siteConfig.TRAINING_FORM_URL) ? siteConfig.TRAINING_FORM_URL : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSelectedDomain(null)}
                  className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  Enquire Now
                </a>

                <Link
                  href={`/domains/${selectedDomain.slug}`}
                  onClick={() => setSelectedDomain(null)}
                  className="px-5 py-2.5 rounded-lg text-sm font-semibold liquid-glass-btn text-white transition-all cursor-pointer inline-flex items-center justify-center gap-2 shadow-lg shadow-primary-blue/20"
                >
                  <BookOpen className="w-4 h-4" />
                  Explore Curriculum →
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
