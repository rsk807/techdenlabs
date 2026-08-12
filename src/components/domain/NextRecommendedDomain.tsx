"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import Link from "next/link";
import { getDomainBySlug } from "@/data/domains";
import { renderDomainIcon } from "./DomainIcons";

interface RecommendationData {
  targetSlug: string;
  rationale: string;
}

const recommendationMap: Record<string, RecommendationData> = {
  "devops": {
    targetSlug: "aws-cloud",
    rationale: "Most DevOps engineers work extensively with AWS services including EC2, EKS, IAM, VPC, and CloudFormation.",
  },
  "aws-cloud": {
    targetSlug: "devops",
    rationale: "DevOps practices build directly on cloud foundations to automate environment provisioning, scaling, and CI/CD pipelines.",
  },
  "cyber-security": {
    targetSlug: "digital-forensics",
    rationale: "Digital forensics provides the deep analytical, memory, and disk investigation skills needed to fully trace breaches identified in SOC operations.",
  },
  "digital-forensics": {
    targetSlug: "cyber-security",
    rationale: "SOC operations provide real-time monitoring and threat prevention workflows to supplement post-incident forensic investigations.",
  },
  "artificial-intelligence": {
    targetSlug: "big-data",
    rationale: "Modern deep learning models require robust, high-throughput distributed data pipelines built on Kafka, Spark, and data lakes.",
  },
  "big-data": {
    targetSlug: "dbms",
    rationale: "Mastering core database relational design, transactions, and indexing provides the foundation for massive distributed data query optimization.",
  },
  "dbms": {
    targetSlug: "big-data",
    rationale: "Transitioning database storage concepts into massive stream processing and distributed data architectures (Spark, Kafka) scales data engineering.",
  },
  "computer-networking": {
    targetSlug: "cyber-security",
    rationale: "Network engineering forms the absolute base of all firewall, routing, and access control lists required to secure enterprise environments.",
  },
  "operating-systems": {
    targetSlug: "computer-networking",
    rationale: "Linux administration combined with systems programming interfaces directly with sockets, network stacks, and interface configurations.",
  },
};

interface NextRecommendedDomainProps {
  currentSlug: string;
}

export default function NextRecommendedDomain({ currentSlug }: NextRecommendedDomainProps) {
  const recommendation = recommendationMap[currentSlug];
  if (!recommendation) return null;

  const targetDomain = getDomainBySlug(recommendation.targetSlug);
  if (!targetDomain) return null;

  return (
    <section className="py-10 sm:py-12 bg-transparent text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/[0.08] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] overflow-hidden"
        >
          {/* Subtle blue accent background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary-blue/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-sky/10 border border-accent-sky/20 text-accent-sky text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-6">
            <Compass className="w-3.5 h-3.5" />
            <span>Recommended Next Step</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            {/* Recommendation info */}
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center shrink-0">
                  {renderDomainIcon(targetDomain.iconName, "w-5 h-5 text-accent-sky")}
                </div>
                <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                  {targetDomain.title}
                </h3>
              </div>

              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Why Learn This Next?
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  {recommendation.rationale}
                </p>
              </div>
            </div>

            {/* CTA action */}
            <div className="shrink-0 pt-2 sm:pt-0">
              <Link
                href={`/domains/${targetDomain.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold bg-primary-blue hover:bg-blue-600 text-white shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 active:scale-95 transition-all w-full sm:w-auto justify-center"
              >
                <span>Explore {targetDomain.shortTitle} Curriculum</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
