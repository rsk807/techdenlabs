"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import Link from "next/link";
import { domainsData, getDomainBySlug } from "@/data/domains";
import { renderDomainIcon } from "./DomainIcons";

interface RelatedDomainsProps {
  relatedSlugs: string[];
  currentSlug: string;
}

export default function RelatedDomains({ relatedSlugs, currentSlug }: RelatedDomainsProps) {
  // Get related domain objects or fallback to others
  const related = relatedSlugs
    .map((slug) => getDomainBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))
    .slice(0, 3);

  // If less than 3, grab first other domains
  if (related.length < 3) {
    const others = domainsData.filter((d) => d.slug !== currentSlug && !related.find((r) => r.slug === d.slug));
    related.push(...others.slice(0, 3 - related.length));
  }

  return (
    <section className="py-20 bg-transparent text-white relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-blue/10 border border-primary-blue/20 text-accent-sky text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            Explore More Pathways
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Related Learning Programs
          </h2>
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Expand your multi-disciplinary engineering skill set with these complementary technology curriculums.
          </p>
        </div>

        {/* 3 Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((domain, idx) => (
            <motion.div
              key={domain.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <Link
                href={`/domains/${domain.slug}`}
                className="liquid-glass-card p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between h-full group hover:border-accent-sky/30 transition-all block"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-slate-750 transition-colors">
                    {renderDomainIcon(domain.iconName, "w-6 h-6 text-accent-sky")}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-sky-200 transition-colors">
                    {domain.title}
                  </h3>
                  <p className="text-slate-400 font-sans text-sm leading-relaxed mb-6">
                    {domain.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent-sky group-hover:text-white transition-colors">
                  Explore Curriculum
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Compare Learning Paths Banner */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-4 px-6 rounded-2xl liquid-glass-card border border-white/5">
            <span className="text-sm font-medium text-slate-300">
              Not sure which technology domain fits your goals?
            </span>
            <Link
              href="/#domains"
              className="text-xs sm:text-sm font-bold text-accent-sky hover:text-white transition-colors inline-flex items-center gap-1"
            >
              Compare All 9 Learning Paths →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
