"use client";

import { FileText, Users, Send, GraduationCap } from "lucide-react";
import Link from "next/link";
import { siteConfig, isValidSecureUrl } from "@/config";

interface CurriculumFooterProps {
  onPreviewBrochure: () => void;
  brochureDownloadPath: string;
}

interface DomainLink {
  label: string;
  slug: string;
}

interface CategoryGroup {
  category: string;
  links: DomainLink[];
}

const domainGroups: CategoryGroup[] = [
  {
    category: "Cloud & Infrastructure",
    links: [
      { label: "AWS Cloud Computing", slug: "aws-cloud" },
      { label: "DevOps Engineering", slug: "devops" },
    ],
  },
  {
    category: "Security",
    links: [
      { label: "Cyber Security & SOC", slug: "cyber-security" },
      { label: "Digital Forensics", slug: "digital-forensics" },
    ],
  },
  {
    category: "Data & AI",
    links: [
      { label: "AI & Machine Learning", slug: "artificial-intelligence" },
      { label: "Big Data Technologies", slug: "big-data" },
      { label: "DBMS & SQL", slug: "dbms" },
    ],
  },
  {
    category: "Systems",
    links: [
      { label: "Computer Networks", slug: "computer-networking" },
      { label: "Operating Systems", slug: "operating-systems" },
    ],
  },
];

export default function CurriculumFooter({
  onPreviewBrochure,
  brochureDownloadPath,
}: CurriculumFooterProps) {
  const trainingUrl = isValidSecureUrl(siteConfig.TRAINING_FORM_URL)
    ? siteConfig.TRAINING_FORM_URL
    : "#";

  return (
    <footer className="bg-gradient-to-b from-[#060913] to-[#03050a] border-t border-white/[0.06] text-slate-400 font-sans text-sm mt-12">
      {/* Start Your Learning Journey Glass CTAs Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-[0.2em] text-center mb-8">
          Start Your Learning Journey
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Download Brochure */}
          <a
            href={brochureDownloadPath}
            download
            className="premium-glass-card p-6 rounded-2xl flex items-center gap-4 group hover:border-accent-sky/35 transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-slate-750 transition-colors">
              <FileText className="w-5 h-5 text-accent-sky" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-sky-200 transition-colors">
                Download Brochure
              </h4>
              <p className="text-xs text-slate-400">
                Get full curriculum syllabus in PDF
              </p>
            </div>
          </a>

          {/* Card 2: Connect With Mentor */}
          <a
            href={trainingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-glass-card p-6 rounded-2xl flex items-center gap-4 group hover:border-accent-sky/35 transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-slate-750 transition-colors">
              <Users className="w-5 h-5 text-accent-sky" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-sky-200 transition-colors">
                Connect With Mentor
              </h4>
              <p className="text-xs text-slate-400">
                Discuss custom roadmap & objectives
              </p>
            </div>
          </a>

          {/* Card 3: Apply For Training */}
          <a
            href={trainingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-glass-card p-6 rounded-2xl flex items-center gap-4 group hover:border-accent-sky/35 transition-all text-left"
          >
            <div className="w-12 h-12 rounded-xl bg-primary-blue/35 border border-primary-blue/40 flex items-center justify-center shrink-0 group-hover:bg-primary-blue/50 transition-colors">
              <Send className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-0.5 group-hover:text-sky-100 transition-colors">
                Apply For Training
              </h4>
              <p className="text-xs text-slate-400">
                Enroll in the live interactive labs
              </p>
            </div>
          </a>
        </div>
      </div>

      <div className="border-t border-white/[0.04] my-4" />

      {/* Explore Specialized Domains Category Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-[0.2em]">
            Explore Specialized Domains
          </h3>
          <Link
            href="/#domains"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.08] text-slate-350 hover:text-white border border-white/[0.06] hover:border-white/15 transition-all w-fit"
          >
            <GraduationCap className="w-3.5 h-3.5 text-accent-sky" />
            <span>View All Domains</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {domainGroups.map((group) => (
            <div key={group.category} className="space-y-3.5">
              <h4 className="text-[11px] font-bold text-slate-300 uppercase tracking-[0.12em] select-none">
                {group.category}
              </h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.slug}>
                    <Link
                      href={`/domains/${link.slug}`}
                      className="text-xs text-slate-400 hover:text-accent-sky transition-colors block py-1.5 min-h-[36px] flex items-center"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate Attribution & Disclaimer */}
      <div className="border-t border-white/[0.04] py-10 bg-[#03050a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          {/* Main Brand Core Identity */}
          <div className="text-center space-y-2">
            <h4 className="font-display text-lg font-bold text-white tracking-tight">
              TechDenLab
            </h4>
            <p className="text-xs sm:text-sm text-slate-450 leading-relaxed max-w-lg mx-auto italic">
              Bridging Academic Learning With Industry-Ready Skills
            </p>
            <p className="text-[10px] sm:text-[11px] text-slate-500 tracking-wide font-normal">
              A Specialized Training Initiative Powered By <span className="text-slate-300 font-medium">TechnophilesDen</span>
            </p>
          </div>

          {/* Disclaimer */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3 max-w-4xl mx-auto">
            <div className="w-5 h-5 rounded bg-amber-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-amber-500/80 text-xs font-bold">!</span>
            </div>
            <div className="text-xs text-slate-400 font-sans leading-relaxed">
              <span className="font-semibold text-slate-300 block mb-0.5">Disclaimer</span>
              TechDenLab provides educational and skill-development training only. Training participation does not guarantee employment, placement, certification, internship or any commercial benefit.
            </div>
          </div>

          {/* Copyright Attribution */}
          <div className="text-center text-[10px] text-slate-650 pt-2 select-none">
            <span>© {new Date().getFullYear()} TechDenLab. Powered by TechnophilesDen. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
