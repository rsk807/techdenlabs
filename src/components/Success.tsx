"use client";

import { motion } from "framer-motion";
import { Users2, GraduationCap, Laptop } from "lucide-react";

interface SuccessStat {
  value: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const successStats: SuccessStat[] = [
  {
    value: "50+",
    label: "Secured Jobs",
    description: "Graduates successfully transitioned into professional engineering roles across AWS, DevOps, and Cyber Security.",
    icon: <GraduationCap className="w-6 h-6 text-accent-sky" />,
  },
  {
    value: "80+",
    label: "Students Trained",
    description: "Upskilled students and IT professionals with enterprise-ready operational practices and infrastructure automation.",
    icon: <Users2 className="w-6 h-6 text-primary-blue" />,
  },
  {
    value: "100%",
    label: "Practical Labs",
    description: "Replace static video courses with dynamic, direct execution on real-world engineering projects and AWS sandboxes.",
    icon: <Laptop className="w-6 h-6 text-accent-sky" />,
  },
];

export default function Success() {
  return (
    <section id="success" className="py-12 sm:py-16 bg-transparent text-white relative border-t border-white/5 scroll-mt-24">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Area */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider">
              Employment Outcomes
            </h2>
            <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
              Secured Placements and <span className="bg-gradient-to-r from-white via-sky-100 to-sky-300 bg-clip-text text-transparent">Practical Skills</span>
            </p>
            <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
              Our training focuses exclusively on real-world systems operation and automated infrastructure pipelines, ensuring graduates acquire the validated operational capability required to secure and succeed in professional roles.
            </p>
          </div>

          {/* Stats Grid Area */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {successStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="liquid-glass-card p-6 rounded-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-slate-800/60 flex items-center justify-center border border-white/5 mb-4">
                      {stat.icon}
                    </div>
                    <span className="font-display text-3xl font-bold block mb-2 text-white">
                      {stat.value}
                    </span>
                    <h3 className="font-display text-sm font-semibold text-accent-sky mb-2">
                      {stat.label}
                    </h3>
                  </div>
                  <p className="text-slate-400 font-sans text-xs leading-relaxed mt-2 border-t border-white/5 pt-3">
                    {stat.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
