"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { IndustryProject } from "@/data/domains";

interface IndustryProjectsProps {
  projects: IndustryProject[];
  domainTitle: string;
}

export default function IndustryProjects({ projects, domainTitle }: IndustryProjectsProps) {
  return (
    <section id="projects" className="py-10 sm:py-12 bg-transparent text-white relative border-b border-white/[0.04] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-sky/80 mb-2 block">
            Hands-On Portfolio
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Industry Capstone Projects
          </h2>
          <p className="mt-3 text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Real enterprise scenarios designed to build a verifiable engineering portfolio in {domainTitle}.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="premium-glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Core Deliverables
                  </span>
                  <ul className="space-y-1.5">
                    {project.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-sky shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div className="pt-4 border-t border-white/[0.04] flex flex-wrap items-center gap-1.5">
                {project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-medium text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
