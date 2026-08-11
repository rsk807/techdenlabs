"use client";

import { Linkedin, Mail, Phone, Globe } from "lucide-react";
import Link from "next/link";
import { siteConfig, isValidSecureUrl } from "@/config";
import { domainsData } from "@/data/domains";

export default function MarketingFooter() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const element = document.querySelector(id);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/${id}`;
    }
  };

  const handleDomainClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    e.preventDefault();
    // Dispatch a custom event that the Domains component listens for
    const event = new CustomEvent("openDomainModal", { detail: { slug } });
    window.dispatchEvent(event);

    // Scroll to the domains section so the modal context is visible
    const domainsSection = document.querySelector("#domains");
    if (domainsSection) {
      domainsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#060913] to-[#03050a] border-t border-white/[0.06] text-slate-400 font-sans text-sm">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand Identity & Mission */}
          <div className="md:col-span-4 space-y-5">
            <Link
              href="/#home"
              onClick={(e) => handleScrollTo(e, "#home")}
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-white"
            >
              <img
                src="/techdenlab-logo.jpeg"
                alt="TechDenLab Logo"
                className="h-10 w-auto object-contain rounded-lg"
              />
              <span>TechDenLab</span>
            </Link>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Industry-Oriented Training & Workforce Development.
              Empowering the next generation of Cloud Engineers, DevOps Professionals, Cyber Security Analysts, and Emerging Technology Specialists.
            </p>

            <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs">
              A Specialized Learning Initiative by <span className="text-slate-300 font-medium">TechnophilesDen</span>.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              {isValidSecureUrl(siteConfig.COMPANY_LINKEDIN_URL) && (
                <a
                  href={siteConfig.COMPANY_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.1] hover:border-white/15 transition-all min-h-[44px] min-w-[44px]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${siteConfig.CONTACT_EMAIL}`}
                className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.1] hover:border-white/15 transition-all min-h-[44px] min-w-[44px]"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold text-slate-300 uppercase tracking-[0.12em]">
              Quick Links
            </h3>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="/#home"
                  onClick={(e) => handleScrollTo(e, "#home")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors py-1 min-h-[36px] inline-flex items-center"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#leadership"
                  onClick={(e) => handleScrollTo(e, "#leadership")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors py-1 min-h-[36px] inline-flex items-center"
                >
                  About Mentor
                </a>
              </li>
              <li>
                <a
                  href="/#success"
                  onClick={(e) => handleScrollTo(e, "#success")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors py-1 min-h-[36px] inline-flex items-center"
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => handleScrollTo(e, "#contact")}
                  className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors py-1 min-h-[36px] inline-flex items-center"
                >
                  Contact Admissions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Specialized Domains (Opens Modal) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold text-slate-300 uppercase tracking-[0.12em]">
              Specialized Domains
            </h3>
            <ul className="space-y-1">
              {domainsData.map((domain) => (
                <li key={domain.slug}>
                  <a
                    href={`/#domains`}
                    onClick={(e) => handleDomainClick(e, domain.slug)}
                    className="text-xs sm:text-sm text-slate-400 hover:text-accent-sky transition-colors cursor-pointer py-1 min-h-[34px] inline-flex items-center"
                  >
                    {domain.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold text-slate-300 uppercase tracking-[0.12em]">
              Contact
            </h3>
            <div className="space-y-4">
              {/* Email */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-500 uppercase tracking-wider font-medium">
                  <Mail className="w-3 h-3" />
                  <span>Email</span>
                </div>
                <a
                  href="mailto:inquiry@techdenlab.com"
                  className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors block"
                >
                  inquiry@techdenlab.com
                </a>
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] text-slate-500 uppercase tracking-wider font-medium">
                  <Phone className="w-3 h-3" />
                  <span>Phone</span>
                </div>
                <a
                  href="tel:+919661389261"
                  className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors block"
                >
                  +91 96613 89261
                </a>
                <a
                  href="tel:+918109507847"
                  className="text-xs sm:text-sm text-slate-300 hover:text-white transition-colors block"
                >
                  +91 81095 07847
                </a>
              </div>

              {/* Mode */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-500 uppercase tracking-wider font-medium">
                  <Globe className="w-3 h-3" />
                  <span>Mode</span>
                </div>
                <span className="text-xs sm:text-sm text-slate-300 block">
                  Online / Live Interactive
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Story Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-white/[0.06] pt-8 pb-6">
          <div className="max-w-2xl mx-auto text-center space-y-2.5">
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.15em]">
              From Learning to Industry Impact
            </p>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              TechDenLab bridges academic learning with real-world engineering practices through hands-on mentorship, practical projects, and industry-aligned training pathways.
            </p>
          </div>
        </div>
      </div>

      {/* Lower Footer (Disclaimer & Copyright) */}
      <div className="border-t border-white/[0.06] bg-[#03050a] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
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

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-center text-center gap-1.5 text-[11px] text-slate-650 pt-2">
            <span>© {new Date().getFullYear()} TechDenLab.</span>
            <span className="hidden sm:inline text-slate-700">·</span>
            <span>A Specialized Training Initiative Powered By TechnophilesDen.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
