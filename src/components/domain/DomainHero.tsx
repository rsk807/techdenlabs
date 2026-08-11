"use client";

import { motion } from "framer-motion";
import {
  Clock,
  BookOpen,
  Briefcase,
  Award,
  ArrowRight,
  FileText,
  Download,
  CheckCircle2,
} from "lucide-react";
import { DomainConfig } from "@/data/domains";
import { renderDomainIcon } from "./DomainIcons";
import DomainHeroVisual from "./DomainHeroVisual";
import { trackEvent } from "@/utils/analytics";

interface DomainHeroProps {
  domain: DomainConfig;
  onPreviewBrochure: () => void;
}

// Domain-Specific Certification Outcomes (Role + Alignment)
function getDomainCertification(slug: string) {
  switch (slug) {
    case "aws-cloud":
    case "aws":
    case "cloud":
      return {
        role: "Cloud Engineer",
        alignment: "AWS Aligned",
      };
    case "devops":
      return {
        role: "DevOps Engineer",
        alignment: "CKA Aligned",
      };
    case "cyber-security":
    case "cybersec":
    case "security":
      return {
        role: "SOC Analyst",
        alignment: "Security Aligned",
      };
    case "digital-forensics":
    case "forensics":
      return {
        role: "DFIR Analyst",
        alignment: "Forensics Aligned",
      };
    case "artificial-intelligence":
    case "ai-ml":
    case "aiml":
      return {
        role: "AI/ML Engineer",
        alignment: "Applied AI Aligned",
      };
    case "computer-networking":
    case "cn":
    case "networking":
      return {
        role: "Network Engineer",
        alignment: "CCNA Aligned",
      };
    case "dbms":
      return {
        role: "Database Admin",
        alignment: "SQL DBA Aligned",
      };
    case "operating-systems":
    case "os":
      return {
        role: "Systems Admin",
        alignment: "Linux Aligned",
      };
    case "big-data":
    case "bigdata":
    default:
      return {
        role: "Data Engineer",
        alignment: "Lakehouse Aligned",
      };
  }
}

// Domain-Aware Trust Features for the Hero Footer Strip
function getDomainTrustFeatures(slug: string) {
  switch (slug) {
    case "aws-cloud":
    case "aws":
    case "cloud":
      return [
        "Industry Mentors",
        "Cloud Architecture Projects",
        "AWS Cloud Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "devops":
      return [
        "Industry Mentors",
        "CI/CD Pipeline Projects",
        "Kubernetes & IaC Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "cyber-security":
    case "cybersec":
    case "security":
      return [
        "SOC Mentors",
        "SIEM & Threat Hunting",
        "Hands-on SOC Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "digital-forensics":
    case "forensics":
      return [
        "DFIR Mentors",
        "Evidence Analysis",
        "Investigation Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "artificial-intelligence":
    case "ai-ml":
    case "aiml":
      return [
        "AI/ML Mentors",
        "Deep Learning Models",
        "Model Dev Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "computer-networking":
    case "cn":
    case "networking":
      return [
        "Network Mentors",
        "Enterprise Routing",
        "Packet Analysis Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "dbms":
      return [
        "Database Mentors",
        "Cluster Architectures",
        "SQL & Query Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "operating-systems":
    case "os":
      return [
        "Systems Mentors",
        "Kernel & OS Projects",
        "Linux Admin Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
    case "big-data":
    case "bigdata":
    default:
      return [
        "Data Mentors",
        "Lakehouse Pipelines",
        "Kafka & Spark Labs",
        "Placement Support",
        "Certificate of Mastery",
        "1:1 Career Guidance",
      ];
  }
}

export default function DomainHero({ domain, onPreviewBrochure }: DomainHeroProps) {
  const certInfo = getDomainCertification(domain.slug);
  const trustFeatures = getDomainTrustFeatures(domain.slug);

  const handleScrollToEnquiry = () => {
    const el = document.querySelector("#enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadClick = () => {
    trackEvent("download_brochure", domain.slug, domain.title);
  };

  return (
    <section className="relative pt-12 pb-16 lg:pt-14 lg:pb-20 overflow-hidden bg-gradient-to-b from-[#0F172A]/70 via-[#0A0F1D] to-[#060913] text-white border-b border-white/[0.04]">
      {/* Domain-Specific Background Recognizable Blueprint Illustration */}
      <DomainHeroVisual slug={domain.slug} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl lg:max-w-[740px] xl:max-w-[780px] space-y-6">
          {/* Badge & Icon Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full premium-glass-card text-xs font-medium text-slate-300"
          >
            <div className="w-5 h-5 rounded-full bg-primary-blue/30 flex items-center justify-center text-accent-sky shrink-0">
              {renderDomainIcon(domain.iconName, "w-3 h-3 text-accent-sky")}
            </div>
            <span className="text-slate-200 tracking-wide font-medium">{domain.badge}</span>
          </motion.div>

          {/* Main Title & Description with balanced typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="space-y-3"
          >
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15] text-balance">
              {domain.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-2xl font-normal text-balance">
              {domain.tagline}
            </p>
          </motion.div>

          {/* Action CTAs - Perfectly Aligned Equal Height */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
          >
            <button
              onClick={onPreviewBrochure}
              className="h-11 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-full text-xs sm:text-sm font-semibold liquid-glass-btn text-white cursor-pointer shadow-md shadow-primary-blue/20 active:scale-95 transition-all min-h-[44px]"
            >
              <FileText className="w-4 h-4 text-sky-200" />
              <span>Preview Brochure</span>
            </button>

            <a
              href={domain.brochure.downloadPath}
              download
              onClick={handleDownloadClick}
              className="h-11 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 rounded-full text-xs sm:text-sm font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-slate-200 hover:text-white transition-all cursor-pointer active:scale-95 min-h-[44px]"
            >
              <Download className="w-4 h-4 text-accent-sky" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={handleScrollToEnquiry}
              className="h-11 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 rounded-full text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/10 transition-all cursor-pointer active:scale-95 min-h-[44px]"
            >
              <span>Enquire</span>
              <ArrowRight className="w-3.5 h-3.5 text-accent-sky" />
            </button>
          </motion.div>

          {/* Strict Hero Stat Cards System - Expanded Width, Generous Right Padding, Zero Overflow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.18fr] gap-2.5 sm:gap-3 pt-3 w-full max-w-full sm:max-w-[740px] xl:max-w-[780px]"
          >
            {/* Card 1: Sessions */}
            <div className="premium-glass-card h-auto py-3 px-3.5 rounded-xl flex items-center gap-2.5 min-h-[74px]">
              <div className="w-8 h-8 rounded-lg bg-primary-blue/15 border border-primary-blue/20 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-accent-sky" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-xs sm:text-[13px] font-bold text-white break-words sm:whitespace-nowrap leading-tight">
                  {domain.stats.duration}
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 break-words sm:whitespace-nowrap leading-tight mt-0.5">
                  Live Classes
                </div>
              </div>
            </div>

            {/* Card 2: Modules */}
            <div className="premium-glass-card h-auto py-3 px-3.5 rounded-xl flex items-center gap-2.5 min-h-[74px]">
              <div className="w-8 h-8 rounded-lg bg-primary-blue/15 border border-primary-blue/20 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4 text-accent-sky" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-xs sm:text-[13px] font-bold text-white break-words sm:whitespace-nowrap leading-tight">
                  5 Modules
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 break-words sm:whitespace-nowrap leading-tight mt-0.5">
                  Full Syllabus
                </div>
              </div>
            </div>

            {/* Card 3: Projects */}
            <div className="premium-glass-card h-auto py-3 px-3.5 rounded-xl flex items-center gap-2.5 min-h-[74px]">
              <div className="w-8 h-8 rounded-lg bg-primary-blue/15 border border-primary-blue/20 flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4 text-accent-sky" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display text-xs sm:text-[13px] font-bold text-white break-words sm:whitespace-nowrap leading-tight">
                  10+ Labs
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-400 break-words sm:whitespace-nowrap leading-tight mt-0.5">
                  Real Projects
                </div>
              </div>
            </div>

            {/* Card 4: Domain-Specific Certification Outcome */}
            <div className="premium-glass-card h-auto py-3 px-3.5 rounded-xl flex items-center gap-2.5 sm:gap-3 bg-emerald-500/[0.07] border-emerald-500/25 shadow-[0_0_16px_rgba(16,185,129,0.12),inset_0_1px_0_0_rgba(255,255,255,0.12)] group min-h-[74px]">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Award className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="min-w-0 flex-1 pr-1">
                <div className="font-display text-xs sm:text-[13px] font-bold text-white break-words sm:whitespace-nowrap leading-tight">
                  {certInfo.role}
                </div>
                <div className="text-[10px] sm:text-[11px] text-emerald-400/90 font-medium break-words sm:whitespace-nowrap leading-tight mt-0.5">
                  {certInfo.alignment}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section: Dedicated Hero Footer Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.24 }}
            className="w-full max-w-full sm:max-w-[740px] xl:max-w-[780px] rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)] px-4 py-3 sm:px-6 sm:py-3.5 mt-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-2.5 items-center">
              {trustFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-sky shrink-0" />
                  <span className="text-xs font-medium text-slate-300 break-words sm:whitespace-nowrap leading-tight">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
