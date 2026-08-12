"use client";

import { motion } from "framer-motion";
import { Send, ExternalLink, Mail, CheckCircle } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";
import { checkRateLimit } from "@/utils/security";
import { trackEvent } from "@/utils/analytics";

interface DomainEnquirySectionProps {
  domainTitle: string;
  domainSlug?: string;
}

export default function DomainEnquirySection({ domainTitle, domainSlug = "" }: DomainEnquirySectionProps) {
  const handleEnquiryRedirect = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!checkRateLimit("domain_enquiry_redirect", 3000)) {
      return;
    }

    trackEvent("enquire_now", domainSlug, domainTitle);

    if (isValidSecureUrl(siteConfig.TRAINING_FORM_URL)) {
      window.open(siteConfig.TRAINING_FORM_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="enquiry" className="py-10 sm:py-12 bg-transparent text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Admissions &amp; Guidance
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Ready To Build Industry Expertise?
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Connect directly with our admissions and technical advisory team to discuss cohort dates, syllabus details, and prerequisites for {domainTitle}.
          </p>
        </div>

        {/* Action Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="premium-glass-card p-6 sm:p-10 rounded-3xl relative overflow-hidden text-center space-y-6"
        >
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 mx-auto flex items-center justify-center text-accent-sky">
            <Send className="w-5 h-5" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              Take The Next Step
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Submit an enquiry to evaluate your background and secure early-bird cohort placement.
            </p>
          </div>

          {/* Checklist */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300 pt-1">
            <div className="inline-flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-accent-sky shrink-0" />
              <span>1:1 Profile Evaluation</span>
            </div>
            <div className="inline-flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-accent-sky shrink-0" />
              <span>Live Demo Session</span>
            </div>
            <div className="inline-flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-accent-sky shrink-0" />
              <span>Flexible Cohort Batches</span>
            </div>
          </div>

          {/* Direct Form Submit / Launch */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleEnquiryRedirect}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold liquid-glass-btn text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky transition-all cursor-pointer shadow-md shadow-primary-blue/20 min-h-[44px]"
            >
              <span>Submit Official Enquiry</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>

            <a
              href={`mailto:${siteConfig.CONTACT_EMAIL}?subject=Curriculum%20Enquiry%20-%20${encodeURIComponent(
                domainTitle
              )}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-accent-sky" />
              <span>Email Admissions</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
