"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { siteConfig, isValidSecureUrl } from "@/config";
import Link from "next/link";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Domains", href: "#domains" },
  { label: "Success Stories", href: "#success" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      e.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/${href}`;
    }
  };

  return (
    <header
      className={`fixed z-50 transition-all duration-300 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl rounded-full premium-glass-nav ${
        isScrolled ? "top-3 py-2.5 shadow-2xl" : "top-5 py-3"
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
              <img
                src="/techdenlab-logo.jpeg"
                alt="TechDenLab Logo"
                className="h-8 sm:h-9 w-auto object-contain rounded"
              />
              <span className="font-semibold text-white tracking-wide">TechDenLab</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-7">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-medium text-slate-300 hover:text-white transition-colors duration-200"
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
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold liquid-glass-btn text-white"
            >
              Join Training
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 focus:outline-none transition-colors min-h-[44px] min-w-[44px]"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full mt-2 rounded-2xl premium-glass-nav shadow-2xl animate-fade-in border border-white/10 bg-[#090d16]/95 backdrop-blur-2xl">
          <div className="px-3 pt-3 pb-5 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={`/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="flex items-center px-3 py-3 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors min-h-[44px]"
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
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-semibold liquid-glass-btn text-white min-h-[44px]"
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
