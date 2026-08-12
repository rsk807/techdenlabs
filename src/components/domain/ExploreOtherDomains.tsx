"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import Link from "next/link";
import { getDomainBySlug } from "@/data/domains";
import { renderDomainIcon } from "./DomainIcons";

interface ExploreOtherDomainsProps {
  currentSlug: string;
}

interface DomainMapItem {
  slug: string;
  valueProp: string;
}

interface GroupConfig {
  name: string;
  domains: DomainMapItem[];
}

const groups: GroupConfig[] = [
  {
    name: "Cloud & Infrastructure",
    domains: [
      { slug: "aws-cloud", valueProp: "Design, Deploy & Scale Enterprise Cloud Infrastructure" },
      { slug: "devops", valueProp: "Automate Workflows, CI/CD Pipelines & Kubernetes Clusters" },
    ],
  },
  {
    name: "Security",
    domains: [
      { slug: "cyber-security", valueProp: "Secure Systems, Detect Threats & Manage Incident Response" },
      { slug: "digital-forensics", valueProp: "Investigate Cyber Crimes, Analyze Memory & Trace Intruders" },
    ],
  },
  {
    name: "Data & AI",
    domains: [
      { slug: "artificial-intelligence", valueProp: "Build Intelligent Systems, Neural Networks & Machine Models" },
      { slug: "big-data", valueProp: "Scale High-Throughput Stream Processing & Lakehouse Storage" },
      { slug: "dbms", valueProp: "Optimize Database Relational Design, SQL Queries & Transactions" },
    ],
  },
  {
    name: "Systems",
    domains: [
      { slug: "computer-networking", valueProp: "Architect Core Firewalls, Routing Protocols & Subnet Stacks" },
      { slug: "operating-systems", valueProp: "Master Linux Administration, Systems Internals & Programming" },
    ],
  },
];

export default function ExploreOtherDomains({ currentSlug }: ExploreOtherDomainsProps) {
  return (
    <section className="py-10 sm:py-12 bg-transparent text-white relative border-t border-white/5 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-blue/10 border border-primary-blue/20 text-accent-sky text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            Explore Pathways
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Explore Specialized Domains
          </h2>
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Choose your learning track and build production-ready engineering skills.
          </p>
        </div>

        {/* Grouped Grid Layout */}
        <div className="space-y-12">
          {groups.map((group) => {
            // Filter domains in the group to find configs (excluding current if needed, or keeping it and showing visual indicator - but let's show all and highlight the current page if it belongs)
            const resolvedDomains = group.domains
              .map((item) => {
                const config = getDomainBySlug(item.slug);
                if (!config) return null;
                return {
                  ...config,
                  valueProp: item.valueProp,
                  isCurrent: config.slug === currentSlug,
                };
              })
              .filter((d): d is NonNullable<typeof d> => Boolean(d));

            if (resolvedDomains.length === 0) return null;

            return (
              <div key={group.name} className="space-y-6">
                {/* Group Title header banner */}
                <div className="flex items-center gap-4">
                  <h3 className="text-xs font-bold text-slate-350 uppercase tracking-[0.2em] select-none">
                    {group.name}
                  </h3>
                  <div className="h-px bg-white/[0.06] flex-1" />
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resolvedDomains.map((domain, domainIdx) => (
                    <motion.div
                      key={domain.slug}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: domainIdx * 0.08 }}
                    >
                      <Link
                        href={`/domains/${domain.slug}`}
                        className={`premium-glass-card p-6 sm:p-7 rounded-2xl border flex flex-col justify-between h-full group transition-all block relative ${
                          domain.isCurrent
                            ? "border-primary-blue/35 bg-white/[0.04] shadow-[0_0_20px_rgba(59,130,246,0.06)]"
                            : "border-white/5 hover:border-accent-sky/30"
                        }`}
                      >
                        {/* Active/Current ribbon indicator */}
                        {domain.isCurrent && (
                          <span className="absolute top-4 right-4 bg-primary-blue/20 text-accent-sky text-[10px] font-semibold px-2 py-0.5 rounded-full border border-primary-blue/30 select-none">
                            Current Program
                          </span>
                        )}

                        <div>
                          {/* Icon wrapper */}
                          <div className="w-11 h-11 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center mb-5 group-hover:bg-slate-750 transition-colors">
                            {renderDomainIcon(domain.iconName, "w-5.5 h-5.5 text-accent-sky")}
                          </div>
                          {/* Title */}
                          <h4 className="font-display text-lg font-bold text-white mb-2 group-hover:text-sky-200 transition-colors">
                            {domain.title}
                          </h4>
                          {/* Value Proposition */}
                          <p className="text-slate-400 font-sans text-xs leading-relaxed mb-6">
                            {domain.valueProp}
                          </p>
                        </div>

                        {/* CTA Link */}
                        <div className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                          domain.isCurrent 
                            ? "text-slate-500" 
                            : "text-accent-sky group-hover:text-white"
                        }`}>
                          <span>{domain.isCurrent ? "Active Curriculum" : "View Curriculum"}</span>
                          {!domain.isCurrent && (
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
