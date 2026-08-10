"use client";

import { motion } from "framer-motion";
import { Star, Quote, Award } from "lucide-react";

interface TestimonialItem {
  name: string;
  role: string;
  company?: string;
  feedback: string;
  rating: number;
}

const defaultTestimonials: TestimonialItem[] = [
  {
    name: "Alumni Practitioner",
    role: "Cloud / DevOps Engineer",
    company: "Enterprise Cloud Partner",
    feedback: "The hands-on lab depth at TechDenLab completely changed how I approach infrastructure. The real-world troubleshooting scenarios directly matched what I faced in my technical interviews.",
    rating: 5,
  },
  {
    name: "Security Analyst",
    role: "SOC L2 Analyst",
    company: "Cyber Security Consultancy",
    feedback: "The SIEM correlation and packet analysis labs prepared me to step right into a production SOC environment with zero lag. Exceptional mentorship from Nishant and the team.",
    rating: 5,
  },
  {
    name: "Systems Engineer",
    role: "Infrastructure Engineer",
    company: "SaaS Enterprise",
    feedback: "Comprehensive curriculum with zero fluff. Every single module was grounded in production architecture and direct practical assignments.",
    rating: 5,
  },
];

interface DomainTestimonialsProps {
  domainTitle: string;
}

export default function DomainTestimonials({ domainTitle }: DomainTestimonialsProps) {
  return (
    <section className="py-20 bg-transparent text-white relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-blue/10 border border-primary-blue/20 text-accent-sky text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            Alumni Outcomes
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Student Experiences & Mentorship Impact
          </h2>
          <p className="mt-4 text-slate-400 font-sans text-base leading-relaxed">
            Over 50+ learners have transformed their careers through TechDenLab&apos;s rigorous, industry-led training methodology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {defaultTestimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="liquid-glass-card p-6 sm:p-8 rounded-2xl border border-white/5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(item.rating)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 font-sans text-sm sm:text-base leading-relaxed italic">
                  &ldquo;{item.feedback}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-display text-sm font-bold text-white">
                    {item.name}
                  </h4>
                  <span className="text-xs text-accent-sky font-semibold block">
                    {item.role}
                  </span>
                </div>
                <Quote className="w-6 h-6 text-slate-600" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
