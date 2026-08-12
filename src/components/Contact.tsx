"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, ExternalLink } from "lucide-react";
import { checkRateLimit } from "@/utils/security";
import { siteConfig, isValidSecureUrl } from "@/config";
import { teamMembers } from "@/data/team";

interface ContactInfo {
  label: string;
  value: string;
  href?: string;
  icon: React.ReactNode;
}

export default function Contact() {
  const contactDetails = useMemo<ContactInfo[]>(() => {
    const defaultContacts: ContactInfo[] = [
      {
        label: "Email Support",
        value: siteConfig.CONTACT_EMAIL,
        href: `mailto:${siteConfig.CONTACT_EMAIL}`,
        icon: <Mail className="w-5 h-5 text-accent-sky" />,
      }
    ];

    const teamContacts = teamMembers
      .filter(m => m.designation !== "Chief Operating Officer")
      .map(m => ({
        label: m.designation,
        value: m.name,
        href: m.linkedin,
        icon: <Linkedin className="w-5 h-5 text-accent-sky" />,
      }));

    return [
      ...defaultContacts,
      ...teamContacts,
      {
        label: "Training Location",
        value: "Online / Live Interactive Sessions",
        icon: <MapPin className="w-5 h-5 text-accent-sky" />,
      }
    ];
  }, []);

  const handleSecureRedirect = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // Check rate limit (1 redirect trigger allowed per 3 seconds)
    if (!checkRateLimit("register_redirect", 3000)) {
      return;
    }

    // Validate redirect target to prevent open redirect vulnerabilities
    if (isValidSecureUrl(siteConfig.TRAINING_FORM_URL)) {
      window.open(siteConfig.TRAINING_FORM_URL, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 bg-transparent relative overflow-hidden border-t border-white/5 scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider mb-2">
            Get Started
          </h2>
          <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Join TechDenLab
          </p>
          <p className="mt-4 text-slate-400 font-sans">
            Start your customized learning track with direct industry mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Form redirection panel */}
          <div className="lg:col-span-7 flex">
            <div className="w-full liquid-glass-card p-8 sm:p-10 rounded-2xl flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-bold text-white">
                  Registration & Enquiry Portal
                </h3>
                <p className="text-slate-350 font-sans text-sm sm:text-base leading-relaxed">
                  For registration or enquiry, please contact us by completing our official Google Form. 
                  Provide your details and areas of interest, and we will follow up with you.
                </p>
                <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-accent-sky uppercase tracking-wider">
                    <span>What happens next?</span>
                  </div>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    Once you submit the form, our team will reach out within 24–48 hours to schedule a diagnostic session and custom career mapping discussion.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={handleSecureRedirect}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold liquid-glass-btn text-white cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky transition-all min-h-[44px]"
                >
                  Register / Enquire Now
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Contact info links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {contactDetails.map((detail, idx) => {
              const content = (
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-slate-800/60 flex items-center justify-center border border-white/5 shrink-0 mt-0.5">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-450 uppercase tracking-wider block mb-1">
                      {detail.label}
                    </span>
                    <span className="text-sm font-semibold text-white font-sans leading-relaxed break-all">
                      {detail.value}
                    </span>
                  </div>
                </div>
              );

              if (detail.href) {
                return (
                  <motion.a
                    key={`${detail.label}-${idx}`}
                    href={detail.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="liquid-glass-card p-6 rounded-2xl flex-1 flex flex-col justify-center"
                  >
                    {content}
                  </motion.a>
                );
              }

              return (
                <motion.div
                  key={`${detail.label}-${idx}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="liquid-glass-card p-6 rounded-2xl flex-1 flex flex-col justify-center"
                >
                  {content}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
