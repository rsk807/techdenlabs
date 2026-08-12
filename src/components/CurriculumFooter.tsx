"use client";

import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, isValidSecureUrl } from "@/config";
import { programGroups } from "@/data/navigation";

interface CurriculumFooterProps {
  onPreviewBrochure?: () => void;
  brochureDownloadPath?: string;
}

export default function CurriculumFooter({
  brochureDownloadPath,
}: CurriculumFooterProps) {
  const trainingUrl = isValidSecureUrl(siteConfig.TRAINING_FORM_URL)
    ? siteConfig.TRAINING_FORM_URL
    : "#";

  return (
    <footer className="bg-gradient-to-b from-[#060913] to-[#03050a] border-t border-white/[0.06] text-slate-400 font-sans text-sm mt-12">
      {/* Start Your Learning Journey Glass CTAs Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="rounded-3xl bg-white/[0.03] border border-white/[0.08] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-semibold text-accent-sky uppercase tracking-widest block">
              Elevate Your Skillset
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Ready to Master Technical Architecture?
            </h3>
            <p className="text-slate-350 font-sans text-sm sm:text-base leading-relaxed">
              Enroll in our practical cohort training with direct 1:1 guidance from industry engineer Nishant Kumar.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={trainingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold liquid-glass-btn text-white transition-all cursor-pointer shadow-lg shadow-primary-blue/20"
              >
                <span>Register / Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {brochureDownloadPath && (
                <a
                  href={brochureDownloadPath}
                  download
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/15 text-slate-200 hover:text-white transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 text-accent-sky" />
                  <span>Download Curriculum PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/[0.04]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
              <Image
                src="/techdenlab-logo.jpeg"
                alt="TechDenLab Logo"
                width={32}
                height={32}
                className="h-8 w-auto object-contain rounded"
              />
              <span>TechDenLab</span>
            </Link>
            <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-sm">
              Hands-on technical training and direct engineering mentorship across Cloud Computing, DevOps, Cyber Security, Digital Forensics, and AI Systems.
            </p>
          </div>

          {/* Program Groups */}
          {programGroups.map((group) => (
            <div key={group.category} className="space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                {group.category}
              </h4>
              <ul className="space-y-2">
                {group.programs.map((prog) => (
                  <li key={prog.slug}>
                    <Link
                      href={`/domains/${prog.slug}`}
                      className="text-xs text-slate-400 hover:text-accent-sky transition-colors py-1.5 min-h-[36px] flex items-center"
                    >
                      {prog.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} TechDenLab. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/#home" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/#domains" className="hover:text-white transition-colors">
              Domains
            </Link>
            <Link href="/#contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
