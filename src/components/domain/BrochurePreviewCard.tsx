"use client";

import { motion } from "framer-motion";
import { Download, CheckCircle2, Eye } from "lucide-react";
import { BrochureInfo } from "@/data/domains";
import { trackEvent } from "@/utils/analytics";

interface BrochurePreviewCardProps {
  brochure: BrochureInfo;
  domainSlug: string;
  domainTitle: string;
  onPreviewBrochure: () => void;
}

export default function BrochurePreviewCard({
  brochure,
  domainSlug,
  domainTitle,
  onPreviewBrochure,
}: BrochurePreviewCardProps) {
  const handleDownload = () => {
    trackEvent("download_brochure", domainSlug, domainTitle);
  };

  return (
    <section id="brochure" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Official Documentation
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Curriculum Brochure
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Preview or download the complete syllabus, weekly milestones, and lab blueprints.
          </p>
        </div>

        {/* Brochure Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="premium-glass-card p-6 sm:p-10 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left: Info */}
          <div className="space-y-4 text-center md:text-left flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-semibold text-accent-sky">
                {brochure.version}
              </span>
              <span className="text-xs text-slate-400 font-mono">PDF • {brochure.size}</span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
              {brochure.title}
            </h3>

            {/* Checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
              {brochure.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-sky shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Actions */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
            <button
              onClick={onPreviewBrochure}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold liquid-glass-btn text-white cursor-pointer shadow-md shadow-primary-blue/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky transition-all min-h-[44px]"
            >
              <Eye className="w-4 h-4" />
              <span>Preview Brochure</span>
            </button>

            <button
              onClick={async () => {
                handleDownload();
                try {
                  const res = await fetch(`/api/brochure?slug=${encodeURIComponent(domainSlug)}`);
                  if (!res.ok) throw new Error("Failed to get token");
                  const data = await res.json();
                  if (data.downloadUrl) {
                    window.location.href = data.downloadUrl;
                  }
                } catch {
                  // Fallback to path if API fails
                  window.location.href = brochure.downloadPath;
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky transition-all cursor-pointer min-h-[44px]"
            >
              <Download className="w-4 h-4 text-accent-sky" />
              <span>Download PDF</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
