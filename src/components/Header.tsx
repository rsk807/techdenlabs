"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";
import Link from "next/link";
import Image from "next/image";

import { mainNavItems } from "@/data/navigation";
import { handleNavClick, lockBodyScroll } from "@/utils/scroll";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const shouldBeScrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== shouldBeScrolled ? shouldBeScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    lockBodyScroll(isOpen);
    return () => {
      if (isOpen) {
        lockBodyScroll(false);
      }
    };
  }, [isOpen]);



  return (
    <header
      data-scrolled={isScrolled ? "true" : "false"}
      className={`fixed z-50 transition-all duration-500 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl rounded-full premium-glass-nav ${
        isScrolled
          ? "top-3 py-2.5"
          : "top-5 py-3"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white hover:opacity-90 transition-opacity min-h-[44px]"
            >
              <Image
                src="/techdenlab-logo.jpeg"
                alt="TechDenLab Logo"
                width={36}
                height={36}
                className="h-8 sm:h-9 w-auto object-contain rounded"
                priority
              />
              <span className="font-semibold text-white tracking-wide">TechDenLab</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-7">
            {mainNavItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-semibold tracking-wide text-slate-200 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky rounded-md px-1 py-0.5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href={isValidSecureUrl(siteConfig.TRAINING_FORM_URL) ? siteConfig.TRAINING_FORM_URL : "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold liquid-glass-btn text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky min-h-[44px]"
            >
              Join Training
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky active:scale-95 transition-colors min-h-[44px] min-w-[44px]"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full mt-2 rounded-2xl shadow-2xl animate-fade-in border border-white/10 bg-[#060c1a]/92 backdrop-blur-2xl">
          <div className="px-3 pt-3 pb-5 space-y-1">
            {mainNavItems.map((item) => (
              <a
                key={item.label}
                href={`/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href, () => setIsOpen(false))}
                className="flex items-center px-3 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 active:scale-[0.98] transition-all min-h-[44px]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 px-1">
              <a
                href={isValidSecureUrl(siteConfig.TRAINING_FORM_URL) ? siteConfig.TRAINING_FORM_URL : "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-semibold liquid-glass-btn text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky min-h-[44px]"
              >
                Join Training
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
