"use client";

import { motion } from "framer-motion";

interface DomainHeroVisualProps {
  slug: string;
}

export default function DomainHeroVisual({ slug }: DomainHeroVisualProps) {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-[280px] sm:max-w-[340px] lg:max-w-none lg:w-5/12 h-full opacity-80 sm:opacity-90 lg:opacity-100 pointer-events-none z-0 flex items-center justify-center pr-2 lg:pr-6 shrink-0">
      {renderBlueprint(slug)}
    </div>
  );
}

function renderBlueprint(slug: string) {
  switch (slug) {
    // 1. AWS Cloud: Enterprise Cloud Architecture Blueprint (VPC, ALB, EC2 Auto Scaling, S3, Aurora)
    case "aws-cloud":
    case "aws":
    case "cloud":
      return (
        <svg viewBox="0 0 600 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_25px_rgba(37,99,235,0.25)]">
          <defs>
            {/* Glow Filters for Enterprise High Visibility */}
            <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glow-orange" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="vpc-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B132B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#060913" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="card-glass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="alb-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>

          {/* Background Ambient Radial Glow */}
          <circle cx="300" cy="230" r="200" fill="#2563EB" opacity="0.08" filter="blur(50px)" />

          {/* AWS Cloud Environment VPC Boundary Container */}
          <rect x="40" y="30" width="530" height="400" rx="20" fill="url(#vpc-glass)" stroke="#38BDF8" strokeWidth="2" strokeDasharray="8 6" filter="url(#glow-blue)" />
          
          {/* Animated Pulsing VPC Boundary Accent */}
          <rect x="40" y="30" width="530" height="400" rx="20" fill="none" stroke="#60A5FA" strokeWidth="1" opacity="0.6">
            <animate attributeName="stroke-opacity" values="0.3;0.8;0.3" dur="4s" repeatCount="indefinite" />
          </rect>

          {/* Header Bar: AWS Cloud Region & VPC Identification */}
          <g>
            <rect x="60" y="46" width="220" height="24" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" opacity="0.9" />
            <circle cx="74" cy="58" r="4" fill="#FF9900" />
            <text x="86" y="62" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.05em">
              AWS CLOUD <tspan fill="#38BDF8">• VPC (10.0.0.0/16)</tspan>
            </text>
          </g>

          {/* High Availability Callout Badge */}
          <g>
            <rect x="405" y="46" width="145" height="24" rx="6" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeWidth="1" opacity="0.9" />
            <circle cx="417" cy="58" r="3.5" fill="#10B981" />
            <text x="427" y="62" fill="#34D399" fontSize="9" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.04em">
              HIGH AVAILABILITY
            </text>
          </g>

          {/* Subnet Regions */}
          {/* Public Subnet Container */}
          <rect x="145" y="90" width="150" height="320" rx="14" fill="#1E293B" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          <text x="157" y="110" fill="#38BDF8" fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.9">Public Subnet (ALB)</text>

          {/* Private Subnet Container */}
          <rect x="310" y="90" width="245" height="320" rx="14" fill="#0F172A" fillOpacity="0.6" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          <text x="322" y="110" fill="#60A5FA" fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.9">Private Subnet (App &amp; Data)</text>

          {/* Internet User Request Node */}
          <g>
            <circle cx="85" cy="245" r="22" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" filter="url(#glow-blue)" />
            {/* World / Web Icon */}
            <circle cx="85" cy="245" r="12" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
            <ellipse cx="85" cy="245" rx="5" ry="12" fill="none" stroke="#60A5FA" strokeWidth="1" />
            <line x1="73" y1="245" x2="97" y2="245" stroke="#60A5FA" strokeWidth="1" />
            <text x="62" y="283" fill="#94A3B8" fontSize="10" fontFamily="sans-serif" fontWeight="semibold">Users / Web</text>
          </g>

          {/* Application Load Balancer (ALB) Component */}
          <g>
            <rect x="165" y="205" width="110" height="80" rx="12" fill="url(#card-glass)" stroke="#38BDF8" strokeWidth="2" filter="url(#glow-blue)" />
            {/* ALB Icon Badge */}
            <circle cx="220" cy="235" r="16" fill="url(#alb-grad)" />
            <path d="M 211 235 H 229 M 223 229 L 229 235 L 223 241 M 217 229 L 223 235 L 217 241" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="220" y="265" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">AWS ALB</text>
            <text x="220" y="277" fill="#38BDF8" fontSize="9" fontFamily="sans-serif" fontWeight="semibold" textAnchor="middle">Load Balancing</text>
          </g>

          {/* EC2 Layer: Web Server Card */}
          <g>
            <rect x="325" y="130" width="120" height="74" rx="12" fill="url(#card-glass)" stroke="#38BDF8" strokeWidth="1.8" filter="url(#glow-blue)" />
            <rect x="337" y="142" width="20" height="14" rx="3" fill="#FF9900" />
            <text x="341" y="153" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace">EC2</text>
            <circle cx="431" cy="144" r="3.5" fill="#10B981" />
            <text x="337" y="174" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold">EC2 Web Server</text>
            <text x="337" y="190" fill="#38BDF8" fontSize="9" fontFamily="monospace">Auto Scaling</text>
          </g>

          {/* EC2 Layer: App Server Card */}
          <g>
            <rect x="325" y="260" width="120" height="74" rx="12" fill="url(#card-glass)" stroke="#38BDF8" strokeWidth="1.8" filter="url(#glow-blue)" />
            <rect x="337" y="272" width="20" height="14" rx="3" fill="#FF9900" />
            <text x="341" y="283" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace">EC2</text>
            <circle cx="431" cy="274" r="3.5" fill="#10B981" />
            <text x="337" y="304" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold">EC2 App Server</text>
            <text x="337" y="320" fill="#94A3B8" fontSize="9" fontFamily="monospace">t3.xlarge Fleet</text>
          </g>

          {/* Amazon S3 Storage Component */}
          <g>
            <rect x="465" y="130" width="75" height="74" rx="12" fill="url(#card-glass)" stroke="#FF9900" strokeWidth="1.8" filter="url(#glow-orange)" />
            {/* 3D Cylinder Bucket Stack */}
            <ellipse cx="502" cy="148" rx="16" ry="6" fill="#FF9900" fillOpacity="0.8" />
            <path d="M 486 148 V 162 C 486 168, 518 168, 518 162 V 148" fill="#1E293B" stroke="#FF9900" strokeWidth="1.5" />
            <text x="502" y="180" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Amazon S3</text>
            <text x="502" y="192" fill="#FF9900" fontSize="9" fontFamily="sans-serif" fontWeight="semibold" textAnchor="middle">Object Store</text>
          </g>

          {/* Amazon Aurora Database Component */}
          <g>
            <rect x="465" y="260" width="75" height="74" rx="12" fill="url(#card-glass)" stroke="#38BDF8" strokeWidth="1.8" filter="url(#glow-blue)" />
            {/* Multi-AZ Database Cylinders */}
            <ellipse cx="502" cy="276" rx="16" ry="6" fill="#2563EB" />
            <path d="M 486 276 V 292 C 486 298, 518 298, 518 292 V 276" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <ellipse cx="502" cy="284" rx="16" ry="5" fill="none" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 2" />
            <text x="502" y="310" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Aurora DB</text>
            <text x="502" y="322" fill="#38BDF8" fontSize="9" fontFamily="sans-serif" fontWeight="semibold" textAnchor="middle">Managed DB</text>
          </g>

          {/* Connecting High-Visibility Paths */}
          {/* Ingress Line: Users -> ALB */}
          <path d="M 107 245 H 165" stroke="#38BDF8" strokeWidth="3" filter="url(#glow-blue)" />
          
          {/* Branch Lines: ALB -> EC2 Web & App */}
          <path d="M 275 245 C 300 245, 295 167, 325 167" stroke="#38BDF8" strokeWidth="2.5" filter="url(#glow-blue)" />
          <path d="M 275 245 C 300 245, 295 297, 325 297" stroke="#38BDF8" strokeWidth="2.5" filter="url(#glow-blue)" />

          {/* Data Lines: EC2 -> S3 & Aurora */}
          <path d="M 445 167 H 465" stroke="#FF9900" strokeWidth="2.5" strokeDasharray="4 3" filter="url(#glow-orange)" />
          <path d="M 445 297 H 465" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 3" filter="url(#glow-blue)" />

          {/* Animated Data Packets Flowing Along Paths */}
          <circle r="4" fill="#60A5FA" filter="url(#glow-blue)">
            <animateMotion path="M 107 245 H 165" dur="1.6s" repeatCount="indefinite" />
          </circle>

          <circle r="3.5" fill="#38BDF8" filter="url(#glow-blue)">
            <animateMotion path="M 275 245 C 300 245, 295 167, 325 167" dur="2.2s" repeatCount="indefinite" />
          </circle>

          <circle r="3.5" fill="#38BDF8" filter="url(#glow-blue)">
            <animateMotion path="M 275 245 C 300 245, 295 297, 325 297" dur="2.2s" repeatCount="indefinite" begin="0.8s" />
          </circle>

          <circle r="3" fill="#FF9900" filter="url(#glow-orange)">
            <animateMotion path="M 445 167 H 465" dur="1.4s" repeatCount="indefinite" />
          </circle>

          <circle r="3" fill="#60A5FA" filter="url(#glow-blue)">
            <animateMotion path="M 445 297 H 465" dur="1.4s" repeatCount="indefinite" begin="0.5s" />
          </circle>

        </svg>
      );

  // STRICT MODE: No decorative particles, floating dots, random squares, ambient HUD elements, visual noise, or autogenerated embellishments. Only render explicitly defined components.

// STRICT MODE: No decorative particles, floating dots, random squares, ambient HUD elements, visual noise, or autogenerated embellishments. Only render explicitly defined components.

// STRICT MODE: No decorative particles, floating dots, random squares, ambient HUD elements, visual noise, or autogenerated embellishments. Only render explicitly defined components.

    // 2. DevOps: Futuristic Enterprise Command Center Visual (Semi-3D Embedded Stages, Tool Orbit Ring & Multi-Ring Core)
    case "devops":
      return (
        <svg viewBox="0 0 600 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_40px_rgba(6,182,212,0.35)]">
          <defs>
            {/* Command Center Glow & Depth Filters */}
            <filter id="devops-glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="devops-glow-core" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="7" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="devops-shadow-3d" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#020617" floodOpacity="0.9" />
            </filter>

            {/* High-Tech Semi-3D Gradients */}
            <linearGradient id="devops-3d-bevel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="35%" stopColor="#1E293B" />
              <stop offset="70%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
            <linearGradient id="devops-3d-rail" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00F2FE" />
              <stop offset="40%" stopColor="#38BDF8" />
              <stop offset="75%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="devops-badge-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Ambient Command Center Radial Spotlight */}
          <circle cx="300" cy="240" r="230" fill="#06B6D4" opacity="0.07" filter="blur(75px)" />

          {/* Semi-3D DevOps Ribbon Pathway Structure */}
          <g filter="url(#devops-shadow-3d)">
            {/* 1. Base 3D Cast Shadow Channel */}
            <path
              d="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              stroke="#020617"
              strokeWidth="42"
              strokeLinecap="round"
              transform="translate(0, 10)"
              opacity="0.85"
            />

            {/* 2. Semi-3D Beveled Metallic Channel Body */}
            <path
              d="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              stroke="url(#devops-3d-bevel)"
              strokeWidth="32"
              strokeLinecap="round"
            />

            {/* 3. Inner Dark Glass Track Trench */}
            <path
              d="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              stroke="#0B132B"
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* 4. Top Face Illuminated Neon Rail Surface */}
            <path
              d="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              stroke="url(#devops-3d-rail)"
              strokeWidth="5"
              filter="url(#devops-glow-cyan)"
            />

            {/* 5. Laser Motion Guide Dash Line */}
            <path
              d="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="16 20"
              opacity="0.9"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-144" dur="6s" repeatCount="indefinite" />
            </path>
          </g>

          {/* 8 Stage Capsules (Embedded DIRECTLY inside/on top of the Semi-3D Ribbon Track) */}
          <g>
            {/* Stage 1: PLAN (Left Apex, x=105, y=240) */}
            <g transform="translate(105, 240)">
              <rect x="-30" y="-14" width="60" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#00F2FE" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">PLAN</text>
            </g>

            {/* Stage 2: CODE (Upper-Left Arc, x=140, y=175) */}
            <g transform="translate(140, 175)">
              <rect x="-30" y="-14" width="60" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">CODE</text>
            </g>

            {/* Stage 3: BUILD (Top-Left Entry, x=225, y=165) */}
            <g transform="translate(225, 165)">
              <rect x="-32" y="-14" width="64" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#00F2FE" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">BUILD</text>
            </g>

            {/* Stage 4: RELEASE (Center Top Crossover, x=300, y=180) */}
            <g transform="translate(300, 180)">
              <rect x="-36" y="-14" width="72" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#00F2FE" strokeWidth="1.8" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10.5" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.1em" textAnchor="middle">RELEASE</text>
            </g>

            {/* Stage 5: DEPLOY (Top-Right Exit, x=375, y=165) */}
            <g transform="translate(375, 165)">
              <rect x="-34" y="-14" width="68" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">DEPLOY</text>
            </g>

            {/* Stage 6: OPERATE (Right Apex, x=495, y=240) */}
            <g transform="translate(495, 240)">
              <rect x="-36" y="-14" width="72" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#00F2FE" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">OPERATE</text>
            </g>

            {/* Stage 7: MONITOR (Lower-Right Arc, x=375, y=315) */}
            <g transform="translate(375, 315)">
              <rect x="-36" y="-14" width="72" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">MONITOR</text>
            </g>

            {/* Stage 8: TEST (Lower-Left Exit, x=225, y=315) */}
            <g transform="translate(225, 315)">
              <rect x="-30" y="-14" width="60" height="28" rx="8" fill="url(#devops-badge-bg)" stroke="#00F2FE" strokeWidth="1.5" filter="url(#devops-glow-cyan)" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle">TEST</text>
            </g>
          </g>

          {/* Integrated Tool Orbit Ring Surrounding Lifecycle */}
          <g>
            {/* Tool Node 1: JIRA (Near PLAN, x=35, y=240) */}
            <g transform="translate(35, 240)">
              <rect x="-24" y="-14" width="48" height="28" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Jira</text>
            </g>

            {/* Tool Node 2: GITHUB (Near CODE, x=100, y=75) */}
            <g transform="translate(100, 75)">
              <rect x="-28" y="-14" width="56" height="28" rx="6" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">GitHub</text>
            </g>

            {/* Tool Node 3: MAVEN (Near BUILD, x=210, y=55) */}
            <g transform="translate(210, 55)">
              <rect x="-28" y="-14" width="56" height="28" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Maven</text>
            </g>

            {/* Tool Node 4: SELENIUM (Near TEST, x=150, y=395) */}
            <g transform="translate(150, 395)">
              <rect x="-32" y="-14" width="64" height="28" rx="6" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Selenium</text>
            </g>

            {/* Tool Node 5: JENKINS (Near RELEASE, x=300, y=45) */}
            <g transform="translate(300, 45)">
              <rect x="-30" y="-14" width="60" height="28" rx="6" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Jenkins</text>
            </g>

            {/* Tool Node 6: DOCKER (Near DEPLOY, x=390, y=55) */}
            <g transform="translate(390, 55)">
              <rect x="-28" y="-14" width="56" height="28" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Docker</text>
            </g>

            {/* Tool Node 7: KUBERNETES (Near OPERATE, x=500, y=75) */}
            <g transform="translate(500, 75)">
              <rect x="-34" y="-14" width="68" height="28" rx="6" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Kubernetes</text>
            </g>

            {/* Tool Node 8: PROMETHEUS (Near MONITOR, x=450, y=395) */}
            <g transform="translate(450, 395)">
              <rect x="-36" y="-14" width="72" height="28" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#devops-glow-cyan)" opacity="0.9" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">Prometheus</text>
            </g>
          </g>

          {/* 2 Animated Flow Particles Traveling Infinity Path Continuously */}
          <circle cx="0" cy="0" r="5" fill="#00F2FE" filter="url(#devops-glow-cyan)">
            <animateMotion
              path="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="0" cy="0" r="4.5" fill="#38BDF8" filter="url(#devops-glow-cyan)">
            <animateMotion
              path="M 180 240 C 180 160, 260 160, 300 240 C 340 320, 420 320, 420 240 C 420 160, 340 160, 300 240 C 260 320, 180 320, 180 240 Z"
              dur="6s"
              begin="3s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Command Center Multi-Ring Orchestration Engine Core Hub (Zero Text) */}
          <g>
            {/* Outer Radiating Pulse Ring */}
            <circle cx="300" cy="240" r="38" fill="none" stroke="#00F2FE" strokeWidth="1.2" opacity="0.6">
              <animate attributeName="r" values="30;52;30" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="4s" repeatCount="indefinite" />
            </circle>

            {/* Primary Glass Base Platform */}
            <circle cx="300" cy="240" r="30" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" filter="url(#devops-glow-core)" />

            {/* Counter-Rotating Outer Ring */}
            <circle cx="300" cy="240" r="23" fill="none" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="8 6">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="360 300 240"
                to="0 300 240"
                dur="16s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Concentric Rotating Inner Gear Core */}
            <g transform="translate(300, 240)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0"
                  to="360"
                  dur="10s"
                  repeatCount="indefinite"
                />
                {/* 8 Precision Gear Teeth */}
                <path
                  d="M -2.5 -14 H 2.5 V -11 H -2.5 Z M -2.5 11 H 2.5 V 14 H -2.5 Z M -14 -2.5 V 2.5 H -11 V -2.5 Z M 11 -2.5 V 2.5 H 14 V -2.5 Z M -10 -10 L -7 -7 L -9 -5 L -12 -8 Z M 7 7 L 10 10 L 8 12 L 5 9 Z M 7 -7 L 10 -10 L 12 -8 L 9 -5 Z M -10 10 L -7 7 L -5 9 L -8 12 Z"
                  fill="#00F2FE"
                  filter="url(#devops-glow-cyan)"
                />
                <circle r="11" fill="none" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle r="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
              </g>
            </g>

            {/* Central Core Glowing Core Node */}
            <circle cx="300" cy="240" r="3.5" fill="#FFFFFF" filter="url(#devops-glow-cyan)" />
          </g>
        </svg>
      );

    // 3. Cyber Security: Enterprise 24/7 SOC Operations Architecture (Multi-Layer Shield, SIEM, EDR, Firewall, VAPT)
    case "cyber-security":
    case "cybersec":
    case "security":
      return (
        <svg viewBox="0 0 600 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_25px_rgba(0,242,254,0.25)]">
          <defs>
            {/* High-Contrast Cyber Glow Filters */}
            <filter id="soc-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="soc-glow-blue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Glassmorphic Cyber Gradients */}
            <linearGradient id="shield-outer-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0B132B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#060913" stopOpacity="0.98" />
            </linearGradient>
            <linearGradient id="shield-mid-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="soc-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>

            {/* Hexagonal Mesh Background Pattern */}
            <pattern id="soc-hex-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 12 0 L 24 6 L 24 18 L 12 24 L 0 18 L 0 6 Z" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.08" />
            </pattern>
          </defs>

          {/* Dotted Infrastructure & Hex Pattern Background */}
          <rect width="600" height="460" fill="url(#soc-hex-grid)" rx="20" opacity="0.8" />

          {/* Ambient Radial Spotlight */}
          <circle cx="300" cy="240" r="210" fill="#00F2FE" opacity="0.06" filter="blur(65px)" />

          {/* Concentric SOC Radar Sweep Rings */}
          <circle cx="300" cy="240" r="195" stroke="#2563EB" strokeWidth="1" strokeDasharray="6 8" opacity="0.3" />
          <circle cx="300" cy="240" r="135" stroke="#00F2FE" strokeWidth="1" strokeDasharray="4 6" opacity="0.35" />
          <circle cx="300" cy="240" r="75" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 4" opacity="0.4" />
          
          {/* Radar Sweep Rotating Line */}
          <g>
            <line x1="300" y1="240" x2="495" y2="240" stroke="#00F2FE" strokeWidth="1.5" opacity="0.5">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 300 240"
                to="360 300 240"
                dur="12s"
                repeatCount="indefinite"
              />
            </line>
          </g>

          {/* Crosshair Telemetry Grid Axes */}
          <line x1="300" y1="45" x2="300" y2="435" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />
          <line x1="105" y1="240" x2="495" y2="240" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" opacity="0.25" />

          {/* High-Visibility Connecting Telemetry Paths (Cards to Central Lock Core) */}
          {/* Top-Left: SIEM / Splunk -> Central Lock */}
          <path d="M 165 120 C 230 120, 250 240, 285 240" stroke="#00F2FE" strokeWidth="3" strokeDasharray="8 4" filter="url(#soc-glow-cyan)" />
          
          {/* Top-Right: EDR / Telemetry -> Central Lock */}
          <path d="M 435 120 C 370 120, 350 240, 315 240" stroke="#00F2FE" strokeWidth="3" strokeDasharray="8 4" filter="url(#soc-glow-cyan)" />
          
          {/* Bottom-Left: Firewall / IDS -> Central Lock */}
          <path d="M 165 360 C 230 360, 250 240, 285 240" stroke="#38BDF8" strokeWidth="3" strokeDasharray="8 4" filter="url(#soc-glow-blue)" />
          
          {/* Bottom-Right: VAPT Scanning -> Central Lock */}
          <path d="M 435 360 C 370 360, 350 240, 315 240" stroke="#38BDF8" strokeWidth="3" strokeDasharray="8 4" filter="url(#soc-glow-blue)" />

          {/* Animated Security Telemetry Stream Packets Flowing Directly into Central Lock */}
          <circle r="4" fill="#00F2FE" filter="url(#soc-glow-cyan)">
            <animateMotion path="M 165 120 C 230 120, 250 240, 285 240" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle r="3" fill="#60A5FA" filter="url(#soc-glow-cyan)">
            <animateMotion path="M 165 120 C 230 120, 250 240, 285 240" dur="1.8s" begin="0.9s" repeatCount="indefinite" />
          </circle>

          <circle r="4" fill="#00F2FE" filter="url(#soc-glow-cyan)">
            <animateMotion path="M 435 120 C 370 120, 350 240, 315 240" dur="1.8s" repeatCount="indefinite" begin="0.4s" />
          </circle>
          <circle r="3" fill="#60A5FA" filter="url(#soc-glow-cyan)">
            <animateMotion path="M 435 120 C 370 120, 350 240, 315 240" dur="1.8s" begin="1.3s" repeatCount="indefinite" />
          </circle>

          <circle r="4" fill="#38BDF8" filter="url(#soc-glow-blue)">
            <animateMotion path="M 165 360 C 230 360, 250 240, 285 240" dur="1.8s" repeatCount="indefinite" begin="0.8s" />
          </circle>

          <circle r="4" fill="#38BDF8" filter="url(#soc-glow-blue)">
            <animateMotion path="M 435 360 C 370 360, 350 240, 315 240" dur="1.8s" repeatCount="indefinite" begin="0.2s" />
          </circle>

          {/* Multi-Layered Central SOC Cyber Command Vault & Core Entity */}
          <g>
            {/* Outer Cyber Vault Chamfered Octagon */}
            <polygon
              points="250,110 350,110 395,155 395,325 350,370 250,370 205,325 205,155"
              fill="url(#shield-outer-grad)"
              stroke="#00F2FE"
              strokeWidth="2.5"
              filter="url(#soc-glow-cyan)"
            />

            {/* Pulsing Outer Vault Accent */}
            <polygon
              points="250,110 350,110 395,155 395,325 350,370 250,370 205,325 205,155"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1"
              opacity="0.8"
            >
              <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
            </polygon>

            {/* Middle Operations Layer Octagon */}
            <polygon
              points="260,125 340,125 378,165 378,315 340,355 260,355 222,315 222,165"
              fill="url(#shield-mid-grad)"
              stroke="#38BDF8"
              strokeWidth="1.8"
            />

            {/* Tech Corner Bracket Nodes */}
            <circle cx="250" cy="110" r="3.5" fill="#00F2FE" />
            <circle cx="350" cy="110" r="3.5" fill="#00F2FE" />
            <circle cx="395" cy="155" r="3.5" fill="#00F2FE" />
            <circle cx="395" cy="325" r="3.5" fill="#00F2FE" />
            <circle cx="350" cy="370" r="3.5" fill="#00F2FE" />
            <circle cx="250" cy="370" r="3.5" fill="#00F2FE" />
            <circle cx="205" cy="325" r="3.5" fill="#00F2FE" />
            <circle cx="205" cy="155" r="3.5" fill="#00F2FE" />

            {/* Inner Circular Vault Portal Frame */}
            <circle cx="300" cy="240" r="58" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            
            {/* Rotating Tech Ring Surrounding Lock */}
            <circle cx="300" cy="240" r="52" fill="none" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="8 6">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 300 240"
                to="360 300 240"
                dur="16s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Core Cybersecurity Symbol: Digital Keylock (Centered at 300, 240) */}
            <g>
              {/* Lock Shackle */}
              <path d="M 291 230 V 217 C 291 211, 309 211, 309 217 V 230" stroke="#00F2FE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Lock Body */}
              <rect x="283" y="230" width="34" height="26" rx="6" fill="#1E293B" stroke="#00F2FE" strokeWidth="2" filter="url(#soc-glow-cyan)" />
              {/* Keyhole Node */}
              <circle cx="300" cy="241" r="3.5" fill="#00F2FE" />
              <line x1="300" y1="243" x2="300" y2="250" stroke="#00F2FE" strokeWidth="2" />
            </g>

            {/* Core Breathing Glow Pulse */}
            <circle cx="300" cy="240" r="45" fill="#00F2FE" opacity="0.08" filter="blur(16px)">
              <animate attributeName="r" values="38;52;38" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.05;0.2;0.05" dur="3.5s" repeatCount="indefinite" />
            </circle>

            {/* Defense Status Callout Badge */}
            <rect x="230" y="388" width="140" height="22" rx="6" fill="#0F172A" stroke="#10B981" strokeWidth="1" opacity="0.9" />
            <circle cx="242" cy="399" r="3.5" fill="#10B981" />
            <text x="252" y="403" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.06em">
              24/7 SOC PROTECTED
            </text>
          </g>

          {/* Module 1: SIEM / Splunk (Top Left - Spread Wide) */}
          <g>
            <rect x="40" y="85" width="125" height="70" rx="12" fill="url(#soc-card-bg)" stroke="#00F2FE" strokeWidth="1.8" filter="url(#soc-glow-cyan)" />
            {/* SIEM Analytics Bar Chart Icon */}
            <rect x="52" y="100" width="4" height="12" rx="1" fill="#00F2FE" />
            <rect x="58" y="96" width="4" height="16" rx="1" fill="#38BDF8" />
            <rect x="64" y="104" width="4" height="8" rx="1" fill="#60A5FA" />
            <text x="76" y="107" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold">SIEM / Splunk</text>
            <text x="76" y="120" fill="#00F2FE" fontSize="8" fontFamily="monospace">Log Correlation</text>
            {/* Animated Log Stream Lines */}
            <line x1="52" y1="133" x2="110" y2="133" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 4">
              <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="2s" repeatCount="indefinite" />
            </line>
            <circle cx="153" cy="95" r="3" fill="#10B981" />
          </g>

          {/* Module 2: EDR / Telemetry (Top Right - Spread Wide) */}
          <g>
            <rect x="435" y="85" width="125" height="70" rx="12" fill="url(#soc-card-bg)" stroke="#00F2FE" strokeWidth="1.8" filter="url(#soc-glow-cyan)" />
            {/* EDR Endpoint Radar Icon */}
            <circle cx="452" cy="105" r="9" fill="none" stroke="#00F2FE" strokeWidth="1.2" />
            <circle cx="452" cy="105" r="4" fill="#00F2FE" />
            <text x="468" y="107" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold">EDR / Telemetry</text>
            <text x="468" y="120" fill="#38BDF8" fontSize="8" fontFamily="monospace">Active Monitoring</text>
            <rect x="468" y="128" width="76" height="14" rx="4" fill="#10B981" fillOpacity="0.15" stroke="#10B981" strokeWidth="0.8" />
            <text x="506" y="138" fill="#34D399" fontSize="8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">1,420 Endpoints</text>
            <circle cx="548" cy="95" r="3" fill="#10B981" />
          </g>

          {/* Module 3: Firewall & IDS (Bottom Left - Spread Wide) */}
          <g>
            <rect x="40" y="325" width="125" height="70" rx="12" fill="url(#soc-card-bg)" stroke="#38BDF8" strokeWidth="1.8" filter="url(#soc-glow-blue)" />
            {/* Firewall Wall Icon */}
            <rect x="52" y="338" width="16" height="14" rx="2" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
            <line x1="52" y1="345" x2="68" y2="345" stroke="#38BDF8" strokeWidth="1" />
            <line x1="60" y1="338" x2="60" y2="345" stroke="#38BDF8" strokeWidth="1" />
            <text x="76" y="347" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold">Firewall / IDS</text>
            <text x="76" y="360" fill="#38BDF8" fontSize="8" fontFamily="monospace">Packet Filtering</text>
            {/* Threat Mitigation Status */}
            <rect x="52" y="368" width="100" height="14" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="0.8" />
            <text x="102" y="378" fill="#FFFFFF" fontSize="8" fontFamily="monospace" textAnchor="middle">Blocked: <tspan fill="#34D399" fontWeight="bold">99.9%</tspan></text>
            <circle cx="153" cy="335" r="3" fill="#10B981" />
          </g>

          {/* Module 4: VAPT & Scanning (Bottom Right - Spread Wide) */}
          <g>
            <rect x="435" y="325" width="125" height="70" rx="12" fill="url(#soc-card-bg)" stroke="#38BDF8" strokeWidth="1.8" filter="url(#soc-glow-blue)" />
            {/* VAPT Target Reticle Icon */}
            <circle cx="452" cy="345" r="8" fill="none" stroke="#00F2FE" strokeWidth="1.2" />
            <line x1="452" y1="334" x2="452" y2="356" stroke="#00F2FE" strokeWidth="1" />
            <line x1="441" y1="345" x2="463" y2="345" stroke="#00F2FE" strokeWidth="1" />
            <text x="468" y="347" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif" fontWeight="bold">VAPT Scanning</text>
            <text x="468" y="360" fill="#38BDF8" fontSize="8" fontFamily="monospace">Risk Assessment</text>
            <rect x="468" y="368" width="78" height="14" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="0.8" />
            <text x="507" y="378" fill="#34D399" fontSize="8" fontFamily="monospace" textAnchor="middle">Zero Exploits</text>
            <circle cx="548" cy="335" r="3" fill="#10B981" />
          </g>
        </svg>
      );

    // 4. Digital Forensics: Evidence Investigation Scene (Magnifier, Hard Drive, Timeline, Hex Grid)
    case "digital-forensics":
    case "forensics":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Hard Drive Platter / Magnetics */}
          <g>
            <ellipse cx="220" cy="220" rx="100" ry="70" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <ellipse cx="220" cy="220" rx="60" ry="42" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <ellipse cx="220" cy="220" rx="20" ry="14" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            {/* Sector track lines */}
            <line x1="220" y1="150" x2="220" y2="290" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            <line x1="120" y1="220" x2="320" y2="220" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            <text x="180" y="310" fill="#94A3B8" fontSize="9" fontFamily="monospace">RAW DISK IMAGE</text>
          </g>

          {/* Forensic Magnifying Lens analyzing Memory/Hex Dump */}
          <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <circle cx="370" cy="190" r="54" fill="#0F172A" fillOpacity="0.9" stroke="#38BDF8" strokeWidth="2.5" />
            <line x1="410" y1="230" x2="460" y2="280" stroke="#38BDF8" strokeWidth="5" strokeLinecap="round" />
            {/* Hex Dump Matrix Inside Lens */}
            <text x="335" y="172" fill="#38BDF8" fontSize="8" fontFamily="monospace">4D 5A 90 00</text>
            <text x="335" y="186" fill="#FFFFFF" fontSize="8" fontFamily="monospace">03 00 00 00</text>
            <text x="335" y="200" fill="#10B981" fontSize="8" fontFamily="monospace">04 00 00 00</text>
            <text x="335" y="214" fill="#38BDF8" fontSize="8" fontFamily="monospace">FF FF 00 00</text>
          </motion.g>

          {/* Chronological Incident Timeline (Bottom) */}
          <g>
            <line x1="100" y1="380" x2="500" y2="380" stroke="#2563EB" strokeWidth="2" />
            {/* Checkpoint 1: Infiltration */}
            <circle cx="160" cy="380" r="6" fill="#0F172A" stroke="#EF4444" strokeWidth="2" />
            <text x="135" y="405" fill="#EF4444" fontSize="8" fontWeight="bold">04:12 Ingress</text>

            {/* Checkpoint 2: Persistence */}
            <circle cx="280" cy="380" r="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <text x="252" y="405" fill="#38BDF8" fontSize="8" fontWeight="bold">04:18 Registry Mod</text>

            {/* Checkpoint 3: Exfiltration */}
            <circle cx="420" cy="380" r="6" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
            <text x="390" y="405" fill="#10B981" fontSize="8" fontWeight="bold">04:30 Volatility Dump</text>
          </g>

          {/* Evidence Integrity Chain of Custody */}
          <rect x="400" y="80" width="100" height="42" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.2" />
          <text x="410" y="98" fill="#FFFFFF" fontSize="9" fontWeight="bold">SHA-256 Verified</text>
          <text x="410" y="112" fill="#10B981" fontSize="8" fontFamily="monospace">e3b0c44298fc...</text>
        </svg>
      );

    // 5. AI / ML: Enterprise AI Robot Head & Deep Neural Network Matrix
    case "artificial-intelligence":
    case "ai-ml":
    case "aiml":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Cybernetic AI Head Contour Profile */}
          <path
            d="M 220 120 C 300 90, 360 110, 380 170 C 400 230, 390 280, 350 330 C 320 370, 270 380, 240 380 L 220 330 L 240 300 L 210 260 L 240 210 Z"
            fill="#0F172A"
            fillOpacity="0.7"
            stroke="#2563EB"
            strokeWidth="2"
          />

          {/* AI Eye / Vision Tensor Lens */}
          <circle cx="320" cy="190" r="16" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="320" cy="190" r="6" fill="#38BDF8" className="animate-pulse" />

          {/* Neural Synapse Mesh on Forehead */}
          <circle cx="280" cy="140" r="5" fill="#38BDF8" />
          <circle cx="320" cy="130" r="5" fill="#38BDF8" />
          <circle cx="350" cy="150" r="5" fill="#38BDF8" />
          <line x1="280" y1="140" x2="320" y2="130" stroke="#38BDF8" strokeWidth="1" />
          <line x1="320" y1="130" x2="350" y2="150" stroke="#38BDF8" strokeWidth="1" />
          <line x1="320" y1="130" x2="320" y2="190" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />

          {/* Deep Learning Feedforward Layers (Right) */}
          <g>
            {/* Input Nodes */}
            {[140, 200, 260, 320].map((y, i) => (
              <circle key={`in-${i}`} cx="440" cy={y} r="8" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5" />
            ))}
            {/* Hidden Nodes */}
            {[160, 230, 300].map((y, i) => (
              <circle key={`hid-${i}`} cx="500" cy={y} r="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            ))}
            {/* Output Node */}
            <circle cx="550" cy="230" r="10" fill="#0F172A" stroke="#10B981" strokeWidth="2" />

            {/* Connecting Weights */}
            {[140, 200, 260, 320].map((y1) =>
              [160, 230, 300].map((y2, idx) => (
                <line key={`w1-${y1}-${y2}-${idx}`} x1="448" y1={y1} x2="492" y2={y2} stroke="#38BDF8" strokeWidth="0.8" opacity="0.3" />
              ))
            )}
            {[160, 230, 300].map((y1, idx) => (
              <line key={`w2-${y1}-${idx}`} x1="508" y1={y1} x2="540" y2="230" stroke="#10B981" strokeWidth="1" opacity="0.4" />
            ))}
          </g>

          {/* CNN Convolution Filter Pattern Box */}
          <rect x="100" y="200" width="70" height="70" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
          <rect x="108" y="208" width="16" height="16" fill="#2563EB" opacity="0.6" />
          <rect x="126" y="208" width="16" height="16" fill="#38BDF8" opacity="0.6" />
          <rect x="144" y="208" width="16" height="16" fill="#2563EB" opacity="0.6" />
          <rect x="108" y="226" width="16" height="16" fill="#38BDF8" opacity="0.6" />
          <rect x="126" y="226" width="16" height="16" fill="#2563EB" opacity="0.8" />
          <rect x="144" y="226" width="16" height="16" fill="#38BDF8" opacity="0.6" />
          <text x="108" y="285" fill="#94A3B8" fontSize="8" fontFamily="monospace">CNN Tensor 3x3</text>
        </svg>
      );

    // 6. Computer Networking: Professional Enterprise Network Topology (Routers, Switches, Firewalls, Packets, OSI)
    case "computer-networking":
    case "cn":
    case "networking":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Core Router (Central Hub with 4-Way Routing Arrows) */}
          <g>
            <circle cx="300" cy="230" r="38" fill="#0F172A" stroke="#2563EB" strokeWidth="2.5" />
            {/* Routing Arrows */}
            <path d="M 285 220 L 315 220 M 305 212 L 315 220 L 305 228" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 315 240 L 285 240 M 295 232 L 285 240 L 295 248" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 292 210 L 292 250 M 284 220 L 292 210 L 300 220" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M 308 250 L 308 210 M 300 240 L 308 250 L 316 240" stroke="#2563EB" strokeWidth="1.5" />
            <text x="264" y="282" fill="#FFFFFF" fontSize="10" fontWeight="bold">Core Router BGP</text>
          </g>

          {/* Distribution Switch 1 (Top Left) */}
          <g>
            <rect x="120" y="100" width="85" height="42" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            {/* Port LED Arrays */}
            {[130, 142, 154, 166, 178, 190].map((x, i) => (
              <rect key={`sw1-${i}`} x={x} y="112" width="6" height="6" rx="1" fill="#10B981" />
            ))}
            <text x="125" y="134" fill="#94A3B8" fontSize="8" fontFamily="monospace">Switch L3 (VLAN 10)</text>
          </g>

          {/* Distribution Switch 2 (Top Right) */}
          <g>
            <rect x="395" y="100" width="85" height="42" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            {[405, 417, 429, 441, 453, 465].map((x, i) => (
              <rect key={`sw2-${i}`} x={x} y="112" width="6" height="6" rx="1" fill="#10B981" />
            ))}
            <text x="400" y="134" fill="#94A3B8" fontSize="8" fontFamily="monospace">Switch L3 (VLAN 20)</text>
          </g>

          {/* Next-Gen Firewall Gateway (Bottom Center) */}
          <g>
            <rect x="250" y="340" width="100" height="48" rx="8" fill="#0F172A" stroke="#EF4444" strokeWidth="1.8" />
            <text x="262" y="360" fill="#EF4444" fontSize="9" fontWeight="bold">NGFW Perimeter</text>
            <text x="262" y="375" fill="#94A3B8" fontSize="8" fontFamily="monospace">Stateful Filter</text>
          </g>

          {/* Trunk & Backbone Cabling Lines */}
          <line x1="180" y1="142" x2="270" y2="210" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="5 5" />
          <line x1="420" y1="142" x2="330" y2="210" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="5 5" />
          <line x1="300" y1="268" x2="300" y2="340" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 4" />

          {/* OSI 7-Layer Stack Abstraction (Side badge) */}
          <g>
            <rect x="495" y="240" width="65" height="110" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1" />
            <text x="502" y="256" fill="#38BDF8" fontSize="8" fontWeight="bold">L7 App</text>
            <text x="502" y="272" fill="#94A3B8" fontSize="8">L4 TCP</text>
            <text x="502" y="288" fill="#38BDF8" fontSize="8" fontWeight="bold">L3 IP</text>
            <text x="502" y="304" fill="#94A3B8" fontSize="8">L2 Eth</text>
            <text x="502" y="320" fill="#94A3B8" fontSize="8">L1 Phys</text>
          </g>
        </svg>
      );

    // 7. DBMS & SQL: Enterprise Database Ecosystem (Primary/Replica Clusters, SQL Tables, B-Tree, ACID)
    case "dbms":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Primary Database Cluster (Left Cylinder Stack) */}
          <g>
            <ellipse cx="180" cy="140" rx="45" ry="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 135 140 V 190 C 135 200, 225 200, 225 190 V 140" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <ellipse cx="180" cy="165" rx="45" ry="14" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="148" y="172" fill="#FFFFFF" fontSize="10" fontWeight="bold">PRIMARY DB</text>
            <text x="154" y="215" fill="#10B981" fontSize="9" fontWeight="bold">● Write Master</text>
          </g>

          {/* Replication Stream Sync Arrows */}
          <motion.path
            d="M 230 165 C 290 165, 290 165, 350 165"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: -24 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          <text x="260" y="155" fill="#38BDF8" fontSize="8" fontFamily="monospace">WAL Sync</text>

          {/* Read Replica Database Cluster (Right Cylinder Stack) */}
          <g>
            <ellipse cx="400" cy="140" rx="45" ry="16" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <path d="M 355 140 V 190 C 355 200, 445 200, 445 190 V 140" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <ellipse cx="400" cy="165" rx="45" ry="14" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="372" y="172" fill="#FFFFFF" fontSize="10" fontWeight="bold">REPLICA</text>
            <text x="375" y="215" fill="#38BDF8" fontSize="9" fontWeight="bold">● Read Scale</text>
          </g>

          {/* Relational SQL Schema Table (Bottom Left) */}
          <g>
            <rect x="110" y="270" width="130" height="90" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="110" y="270" width="130" height="24" rx="8" fill="#2563EB" opacity="0.6" />
            <text x="120" y="286" fill="#FFFFFF" fontSize="10" fontWeight="bold">users_table</text>
            <text x="120" y="310" fill="#FACC15" fontSize="8" fontFamily="monospace">🔑 id (PK) INT</text>
            <text x="120" y="326" fill="#CBD5E1" fontSize="8" fontFamily="monospace">email VARCHAR</text>
            <text x="120" y="342" fill="#CBD5E1" fontSize="8" fontFamily="monospace">created_at TS</text>
          </g>

          {/* Relational SQL Schema Table (Bottom Right) */}
          <g>
            <rect x="340" y="270" width="140" height="90" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="340" y="270" width="140" height="24" rx="8" fill="#2563EB" opacity="0.6" />
            <text x="350" y="286" fill="#FFFFFF" fontSize="10" fontWeight="bold">orders_table</text>
            <text x="350" y="310" fill="#FACC15" fontSize="8" fontFamily="monospace">🔑 order_id (PK)</text>
            <text x="350" y="326" fill="#38BDF8" fontSize="8" fontFamily="monospace">🔗 user_id (FK)</text>
            <text x="350" y="342" fill="#CBD5E1" fontSize="8" fontFamily="monospace">amount DECIMAL</text>
          </g>

          {/* Relational FK Connector Curve */}
          <path d="M 240 310 C 290 310, 290 326, 340 326" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* B-Tree Index / Query Optimization Badge */}
          <rect x="235" y="390" width="120" height="34" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.2" />
          <text x="245" y="411" fill="#38BDF8" fontSize="9" fontWeight="bold">B-Tree Index: O(log N)</text>
        </svg>
      );

    // 8. Operating Systems: Modern OS Kernel & System Architecture (Kernel Rings, Process Scheduler, VFS, Memory)
    case "operating-systems":
    case "os":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Concentric Protection Rings (Ring 0 Kernel to Ring 3 Userland) */}
          <circle cx="300" cy="240" r="170" stroke="#2563EB" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.3" />
          <text x="300" y="85" textAnchor="middle" fill="#94A3B8" fontSize="9">Ring 3: User Space (Applications)</text>

          <circle cx="300" cy="240" r="120" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.4" />
          <text x="300" y="135" textAnchor="middle" fill="#38BDF8" fontSize="9">System Call Interface (POSIX)</text>

          {/* Ring 0 Kernel Core */}
          <circle cx="300" cy="240" r="65" fill="#0F172A" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="300" cy="240" r="10" fill="#38BDF8" className="animate-pulse" />
          <text x="300" y="235" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">KERNEL</text>
          <text x="300" y="252" textAnchor="middle" fill="#38BDF8" fontSize="8" fontFamily="monospace">Ring 0 Core</text>

          {/* Multi-Core CPU Chip (Top Left) */}
          <g>
            <rect x="100" y="120" width="80" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="110" y="130" width="26" height="20" rx="3" fill="#0F172A" stroke="#2563EB" strokeWidth="1" />
            <text x="116" y="144" fill="#38BDF8" fontSize="8" fontWeight="bold">CPU0</text>
            <rect x="144" y="130" width="26" height="20" rx="3" fill="#0F172A" stroke="#2563EB" strokeWidth="1" />
            <text x="150" y="144" fill="#38BDF8" fontSize="8" fontWeight="bold">CPU1</text>
            <text x="110" y="168" fill="#94A3B8" fontSize="8" fontFamily="monospace">x86_64 SMP</text>
          </g>

          {/* Process Scheduler Queue (Bottom Left) */}
          <g>
            <rect x="100" y="320" width="90" height="50" rx="8" fill="#1E293B" stroke="#2563EB" strokeWidth="1.5" />
            <text x="110" y="338" fill="#FFFFFF" fontSize="9" fontWeight="bold">CFS Scheduler</text>
            <rect x="110" y="348" width="16" height="12" rx="2" fill="#10B981" />
            <rect x="130" y="348" width="16" height="12" rx="2" fill="#38BDF8" />
            <rect x="150" y="348" width="16" height="12" rx="2" fill="#94A3B8" />
            <text x="110" y="385" fill="#94A3B8" fontSize="8">Round-Robin Queue</text>
          </g>

          {/* Virtual Memory Paging / RAM MMU (Top Right) */}
          <g>
            <rect x="420" y="120" width="90" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="430" y="138" fill="#FFFFFF" fontSize="9" fontWeight="bold">MMU / Page Table</text>
            <text x="430" y="154" fill="#38BDF8" fontSize="8" fontFamily="monospace">4KB Pages</text>
            <text x="430" y="168" fill="#10B981" fontSize="8" fontFamily="monospace">TLB Cache Hit</text>
          </g>

          {/* VFS & Ext4 File System (Bottom Right) */}
          <g>
            <rect x="420" y="320" width="90" height="50" rx="8" fill="#1E293B" stroke="#2563EB" strokeWidth="1.5" />
            <text x="430" y="338" fill="#FFFFFF" fontSize="9" fontWeight="bold">VFS / Inodes</text>
            <text x="430" y="354" fill="#CBD5E1" fontSize="8" fontFamily="monospace">/dev /sys /proc</text>
          </g>
        </svg>
      );

    // 9. Big Data: Distributed Lakehouse Cluster (Kafka, Spark Compute, Data Lakehouse, Real-Time Streams)
    case "big-data":
    case "bigdata":
    default:
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Kafka Ingestion Event Stream (Left) */}
          <g>
            <rect x="90" y="180" width="100" height="140" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <text x="105" y="204" fill="#38BDF8" fontSize="10" fontWeight="bold">APACHE KAFKA</text>
            {/* Topic Partitions */}
            <rect x="105" y="218" width="70" height="22" rx="4" fill="#1E293B" stroke="#2563EB" strokeWidth="1" />
            <text x="112" y="233" fill="#CBD5E1" fontSize="8" fontFamily="monospace">Partition 0</text>
            <rect x="105" y="246" width="70" height="22" rx="4" fill="#1E293B" stroke="#2563EB" strokeWidth="1" />
            <text x="112" y="261" fill="#CBD5E1" fontSize="8" fontFamily="monospace">Partition 1</text>
            <rect x="105" y="274" width="70" height="22" rx="4" fill="#1E293B" stroke="#2563EB" strokeWidth="1" />
            <text x="112" y="289" fill="#CBD5E1" fontSize="8" fontFamily="monospace">Partition 2</text>
            <text x="105" y="310" fill="#10B981" fontSize="8">● High Throughput</text>
          </g>

          {/* Streaming Data Ingestion Arrows */}
          <motion.path
            d="M 190 250 H 260"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: -24 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
          />

          {/* Apache Spark Distributed In-Memory Processing Core (Center) */}
          <g>
            <polygon points="310,180 365,212 365,288 310,320 255,288 255,212" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="310" cy="250" r="8" fill="#38BDF8" className="animate-pulse" />
            <text x="285" y="245" fill="#FFFFFF" fontSize="10" fontWeight="bold">SPARK</text>
            <text x="278" y="262" fill="#38BDF8" fontSize="8" fontFamily="monospace">RDD / Engine</text>
          </g>

          {/* Data Lakehouse Tier (Storage Stack Right) */}
          <g>
            <ellipse cx="460" cy="180" rx="45" ry="16" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <path d="M 415 180 V 220 C 415 230, 505 230, 505 220 V 180" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <ellipse cx="460" cy="200" rx="45" ry="14" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="430" y="206" fill="#FFFFFF" fontSize="9" fontWeight="bold">Delta Lake</text>

            <path d="M 415 220 V 260 C 415 270, 505 270, 505 260 V 220" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />
            <ellipse cx="460" cy="240" rx="45" ry="14" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="424" y="246" fill="#38BDF8" fontSize="9" fontWeight="bold">Parquet Storage</text>
          </g>

          {/* Real-Time Analytics Pipeline Arrow */}
          <path d="M 365 250 H 415" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />

          {/* Data Pipeline Metrics Footer */}
          <rect x="220" y="375" width="180" height="34" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.2" />
          <text x="235" y="396" fill="#10B981" fontSize="9" fontWeight="bold">Petabyte Scale: 10M Events/sec</text>
        </svg>
      );
  }
}
