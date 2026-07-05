"use client";

import { Linkedin, Mail, ShieldAlert, Heart } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#060913] to-[#03050a] border-t border-white/5 text-slate-400 font-sans text-sm">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Brand info */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, "#home")}
              className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white"
            >
              <img
                src="/techdenlab-logo.jpeg"
                alt="Techden Lab Logo"
                className="h-10 w-auto object-contain"
              />
              <span>Techden Lab</span>
            </a>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Enterprise-grade educational training and mentoring platform. Dedicated to cloud systems, infrastructure operations, and cyber security domains.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              {isValidSecureUrl(siteConfig.COMPANY_LINKEDIN_URL) && (
                <a
                  href={siteConfig.COMPANY_LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/80 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              <a
                href={`mailto:${siteConfig.CONTACT_EMAIL}`}
                className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700/80 transition-colors"
                aria-label="Email support"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleScrollTo(e, "#home")}
                  className="hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollTo(e, "#about")}
                  className="hover:text-white transition-colors"
                >
                  About Mentor
                </a>
              </li>
              <li>
                <a
                  href="#success"
                  onClick={(e) => handleScrollTo(e, "#success")}
                  className="hover:text-white transition-colors"
                >
                  Success Stories
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Domains */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Domains
            </h3>
            <ul className="space-y-2">
              {[
                "AWS Cloud Computing",
                "DevOps",
                "Cyber Security",
                "Digital Forensics",
                "Networking",
                "Artificial Intelligence & Machine Learning",
                "Database Management Systems (DBMS)",
                "Operating Systems",
                "Big Data Technologies"
              ].map((domain) => (
                <li key={domain}>
                  <a
                    href="#domains"
                    onClick={(e) => handleScrollTo(e, "#domains")}
                    className="hover:text-white transition-colors"
                  >
                    {domain}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Contact
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <span className="block font-semibold text-slate-300">Email:</span>
                <a href={`mailto:${siteConfig.CONTACT_EMAIL}`} className="hover:text-white transition-colors">
                  {siteConfig.CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <span className="block font-semibold text-slate-300">Location:</span>
                <span>Online / Remote</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Footer (Disclaimer & Copyright) */}
      <div className="border-t border-slate-800/80 bg-[#0b111e] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Disclaimer Box */}
          <div className="p-4 rounded-xl liquid-glass-card border border-white/5 flex items-start gap-3 max-w-4xl mx-auto">
            <ShieldAlert className="w-5 h-5 text-amber-500/80 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300 font-sans leading-relaxed">
              <span className="font-semibold text-white block mb-0.5">Disclaimer:</span>
              Techden Lab provides educational and skill-development training only. Training participation does not guarantee employment, placement, certification, internship or any commercial benefit.
            </div>
          </div>

          {/* Copyright & Sign-off */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-850">
            <div>
              <span>© {new Date().getFullYear()} Techden Lab. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
