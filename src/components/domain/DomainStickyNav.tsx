"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowLeft, FileText, Send, ChevronDown } from "lucide-react";
import Link from "next/link";
import { getDomainBySlug } from "@/data/domains";
import { scrollToSection } from "@/utils/scroll";

import { domainSectionLinks, programGroups as sharedProgramGroups, DOMAIN_ROUTES } from "@/data/navigation";

interface DomainStickyNavProps {
  onPreviewBrochure: () => void;
  domainTitle: string;
  currentSlug: string;
}

export default function DomainStickyNav({
  onPreviewBrochure,
  domainTitle,
  currentSlug,
}: DomainStickyNavProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);

  const activeDomain = getDomainBySlug(currentSlug);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isInsideDesktop = desktopDropdownRef.current?.contains(event.target as Node);
      const isInsideMobile = mobileDropdownRef.current?.contains(event.target as Node);
      if (!isInsideDesktop && !isInsideMobile) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Track scrolling to adjust navigation blur, contrast, and active tab highlights with rAF throttling
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 40);

          // ScrollSpy logic: highlight link based on viewport scroll position
          const scrollPosition = window.scrollY + 200; // Offset for header + safety margin
          let active = "overview";

          for (const link of domainSectionLinks) {
            const el = document.getElementById(link.targetId);
            if (el) {
              const top = el.offsetTop;
              if (scrollPosition >= top - 10) {
                active = link.targetId;
              }
            }
          }
          setActiveSection(active);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    scrollToSection(`#${targetId}`);
    setActiveSection(targetId);
  };

  return (
    <header className="fixed top-3 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 pointer-events-none transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-[32px] md:rounded-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#060913]/94 backdrop-blur-[24px] border border-white/[0.14] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.12)] py-2.5 px-6 md:px-8 lg:px-9"
            : "bg-[#060913]/85 backdrop-blur-[20px] border border-white/[0.10] shadow-[0_8px_32px_0_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] py-3 px-7 md:px-9 lg:px-10"
        }`}
      >
        {/* Desktop Layout — Clean Enterprise Header Row */}
        <div className="hidden md:flex items-center justify-between gap-2 lg:gap-4">
          {/* Left Column: Brand Navigation & Switcher */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            <Link
              href="/#domains"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-350 hover:text-white transition-all py-1.5 px-3 lg:px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/15 active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-accent-sky" />
              <span>Back to Domains</span>
            </Link>
            <span className="text-slate-650 font-light select-none">|</span>
            
            {/* Program Navigator Dropdown */}
            <div className="relative flex flex-col items-start leading-none gap-1" ref={desktopDropdownRef}>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block scale-90 origin-left select-none">
                Program Navigator
              </span>
              <button
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-white hover:text-accent-sky transition-colors cursor-pointer select-none active:scale-95"
              >
                <span>{domainTitle}</span>
                <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-white transition-transform duration-200" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
              </button>

              {/* Logically Grouped Glassmorphic Dropdown */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-3 rounded-2xl bg-[#090d16]/95 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-4.5 w-68 z-50 flex flex-col gap-4.5 animate-fade-in pointer-events-auto max-h-[85vh] overflow-y-auto custom-scrollbar">
                  {/* Current Program Section */}
                  <div className="space-y-2 pb-3 border-b border-white/10">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                      CURRENT PROGRAM
                    </span>
                    <div className="flex items-center gap-2.5 text-[11.5px] py-2 px-3 rounded-lg font-bold text-accent-sky bg-accent-sky/10 border border-accent-sky/30 shadow-[0_0_12px_rgba(6,182,212,0.12)] cursor-default select-none">
                      <svg className="w-3.5 h-3.5 text-accent-sky shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="truncate">{domainTitle}</span>
                    </div>
                  </div>

                  {/* Available Programs Section */}
                  <div className="space-y-3.5">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                      AVAILABLE PROGRAMS
                    </span>
                    {sharedProgramGroups.map((group) => {
                      const availableProgs = group.programs.filter((p) => {
                        if (!activeDomain) return true;
                        return p.slug !== activeDomain.slug && !activeDomain.aliases.includes(p.slug);
                      });
                      if (availableProgs.length === 0) return null;

                      return (
                        <div key={group.category} className="space-y-1.5">
                          <span className="text-[8.5px] font-bold text-slate-550 uppercase tracking-[0.12em] block select-none pl-1">
                            {group.category}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            {availableProgs.map((prog) => (
                              <Link
                                key={prog.slug}
                                href={DOMAIN_ROUTES[prog.slug] || `/domains/${prog.slug}`}
                                onClick={() => setIsDropdownOpen(false)}
                                className="text-[11px] py-1.5 px-2 rounded-lg font-medium text-slate-350 hover:text-white focus:text-white hover:bg-white/[0.05] focus:bg-white/[0.05] outline-none transition-all duration-200 block border border-transparent hover:border-white/5 focus:border-white/10"
                                tabIndex={0}
                              >
                                {prog.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center Column: Navigation links */}
          <nav className="flex items-center space-x-1 lg:space-x-1.5 py-0.5 overflow-x-auto no-scrollbar max-w-[45%] lg:max-w-none">
            {domainSectionLinks.map((link) => {
              const isActive = activeSection === link.targetId;
              return (
                <a
                  key={link.targetId}
                  href={`#${link.targetId}`}
                  onClick={(e) => handleScrollTo(e, link.targetId)}
                  className={`whitespace-nowrap px-2.5 lg:px-3.5 py-1.5 rounded-full transition-all text-[11px] lg:text-xs font-medium border ${
                    isActive
                      ? "bg-gradient-to-b from-white/[0.12] to-white/[0.05] text-white border-white/[0.08] shadow-[0_0_20px_rgba(59,130,246,0.15)] font-semibold"
                      : "text-slate-400 hover:text-slate-200 border-transparent hover:bg-white/[0.05]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Column: CTA triggers */}
          <div className="flex items-center gap-2 lg:gap-2.5 shrink-0">
            <button
              onClick={onPreviewBrochure}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-white/15 py-1.5 px-3 lg:px-3.5 rounded-full transition-all active:scale-95 cursor-pointer min-h-[36px]"
            >
              <FileText className="w-3.5 h-3.5 text-accent-sky" />
              <span>Preview PDF</span>
            </button>
            <button
              onClick={(e) => handleScrollTo(e as unknown as React.MouseEvent<HTMLAnchorElement>, "enquiry")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold liquid-glass-btn text-white py-1.5 px-3.5 lg:px-4 rounded-full transition-all cursor-pointer shadow-md shadow-primary-blue/20 active:scale-95 min-h-[36px]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </button>
          </div>
        </div>

        {/* Mobile Layout — Optimized Stack (larger touch targets) */}
        <div className="md:hidden flex flex-col gap-1.5 py-0.5">
          {/* Mobile Top Row: Back link, Title Dropdown & Action CTA */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <Link
                href="/#domains"
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-slate-300 hover:text-white shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Back to Domains"
              >
                <ArrowLeft className="w-4 h-4 text-accent-sky" />
              </Link>
              
              {/* Mobile Program Navigator Dropdown */}
              <div className="relative min-w-0" ref={mobileDropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-1.5 text-xs font-bold text-white hover:text-accent-sky transition-colors truncate max-w-[150px] sm:max-w-[180px] select-none min-h-[44px] px-1"
                >
                  <span className="truncate">{domainTitle}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                </button>

                {/* Mobile Glassmorphic Dropdown */}
                {isDropdownOpen && (
                  <div className="absolute top-full left-0 mt-3 rounded-2xl bg-[#090d16]/98 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.75)] p-4 w-64 z-50 flex flex-col gap-4 animate-fade-in pointer-events-auto max-h-[75vh] overflow-y-auto custom-scrollbar">
                    {/* Current Program */}
                    <div className="space-y-1.5 pb-2.5 border-b border-white/10">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                        CURRENT PROGRAM
                      </span>
                      <div className="flex items-center gap-2 text-[11px] py-1.5 px-2.5 rounded-lg font-bold text-accent-sky bg-accent-sky/10 border border-accent-sky/30">
                        <svg className="w-3 h-3 text-accent-sky shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span className="truncate">{domainTitle}</span>
                      </div>
                    </div>

                    {/* Available Programs Section */}
                    <div className="space-y-3">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                        AVAILABLE PROGRAMS
                      </span>
                      {sharedProgramGroups.map((group) => {
                        const availableProgs = group.programs.filter((p) => {
                          if (!activeDomain) return true;
                          return p.slug !== activeDomain.slug && !activeDomain.aliases.includes(p.slug);
                        });
                        if (availableProgs.length === 0) return null;

                        return (
                          <div key={group.category} className="space-y-1">
                            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.12em] block select-none pl-1">
                              {group.category}
                            </span>
                            <div className="flex flex-col gap-0.5">
                              {availableProgs.map((prog) => (
                                <Link
                                  key={prog.slug}
                                  href={DOMAIN_ROUTES[prog.slug] || `/domains/${prog.slug}`}
                                  onClick={() => setIsDropdownOpen(false)}
                                  className="text-[10.5px] py-1.5 px-2 rounded-lg font-medium text-slate-350 hover:text-white hover:bg-white/[0.05] transition-all duration-200 block border border-transparent"
                                  tabIndex={0}
                                >
                                  {prog.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={onPreviewBrochure}
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-slate-200 hover:text-white shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center"
                title="Preview Brochure"
                aria-label="Preview Brochure PDF"
              >
                <FileText className="w-4 h-4 text-accent-sky" />
              </button>
              <button
                onClick={(e) => handleScrollTo(e as unknown as React.MouseEvent<HTMLAnchorElement>, "enquiry")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold liquid-glass-btn text-white shadow-sm shrink-0 min-h-[44px]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enquire</span>
              </button>
            </div>
          </div>

          {/* Mobile Bottom Row: Scrollable Tabs - larger touch targets */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 -mx-1 px-1">
            {domainSectionLinks.map((link) => {
              const isActive = activeSection === link.targetId;
              return (
                <a
                  key={link.targetId}
                  href={`#${link.targetId}`}
                  onClick={(e) => handleScrollTo(e, link.targetId)}
                  className={`whitespace-nowrap px-3.5 py-2 rounded-full transition-all text-xs font-medium border flex items-center shrink-0 min-h-[40px] ${
                    isActive
                      ? "bg-gradient-to-b from-white/[0.12] to-white/[0.05] text-white border-white/[0.08] shadow-[0_0_15px_rgba(59,130,246,0.12)] font-semibold"
                      : "text-slate-400 border-transparent hover:bg-white/[0.05]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
