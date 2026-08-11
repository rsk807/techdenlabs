"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowLeft, FileText, Send, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getDomainBySlug } from "@/data/domains";

interface NavLink {
  label: string;
  targetId: string;
}

const navLinks: NavLink[] = [
  { label: "Overview", targetId: "overview" },
  { label: "Roadmap", targetId: "roadmap" },
  { label: "What You'll Build", targetId: "build" },
  { label: "Outcomes", targetId: "outcomes" },
  { label: "Curriculum", targetId: "curriculum" },
  { label: "Tools", targetId: "tools" },
  { label: "Projects", targetId: "projects" },
];

interface ProgramGroup {
  category: string;
  programs: {
    label: string;
    slug: string;
  }[];
}

const PROGRAM_ROUTES: Record<string, string> = {
  aws: "/domains/aws",
  devops: "/domains/devops",
  cybersecurity: "/domains/cybersecurity",
  forensics: "/domains/digital-forensics",
  aiml: "/domains/ai-ml",
  bigdata: "/domains/big-data",
  dbms: "/domains/dbms",
  networks: "/domains/computer-networking",
  os: "/domains/os"
};

const programGroups: ProgramGroup[] = [
  {
    category: "Cloud & Infrastructure",
    programs: [
      { label: "AWS Cloud Computing", slug: "aws" },
      { label: "DevOps Engineering", slug: "devops" },
    ],
  },
  {
    category: "Security",
    programs: [
      { label: "Cyber Security & SOC", slug: "cybersecurity" },
      { label: "Digital Forensics", slug: "forensics" },
    ],
  },
  {
    category: "Data & AI",
    programs: [
      { label: "AI & Machine Learning", slug: "aiml" },
      { label: "Big Data Technologies", slug: "bigdata" },
      { label: "DBMS & SQL", slug: "dbms" },
    ],
  },
  {
    category: "Systems",
    programs: [
      { label: "Computer Networks", slug: "networks" },
      { label: "Operating Systems", slug: "os" },
    ],
  },
];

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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const activeDomain = getDomainBySlug(currentSlug);
  const currentProgram = programGroups
    .flatMap((g) => g.programs)
    .find((p) => {
      if (!activeDomain) return false;
      return p.slug === activeDomain.slug || activeDomain.aliases.includes(p.slug);
    });

  const handleProgramClick = (progSlug: string) => {
    const route = PROGRAM_ROUTES[progSlug] || `/domains/${progSlug}`;
    setIsDropdownOpen(false);
    router.push(route);
  };

  // Close dropdown reactively when route changes
  useEffect(() => {
    setIsDropdownOpen(false);
  }, [pathname]);

  // Close dropdown when clicking outside (deferred to next tick to allow
  // Link click events inside the dropdown to fire before unmount)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Track scrolling to adjust navigation blur, contrast, and active tab highlights
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // ScrollSpy logic: highlight link based on viewport scroll position
      const scrollPosition = window.scrollY + 200; // Offset for header + safety margin
      let active = "overview";

      for (const link of navLinks) {
        const el = document.getElementById(link.targetId);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top - 10) {
            active = link.targetId;
          }
        }
      }
      setActiveSection(active);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -120; // Exact offset matching the sticky navigation bar
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(targetId);
    }
  };

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 pointer-events-none transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-[32px] md:rounded-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/[0.03] backdrop-blur-[24px] border border-white/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65),0_0_20px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.06)] py-2.5 px-6 md:px-8 lg:px-9"
            : "bg-white/[0.04] backdrop-blur-[20px] border border-white/[0.08] shadow-[0_8px_32_0_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.08)] py-3 px-7 md:px-9 lg:px-10"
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
            <div className="relative flex flex-col items-start leading-none gap-1" ref={dropdownRef}>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block scale-90 origin-left select-none">
                Program Navigator
              </span>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-white hover:text-accent-sky transition-colors cursor-pointer select-none active:scale-95"
              >
                <span>{domainTitle}</span>
                <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-white transition-transform duration-200" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
              </button>

              {/* Logically Grouped Glassmorphic Dropdown */}
              {isDropdownOpen && (
                <div onMouseDown={(e) => e.stopPropagation()} className="absolute top-full left-0 mt-3 rounded-2xl bg-[#090d16]/95 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-4.5 w-68 z-50 flex flex-col gap-4.5 animate-fade-in pointer-events-auto max-h-[85vh] overflow-y-auto custom-scrollbar">
                  {/* Current Program Section */}
                  <div className="space-y-2 pb-3 border-b border-white/10">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                      CURRENT PROGRAM
                    </span>
                    <div className="flex items-center gap-2.5 text-[11.5px] py-2 px-3 rounded-lg font-bold text-accent-sky bg-accent-sky/10 border border-accent-sky/30 shadow-[0_0_12px_rgba(6,182,212,0.12)] cursor-default select-none">
                      <svg className="w-3.5 h-3.5 text-accent-sky shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{currentProgram?.label || domainTitle}</span>
                    </div>
                  </div>

                  {/* Available Programs Section */}
                  <div className="space-y-3.5">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                      AVAILABLE PROGRAMS
                    </span>
                    {programGroups.map((group) => {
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
                              <button
                                key={prog.slug}
                                type="button"
                                onClick={() => handleProgramClick(prog.slug)}
                                className="text-[11px] py-1.5 px-2 rounded-lg font-medium text-slate-350 hover:text-white focus:text-white hover:bg-white/[0.05] focus:bg-white/[0.05] outline-none transition-all duration-200 block w-full text-left border border-transparent hover:border-white/5 focus:border-white/10 cursor-pointer"
                                tabIndex={0}
                              >
                                {prog.label}
                              </button>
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
            {navLinks.map((link) => {
              const isActive = activeSection === link.targetId;
              return (
                <a
                  key={link.targetId}
                  href={`#${link.targetId}`}
                  onClick={(e) => handleScrollTo(e, link.targetId)}
                  className={`whitespace-nowrap px-2.5 lg:px-3.5 py-1.5 rounded-full transition-all text-[11px] lg:text-xs font-medium border ${
                    isActive
                      ? "bg-gradient-to-b from-white/[0.12] to-white/[0.05] text-white border-white/[0.08] shadow-[0_0_20px_rgba(59,130,246,0.15)] font-semibold"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] border-transparent"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Column: CTA Buttons */}
          <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
            <button
              onClick={onPreviewBrochure}
              className="inline-flex items-center gap-1.5 px-3 lg:px-4 py-1.5 rounded-full text-xs font-semibold bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/[0.06] hover:border-white/15 transition-all cursor-pointer active:scale-95"
            >
              <FileText className="w-3.5 h-3.5 text-accent-sky" />
              <span>Brochure</span>
            </button>
            <a
              href="#enquiry"
              onClick={(e) => handleScrollTo(e, "enquiry")}
              className="inline-flex items-center gap-1.5 px-4 lg:px-4.5 py-1.5 rounded-full text-xs font-semibold liquid-glass-btn text-white transition-all active:scale-95"
            >
              <Send className="w-3 h-3" />
              <span>Enquire</span>
            </a>
          </div>
        </div>

        {/* Mobile & Tablet Layout — Multi-Row Transform */}
        <div className="md:hidden flex flex-col gap-2.5">
          {/* Mobile Top Row: Back link, Brand Title, Action CTAs */}
          <div className="flex items-center justify-between gap-2 min-h-[44px]">
            <Link
              href="/#domains"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-350 bg-white/[0.04] py-2 px-3 rounded-full border border-white/[0.06] shrink-0 min-h-[36px] active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-accent-sky" />
              <span>Back</span>
            </Link>

            {/* Mobile Dropdown Switcher Trigger */}
            <div className="relative flex-1 text-center min-w-0 px-1" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white uppercase tracking-wider mx-auto min-h-[40px] py-1 max-w-full truncate cursor-pointer active:scale-95"
              >
                <span className="truncate">{domainTitle}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
              </button>

              {isDropdownOpen && (
                <div onMouseDown={(e) => e.stopPropagation()} className="absolute top-full left-1/2 -translate-x-1/2 mt-3 rounded-2xl bg-[#090d16]/98 backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65)] p-4 w-60 z-50 flex flex-col gap-4 text-left animate-fade-in pointer-events-auto max-h-[70vh] overflow-y-auto custom-scrollbar">
                  {/* Current Program Section */}
                  <div className="space-y-1.5 pb-2.5 border-b border-white/10">
                    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                      CURRENT PROGRAM
                    </span>
                    <div className="flex items-center gap-2 text-[10.5px] py-1.5 px-2.5 rounded-lg font-bold text-accent-sky bg-accent-sky/10 border border-accent-sky/30 shadow-[0_0_10px_rgba(6,182,212,0.1)] cursor-default select-none">
                      <svg className="w-3 h-3 text-accent-sky shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span>{currentProgram?.label || domainTitle}</span>
                    </div>
                  </div>

                  {/* Available Programs Section */}
                  <div className="space-y-3">
                    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.15em] block select-none">
                      AVAILABLE PROGRAMS
                    </span>
                    {programGroups.map((group) => {
                      const availableProgs = group.programs.filter((p) => {
                        if (!activeDomain) return true;
                        return p.slug !== activeDomain.slug && !activeDomain.aliases.includes(p.slug);
                      });
                      if (availableProgs.length === 0) return null;

                      return (
                        <div key={group.category} className="space-y-1">
                          <span className="text-[8px] font-bold text-slate-550 uppercase tracking-[0.1em] block select-none pl-1">
                            {group.category}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            {availableProgs.map((prog) => (
                              <button
                                key={prog.slug}
                                type="button"
                                onClick={() => handleProgramClick(prog.slug)}
                                className="text-[10.5px] py-1.5 px-2 rounded-lg font-medium text-slate-350 hover:text-white hover:bg-white/[0.05] transition-all duration-200 block w-full text-left border border-transparent cursor-pointer"
                                tabIndex={0}
                              >
                                {prog.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Compact Action Items */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={onPreviewBrochure}
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-slate-300 hover:text-white active:scale-90 transition-all cursor-pointer min-h-[36px]"
                aria-label="Preview Brochure"
              >
                <FileText className="w-4 h-4 text-accent-sky" />
              </button>
              <a
                href="#enquiry"
                onClick={(e) => handleScrollTo(e, "enquiry")}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-blue text-white active:scale-90 transition-all min-h-[36px]"
                aria-label="Enquire Now"
              >
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Mobile Bottom Row: Scrollable Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 -mx-1 px-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.targetId;
              return (
                <a
                  key={link.targetId}
                  href={`#${link.targetId}`}
                  onClick={(e) => handleScrollTo(e, link.targetId)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full transition-all text-[11px] font-medium border flex items-center shrink-0 min-h-[34px] ${
                    isActive
                      ? "bg-gradient-to-b from-white/[0.12] to-white/[0.05] text-white border-white/[0.08] shadow-[0_0_15px_rgba(59,130,246,0.12)] font-semibold"
                      : "text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] border-transparent"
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
