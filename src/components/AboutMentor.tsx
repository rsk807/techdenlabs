"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  ShieldCheck,
  Zap,
  Users,
  GraduationCap,
  Linkedin,
  ChevronLeft,
  ChevronRight,
  Brain,
  HardDrive,
  Shield,
  Cloud,
  Server,
  LineChart,
  BookOpen,
  Code,
} from "lucide-react";
import Image from "next/image";
import { isValidSecureUrl } from "@/config";

interface ExpertiseCard {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface TeamMember {
  name: string;
  designation: string;
  role: string;
  experience?: string;
  expertise: string[];
  description: string;
  image: string;
  linkedin: string;
  objectPosition: string;
  expertiseCards: ExpertiseCard[];
}

const teamMembers: TeamMember[] = [
  {
    name: "Sushant Kumar",
    designation: "Founder",
    role: "Cybersecurity Engineer • Full Stack Developer • AI Systems Developer",
    expertise: [
      "Cybersecurity",
      "Full Stack Dev",
      "AI Systems Dev",
      "Cloud Security",
      "Digital Forensics",
      "SecOps Strategy",
    ],
    description:
      "Founder of TechDenLab and a Cybersecurity Engineer focused on Artificial Intelligence, Digital Forensics, Cloud Security, and practical education. Passionate about bridging academic foundations with enterprise environments through real-world deployment projects and secure system architectures.",
    image: "/sushant.jpeg",
    linkedin: "https://www.linkedin.com/in/sushant-kumar-csf/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Cyber Security Ops",
        description:
          "Delivering advanced threat intelligence, vulnerability assessment, secure infrastructure design, and proactive defense mechanisms to protect enterprise assets.",
        icon: <Shield className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Artificial Intelligence",
        description:
          "Designing scalable AI-powered systems, implementing advanced LLM integrations, and building automated security intelligence for next-generation platforms.",
        icon: <Brain className="w-5 h-5 text-primary-blue" />,
      },
      {
        title: "Digital Forensics",
        description:
          "Conducting complex incident response, malware analysis, and forensic investigations while preserving critical evidence to secure operations against breaches.",
        icon: <HardDrive className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Full Stack Engineering",
        description:
          "Architecting responsive, high-performance web architectures with React, Node.js, and secure backend systems for optimal enterprise software scalability.",
        icon: <Code className="w-5 h-5 text-primary-blue" />,
      },
    ],
  },
  {
    name: "Nishant Kumar",
    designation: "Co-Founder",
    role: "Senior Solutions Architect • Senior Pre-Sales Consultant",
    experience: "7+ Years Industry Experience",
    expertise: [
      "Cloud Architecture",
      "DevOps Platforms",
      "Enterprise Infra",
      "Solution Advising",
      "Pre-Sales Consult",
      "Systems Scaling",
    ],
    description:
      "Co-Founder of TechDenLab with extensive industry experience in AWS Cloud Solutions, DevOps platforms, and Enterprise Infrastructure. Dedicated to building outcome-based training systems that equip learners with validated operational skills for real-world enterprise careers.",
    image: "/nishant_new.png",
    linkedin: "https://www.linkedin.com/in/nishant-kumar-59203a77/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Enterprise Architecture",
        description:
          "Designing resilient cloud infrastructure, multi-cloud migrations, and secure system architectures to scale business operations and optimize resource usage.",
        icon: <Zap className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Infrastructure Automation",
        description:
          "Deploying automated pipelines using Infrastructure as Code, Kubernetes, and containerization to achieve reliable and highly repeatable delivery workflows.",
        icon: <ShieldCheck className="w-5 h-5 text-primary-blue" />,
      },
      {
        title: "Pre-Sales Advisory",
        description:
          "Translating complex enterprise requirements into technical solutions through consultative design workshops, feasibility studies, and direct customer engagement.",
        icon: <Award className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Technical Instruction",
        description:
          "Mentoring teams and learners through hands-on labs in AWS, DevOps, networking, and system operations to build production-ready professional capabilities.",
        icon: <Users className="w-5 h-5 text-primary-blue" />,
      },
    ],
  },
  {
    name: "Chetan Shardul",
    designation: "Co-Founder",
    role: "Cloud Transformation Leader",
    experience: "5+ Years Industry Experience",
    expertise: [
      "Cloud Strategy",
      "Multi-Cloud Ops",
      "VMware Platforms",
      "Nutanix Systems",
      "DevSecOps Pipelines",
      "Data Engineering",
    ],
    description:
      "Cloud Transformation Leader at TechDenLab with extensive expertise in VMware virtualization, Nutanix HCI, and hybrid cloud migrations. Specializing in DevSecOps pipelines and platform engineering to guide organizations through secure enterprise cloud transformation.",
    image: "/chetan_updated.jpeg",
    linkedin: "https://www.linkedin.com/in/chetan-shardul-4702041b3/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Cloud Transformation",
        description:
          "Leading hybrid cloud migrations and infrastructure modernization across AWS, Azure, and GCP to accelerate digitalization and optimize operational costs.",
        icon: <Server className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Platform Engineering",
        description:
          "Configuring Kubernetes, VMware, Nutanix, and Red Hat OpenShift environments to build scalable, secure, and highly available internal developer platforms.",
        icon: <Cloud className="w-5 h-5 text-primary-blue" />,
      },
      {
        title: "DevSecOps Integration",
        description:
          "Implementing CI/CD pipelines, Terraform configuration, and Ansible automation with embedded security checks for continuous compliance and fast delivery.",
        icon: <ShieldCheck className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Strategic Consulting",
        description:
          "Guiding executive leadership on technology roadmaps, platform modernization, data analytics platforms, and structured risk mitigation plans for growth.",
        icon: <LineChart className="w-5 h-5 text-primary-blue" />,
      },
    ],
  },
  {
    name: "Ruchi Dave",
    designation: "Chief Operating Officer",
    role: "Chief Operating Officer",
    experience: "8+ Years Academic & Industry Experience",
    expertise: [
      "Operations Strategy",
      "Cloud Solutions",
      "Systems Operations",
      "AWS Platform Ops",
      "Program Management",
      "Academic Research",
    ],
    description:
      "Chief Operating Officer of TechDenLab with a background in engineering education and cloud solutions. Specializing in operations management, program delivery, and cloud governance, she coordinates training initiatives to bridge academic learning with enterprise operations.",
    image: "/ruchi_new.png",
    linkedin: "https://www.linkedin.com/in/ruchi-dave-16600a168/",
    objectPosition: "50% 15%",
    expertiseCards: [
      {
        title: "Operations Management",
        description:
          "Directing daily organizational workflows, scaling business operations, and fostering cross-functional alignment to achieve tech deployment and service growth.",
        icon: <Users className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Cloud Infrastructure",
        description:
          "Applying AWS Certified Solutions Architect expertise and cloud governance principles to manage cloud deployment, cost optimization, and systems stability.",
        icon: <Cloud className="w-5 h-5 text-primary-blue" />,
      },
      {
        title: "Program Execution",
        description:
          "Managing complex delivery timelines, optimizing resource allocation, and ensuring high-quality control standards across enterprise training engagements.",
        icon: <ShieldCheck className="w-5 h-5 text-accent-sky" />,
      },
      {
        title: "Academic Operations",
        description:
          "Leveraging background in engineering education and research to align enterprise training programs with academic institutions and university curriculums.",
        icon: <BookOpen className="w-5 h-5 text-primary-blue" />,
      },
    ],
  },
];

export default function AboutMentor() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % teamMembers.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  // Mobile swipe support
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNext();
    }
    if (isRightSwipe) {
      handlePrev();
    }
  };

  const member = teamMembers[activeIndex];

  return (
    <section id="leadership" className="py-12 sm:py-16 bg-transparent relative overflow-hidden border-t border-white/5 scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-blue/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider mb-2">
            Leadership Team
          </h2>
          <p className="font-display text-sm sm:text-base text-slate-400 leading-relaxed">
            Meet the professionals driving TechDenLab&apos;s mission to deliver industry-focused education, hands-on training and real-world technical expertise across multiple domains.
          </p>
        </div>

        {/* Tab Navigation Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {teamMembers.map((m, idx) => (
            <button
              key={m.name}
              onClick={() => setActiveIndex(idx)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-sky min-h-[44px] flex items-center ${
                activeIndex === idx
                  ? "bg-slate-900/85 border-accent-sky text-white shadow-lg shadow-sky-500/10"
                  : "bg-slate-950/20 border-white/5 text-slate-400 hover:text-white hover:border-white/10"
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Swipeable Profile Container */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative max-w-5xl mx-auto px-2 sm:px-12"
        >
          {/* Navigation Arrows (Desktop) */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/3 -translate-y-1/2 hidden xl:flex items-center justify-center w-12 h-12 rounded-full bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all duration-200 z-20 hover:scale-105 cursor-pointer min-h-[44px] min-w-[44px]"
            aria-label="Previous Team Member"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/3 -translate-y-1/2 hidden xl:flex items-center justify-center w-12 h-12 rounded-full bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all duration-200 z-20 hover:scale-105 cursor-pointer min-h-[44px] min-w-[44px]"
            aria-label="Next Team Member"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Animating Container for Entire Bio and Areas of Expertise */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              {/* Profile Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Profile Picture */}
                <div className="lg:col-span-4 flex justify-center">
                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl shadow-black/55 flex items-center justify-center bg-gradient-to-tr from-slate-900 to-slate-950">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      style={{ objectPosition: member.objectPosition }}
                      sizes="(max-width: 640px) 256px, 288px"
                    />
                    {/* Inner ring overlay */}
                    <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none" />
                  </div>
                </div>

                {/* Bio details */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {member.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold min-h-[32px]">
                        <GraduationCap className="w-3.5 h-3.5" />
                        {member.designation}
                      </span>
                      {isValidSecureUrl(member.linkedin) && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center p-2 rounded-lg bg-[#0A66C2] text-white hover:bg-[#004182] shadow-sm shadow-[#0A66C2]/30 hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer min-h-9 min-w-[36px]"
                          aria-label={`${member.name} LinkedIn Profile`}
                        >
                          <Linkedin className="w-4 h-4 fill-white" />
                        </a>
                      )}
                    </div>
                    <div className="text-accent-sky font-semibold text-base sm:text-lg flex items-center gap-2">
                      <span className="text-sm sm:text-base lg:text-[1.05rem] lg:tracking-tight break-words sm:whitespace-nowrap">
                        {member.role}
                      </span>
                    </div>
                    {member.experience && (
                      <div className="text-slate-400 font-medium text-sm mt-1">
                        <span>{member.experience}</span>
                      </div>
                    )}
                  </div>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((exp) => (
                      <span
                        key={exp}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/40 border border-white/5 text-slate-300 shadow-sm hover:border-accent-sky/30 transition-colors"
                      >
                        {exp}
                      </span>
                    ))}
                  </div>

                  <p className="text-slate-400 font-sans text-base leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>

              {/* Areas of Expertise Sub-Section Title */}
              <div className="text-center sm:text-left pt-4">
                <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase">
                  Areas of Expertise
                </h3>
                <div className="h-0.5 w-12 bg-accent-sky mt-2 rounded-full mx-auto sm:mx-0" />
              </div>

              {/* Expertise Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {member.expertiseCards.map((card) => (
                  <div
                    key={card.title}
                    className="liquid-glass-card p-6 rounded-xl hover:border-accent-sky/30 transition-all duration-350 transform hover:-translate-y-1"
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-800/60 flex items-center justify-center mb-4 border border-white/5">
                      {card.icon}
                    </div>
                    <h4 className="font-display text-lg font-bold text-white mb-2">
                      {card.title}
                    </h4>
                    <p className="text-slate-400 font-sans text-sm leading-relaxed whitespace-pre-line">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile/Tablet Arrow Navigation */}
          <div className="flex justify-center items-center gap-6 mt-8 xl:hidden">
            <button
              onClick={handlePrev}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Previous Profile"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs text-slate-500 font-medium font-mono">
              {activeIndex + 1} / {teamMembers.length}
            </span>
            <button
              onClick={handleNext}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900/60 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Next Profile"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
