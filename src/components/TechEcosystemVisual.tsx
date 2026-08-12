"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  GitBranch,
  ShieldCheck,
  Brain,
  HardDrive,
  Network,
  Database,
  Cpu,
} from "lucide-react";
import Image from "next/image";

const coreNodes = [
  {
    id: "aws",
    name: "AWS Cloud",
    icon: Cloud,
    x: 130,
    y: -90,
    delay: 0,
    tooltip: "Cloud Infrastructure & Systems",
  },
  {
    id: "cyber",
    name: "Cyber SOC",
    icon: ShieldCheck,
    x: 135,
    y: 90,
    delay: 0.6,
    tooltip: "Security Operations & SOC",
  },
  {
    id: "devops",
    name: "DevOps",
    icon: GitBranch,
    x: -135,
    y: 90,
    delay: 1.2,
    tooltip: "Automation & GitOps CI/CD",
  },
  {
    id: "ai",
    name: "AI/ML",
    icon: Brain,
    x: -130,
    y: -90,
    delay: 1.8,
    tooltip: "Machine Learning & Deep Learning",
  },
];

const outerNodes = [
  {
    id: "forensics",
    name: "Forensics",
    icon: HardDrive,
    x: 185,
    y: 0,
    delay: 0.3,
    tooltip: "Incident Response & Investigation",
  },
  {
    id: "networking",
    name: "Networks",
    icon: Network,
    x: 0,
    y: 175,
    delay: 0.9,
    tooltip: "CCNA & Network Architectures",
  },
  {
    id: "dbms",
    name: "SQL",
    icon: Database,
    x: -185,
    y: 0,
    delay: 1.5,
    tooltip: "Database Design & Optimization",
  },
  {
    id: "os",
    name: "OS",
    icon: Cpu,
    x: 0,
    y: -175,
    delay: 2.1,
    tooltip: "Linux Internals & Systems Programming",
  },
];

export default function TechEcosystemVisual() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const allNodes = useMemo(
    () => [
      ...coreNodes.map((n) => ({ ...n, isCore: true })),
      ...outerNodes.map((n) => ({ ...n, isCore: false })),
    ],
    []
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[480px] lg:max-w-[540px] aspect-square flex items-center justify-center select-none gpu-accelerated"
    >
      {/* SVG Background — Orbits & Connection Lines */}
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <defs>
          {/* Subtle glow filter for paths & particles */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Radial Glow */}
        <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#060913" stopOpacity="0" />
        </radialGradient>
        <circle cx="250" cy="250" r="220" fill="url(#hubGlow)" />

        {/* Orbit 1: Inner (Enhanced visibility: 0.55 opacity, stronger blue glow) */}
        <circle
          cx="250"
          cy="250"
          r="135"
          stroke="#3B82F6"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          opacity="0.55"
          filter="url(#glow)"
        />

        {/* Orbit 2: Outer (Enhanced visibility: 0.45 opacity) */}
        <circle
          cx="250"
          cy="250"
          r="190"
          stroke="#38BDF8"
          strokeWidth="1"
          strokeDasharray="6 8"
          opacity="0.45"
          filter="url(#glow)"
        />

        {/* Subtle Alignment Crosshairs */}
        <line x1="80" y1="250" x2="420" y2="250" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="4 8" opacity="0.22" />
        <line x1="250" y1="80" x2="250" y2="420" stroke="#38BDF8" strokeWidth="0.8" strokeDasharray="4 8" opacity="0.22" />

        {/* Connection Lines & Flowing Data Particles */}
        {allNodes.map((node) => {
          const targetX = 250 + node.x;
          const targetY = 250 + node.y;
          const isHovered = hoveredNode === node.id;
          const isCore = node.isCore;

          const strokeColor = isHovered ? "#38BDF8" : isCore ? "#3B82F6" : "#2563EB";
          const strokeWidth = isHovered ? 1.8 : isCore ? 1.5 : 1.0;
          const strokeDash = isHovered ? "none" : isCore ? "4 8" : "3 10";
          const opacity = isHovered ? 0.9 : isCore ? 0.5 : 0.38;

          return (
            <g key={`path-${node.id}`} className={isCore ? "" : "hidden sm:block"}>
              {/* Radial glow path under lay */}
              {isHovered && (
                <path
                  d={`M 250 250 L ${targetX} ${targetY}`}
                  stroke="#38BDF8"
                  strokeWidth={3}
                  opacity="0.25"
                  filter="url(#glow)"
                />
              )}

              {/* Core path */}
              <path
                d={`M 250 250 L ${targetX} ${targetY}`}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDash}
                opacity={opacity}
                className="transition-all duration-300 ease-out"
              />

              {/* Flowing data particles (only active when in view) */}
              {isInView && (
                <>
                  <circle r={isHovered ? 3 : 2} fill={isHovered ? "#60A5FA" : "#38BDF8"} filter="url(#glow)">
                    <animateMotion
                      dur={isHovered ? "3.2s" : isCore ? "7.5s" : "9.5s"}
                      repeatCount="indefinite"
                      path={`M 250 250 L ${targetX} ${targetY}`}
                    />
                  </circle>

                  {/* Second staggered packet */}
                  <circle r={isHovered ? 2.5 : 1.5} fill={isHovered ? "#93C5FD" : "#38BDF8"} opacity="0.7">
                    <animateMotion
                      dur={isHovered ? "3.2s" : isCore ? "7.5s" : "9.5s"}
                      begin={isHovered ? "1.6s" : isCore ? "3.75s" : "4.75s"}
                      repeatCount="indefinite"
                      path={`M 250 250 L ${targetX} ${targetY}`}
                    />
                  </circle>
                </>
              )}
            </g>
          );
        })}
      </svg>

      {/* Central Core Hub — Clean Brand Nucleus */}
      <div className="relative z-20 flex flex-col items-center justify-center pointer-events-auto">
        {/* Breathing Inner Halo */}
        <motion.div
          animate={isInView ? { scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] } : { scale: 1, opacity: 0.45 }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-24 h-24 rounded-full bg-primary-blue/20 blur-xl pointer-events-none"
        />

        {/* Breathing Outer Low-Opacity Halo */}
        <motion.div
          animate={isInView ? { scale: [0.96, 1.12, 0.96], opacity: [0.12, 0.32, 0.12] } : { scale: 1, opacity: 0.12 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute w-36 h-36 rounded-full bg-sky-500/8 blur-2xl pointer-events-none"
        />

        <div className="w-[76px] h-[76px] sm:w-[84px] sm:h-[84px] rounded-2xl bg-[#0B132B]/95 backdrop-blur-2xl border border-white/18 shadow-[0_0_28px_rgba(37,99,235,0.35),inset_0_1px_0_0_rgba(255,255,255,0.25)] flex flex-col items-center justify-center gap-1 z-10">
          <Image
            src="/techdenlab-logo.jpeg"
            alt="TechDenLab Logo"
            width={32}
            height={32}
            className="h-8 w-8 object-contain rounded-md shadow-sm"
          />
          <span className="text-[10px] font-bold tracking-tight text-white font-display leading-none">
            TechDenLab
          </span>
        </div>
      </div>

      {/* Inner Primary Domain Nodes — Hover-Enhanced */}
      {coreNodes.map((node) => {
        const Icon = node.icon;
        const isHovered = hoveredNode === node.id;

        return (
          <motion.div
            key={node.id}
            initial={{ x: node.x, y: node.y, opacity: 0 }}
            animate={
              isInView
                ? {
                    x: [node.x, node.x + 3, node.x],
                    y: [node.y, node.y - 5, node.y],
                    opacity: 1,
                  }
                : { x: node.x, y: node.y, opacity: 1 }
            }
            transition={{
              y: { duration: 4.5 + node.delay, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 5 + node.delay, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.5 },
            }}
            style={{ willChange: "transform" }}
            className="absolute z-30 pointer-events-auto"
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div className="relative">
              {/* Tooltip React State Controlled */}
              <div
                className={`absolute bottom-full mb-3.5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-[#0B132B]/95 border border-white/12 text-[10px] text-slate-200 font-sans tracking-wide transition-all duration-200 pointer-events-none whitespace-nowrap shadow-2xl z-50 ${
                  isHovered ? "opacity-100 scale-100 visible translate-y-0" : "opacity-0 scale-95 invisible translate-y-1"
                }`}
              >
                {node.tooltip}
              </div>

              {/* Node Card */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B132B]/90 backdrop-blur-xl border border-white/12 shadow-[0_6px_18px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.15)] transition-all duration-300 hover:border-white/30 hover:shadow-[0_8px_24px_rgba(56,189,248,0.25),inset_0_1px_0_0_rgba(255,255,255,0.25)] hover:scale-[1.03] cursor-pointer">
                <div className="w-5 h-5 rounded-full bg-primary-blue/25 flex items-center justify-center shrink-0 transition-colors duration-300">
                  <Icon className="w-3 h-3 text-accent-sky" />
                </div>
                <span className="text-[11px] font-semibold text-slate-200 tracking-wide whitespace-nowrap transition-colors duration-300 hover:text-white">
                  {node.name}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}

      {/* Outer Supporting Domain Nodes — Hover-Enhanced */}
      {outerNodes.map((node) => {
        const Icon = node.icon;
        const isHovered = hoveredNode === node.id;

        return (
          <motion.div
            key={node.id}
            initial={{ x: node.x, y: node.y, opacity: 0 }}
            animate={
              isInView
                ? {
                    x: [node.x, node.x - 2, node.x],
                    y: [node.y, node.y + 4, node.y],
                    opacity: 1,
                  }
                : { x: node.x, y: node.y, opacity: 1 }
            }
            transition={{
              y: { duration: 5.5 + node.delay, repeat: Infinity, ease: "easeInOut" },
              x: { duration: 6 + node.delay, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.5 },
            }}
            style={{ willChange: "transform" }}
            className="absolute z-20 hidden sm:block pointer-events-auto"
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div className="relative">
              {/* Tooltip React State Controlled */}
              <div
                className={`absolute bottom-full mb-3.5 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-lg bg-[#0B132B]/95 border border-white/12 text-[10px] text-slate-200 font-sans tracking-wide transition-all duration-200 pointer-events-none whitespace-nowrap shadow-2xl z-50 ${
                  isHovered ? "opacity-100 scale-100 visible translate-y-0" : "opacity-0 scale-95 invisible translate-y-1"
                }`}
              >
                {node.tooltip}
              </div>

              {/* Node Card */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B132B]/80 backdrop-blur-lg border border-white/8 shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-all duration-300 hover:border-white/22 hover:shadow-[0_6px_18px_rgba(56,189,248,0.18)] hover:scale-[1.03] cursor-pointer">
                <Icon className="w-3 h-3 text-slate-400 shrink-0 transition-colors duration-300" />
                <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap transition-colors duration-300 hover:text-slate-200">
                  {node.name}
                </span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

