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

// STRICT MODE: No decorative particles, floating dots, random squares, ambient HUD elements, visual noise, or autogenerated embellishments. Only render explicitly defined components.// STRICT MODE: No decorative particles, floating dots, random squares, ambient HUD elements, visual noise, or autogenerated embellishments. Only render explicitly defined components.

    // 2. DevOps: Enterprise 3D Lifecycle Architecture (Dominant 75% Hero Loop, Integrated 8 Phases & Sub-Tool Associations)
    case "devops":
      return (
        <svg viewBox="0 0 600 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
          <defs>
            {/* Enterprise Glow & Depth Filters */}
            <filter id="devops-glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="devops-glow-core" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="devops-shadow-3d" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#020617" floodOpacity="0.88" />
            </filter>

            {/* Premium Metallic & Neon Gradients */}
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
          </defs>

          {/* Ambient Radial Spotlight */}
          <circle cx="300" cy="240" r="230" fill="#06B6D4" opacity="0.06" filter="blur(75px)" />

          {/* Dominant 75% Visual Focus: Premium 3D Infinity Ribbon Structure */}
          <g filter="url(#devops-shadow-3d)">
            {/* 1. Base Volumetric 3D Cast Shadow */}
            <path
              d="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              stroke="#020617"
              strokeWidth="48"
              strokeLinecap="round"
              transform="translate(0, 12)"
              opacity="0.85"
            />

            {/* 2. Semi-3D Metallic Beveled Body Track */}
            <path
              d="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              stroke="url(#devops-3d-bevel)"
              strokeWidth="36"
              strokeLinecap="round"
            />

            {/* 3. Dark Glass Channel Trench */}
            <path
              d="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              stroke="#0F172A"
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* 4. Top Face Illuminated Neon Rail Surface */}
            <path
              d="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              stroke="url(#devops-3d-rail)"
              strokeWidth="5"
              filter="url(#devops-glow-cyan)"
            />

            {/* 5. Continuous Dash Motion Guide Line */}
            <path
              d="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeDasharray="14 18"
              opacity="0.95"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-128" dur="6s" repeatCount="indefinite" />
            </path>
          </g>

          {/* Integrated 8 DevOps Lifecycle Phases with Subtle 1:1 Tool Sub-Badges */}
          <g>
            {/* Phase 1: PLAN (Left Outer Apex, x=65, y=240) */}
            <g transform="translate(65, 240)">
              <text x="0" y="-4" fill="#00F2FE" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">PLAN</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Jira</text>
            </g>

            {/* Phase 2: CODE (Upper-Left Arc, x=120, y=140) */}
            <g transform="translate(120, 140)">
              <text x="0" y="-4" fill="#38BDF8" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">CODE</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">GitHub</text>
            </g>

            {/* Phase 3: BUILD (Top-Left Entry, x=225, y=130) */}
            <g transform="translate(225, 130)">
              <text x="0" y="-4" fill="#00F2FE" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">BUILD</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Maven</text>
            </g>

            {/* Phase 4: RELEASE (Center Top Crossover, x=300, y=175) */}
            <g transform="translate(300, 175)">
              <text x="0" y="-4" fill="#FFFFFF" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.1em" textAnchor="middle" filter="url(#devops-glow-cyan)">RELEASE</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Jenkins</text>
            </g>

            {/* Phase 5: DEPLOY (Top-Right Exit, x=375, y=130) */}
            <g transform="translate(375, 130)">
              <text x="0" y="-4" fill="#00F2FE" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">DEPLOY</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Docker</text>
            </g>

            {/* Phase 6: OPERATE (Right Outer Apex, x=535, y=240) */}
            <g transform="translate(535, 240)">
              <text x="0" y="-4" fill="#38BDF8" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">OPERATE</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Kubernetes</text>
            </g>

            {/* Phase 7: MONITOR (Lower-Right Arc, x=375, y=350) */}
            <g transform="translate(375, 350)">
              <text x="0" y="-4" fill="#00F2FE" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">MONITOR</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Prometheus</text>
            </g>

            {/* Phase 8: TEST (Lower-Left Exit, x=225, y=350) */}
            <g transform="translate(225, 350)">
              <text x="0" y="-4" fill="#38BDF8" fontSize="12" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.08em" textAnchor="middle" filter="url(#devops-glow-cyan)">TEST</text>
              <text x="0" y="12" fill="#94A3B8" fontSize="9" fontFamily="monospace" fontWeight="600" textAnchor="middle">Selenium</text>
            </g>
          </g>

          {/* 2 Animated Flow Particles Traveling 3D Infinity Path Continuously */}
          <circle cx="0" cy="0" r="5" fill="#00F2FE" filter="url(#devops-glow-cyan)">
            <animateMotion
              path="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="0" cy="0" r="4.5" fill="#38BDF8" filter="url(#devops-glow-cyan)">
            <animateMotion
              path="M 150 240 C 150 130, 250 130, 300 240 C 350 350, 450 350, 450 240 C 450 130, 350 130, 300 240 C 250 350, 150 350, 150 240 Z"
              dur="6s"
              begin="3s"
              repeatCount="indefinite"
            />
          </circle>

          {/* Clean Orchestration Core Hub (Zero Text) */}
          <g>
            {/* Outer Soft Radiating Pulse Ring */}
            <circle cx="300" cy="240" r="34" fill="none" stroke="#00F2FE" strokeWidth="1.2" opacity="0.6">
              <animate attributeName="r" values="26;46;26" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="4s" repeatCount="indefinite" />
            </circle>

            {/* Concentric Solid Glass Base Ring */}
            <circle cx="300" cy="240" r="26" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" filter="url(#devops-glow-core)" />

            {/* Concentric Rotating Gear Icon at Center Hub */}
            <g transform="translate(300, 240)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0"
                  to="360"
                  dur="12s"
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

            {/* Central Inner Glowing Core Node */}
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

    // 4. Digital Forensics: Live Investigation Workstation (Forensic Disk Imaging, Active Hex Analysis, SHA-256 Trust Verification & Timeline Pipeline)
    case "digital-forensics":
    case "forensics":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_35px_rgba(0,242,254,0.25)]">
          <defs>
            {/* Forensic Workstation Glow & Depth Filters */}
            <filter id="df-glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="df-glow-blue" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="df-glow-green" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Faint Forensic Environment Grid */}
            <pattern id="df-grid-system" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.06" />
            </pattern>

            <linearGradient id="df-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Faint Grid System Background */}
          <rect width="600" height="500" fill="url(#df-grid-system)" rx="16" opacity="0.8" />

          {/* Soft Ambient Workstation Spotlight */}
          <circle cx="300" cy="240" r="230" fill="#00F2FE" opacity="0.05" filter="blur(70px)" />

          {/* Forensic Connecting Data Traces (Disk -> Hex Lens -> SHA-256 Card -> Timeline) */}
          <path d="M 270 180 L 330 190" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
          <path d="M 405 145 L 430 127" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />

          {/* Micro Data Flow Packets */}
          <circle r="2.5" fill="#00F2FE" filter="url(#df-glow-cyan)">
            <animateMotion path="M 270 180 L 330 190" dur="2.5s" repeatCount="indefinite" />
          </circle>
          <circle r="2.5" fill="#10B981" filter="url(#df-glow-green)">
            <animateMotion path="M 405 145 L 430 127" dur="2.5s" begin="0.8s" repeatCount="indefinite" />
          </circle>

          {/* Forensic Hard Drive Platter (Active Imaging & Sector Analysis) */}
          <g>
            {/* Outer Magnetic Platter Surface */}
            <ellipse cx="220" cy="220" rx="100" ry="70" fill="#0F172A" stroke="#2563EB" strokeWidth="2.2" filter="url(#df-glow-blue)" />
            <ellipse cx="220" cy="220" rx="60" ry="42" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <ellipse cx="220" cy="220" rx="20" ry="14" fill="#0F172A" stroke="#2563EB" strokeWidth="2" />

            {/* Sector Track Axes */}
            <line x1="220" y1="150" x2="220" y2="290" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />
            <line x1="120" y1="220" x2="320" y2="220" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />

            {/* Faint Evidence Sector Highlight Arc */}
            <path d="M 220 220 L 300 190 A 90 60 0 0 1 310 240 Z" fill="#00F2FE" opacity="0.15">
              <animate attributeName="opacity" values="0.05;0.25;0.05" dur="3.5s" repeatCount="indefinite" />
            </path>

            {/* Concentric Pulse Rings Originating from Center Hub */}
            <ellipse cx="220" cy="220" rx="20" ry="14" fill="none" stroke="#00F2FE" strokeWidth="1.2">
              <animate attributeName="rx" values="20;95;20" dur="4s" repeatCount="indefinite" />
              <animate attributeName="ry" values="14;66;14" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0;0.7" dur="4s" repeatCount="indefinite" />
            </ellipse>

            {/* Rotating Radial Forensic Sector Scan Line */}
            <g transform="translate(220, 220)">
              <line x1="0" y1="0" x2="92" y2="-28" stroke="#00F2FE" strokeWidth="1.8" filter="url(#df-glow-cyan)">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0"
                  to="360"
                  dur="10s"
                  repeatCount="indefinite"
                />
              </line>
            </g>

            {/* Platter Label */}
            <text x="175" y="312" fill="#94A3B8" fontSize="9.5" fontFamily="monospace" letterSpacing="0.08em">RAW DISK IMAGE</text>
          </g>

          {/* Forensic Lens analyzing Active Hex Dump Matrix */}
          <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            {/* Lens Frame & Glass Surface */}
            <circle cx="370" cy="190" r="58" fill="#0F172A" fillOpacity="0.95" stroke="#00F2FE" strokeWidth="2.5" filter="url(#df-glow-cyan)" />
            <line x1="412" y1="232" x2="465" y2="285" stroke="#00F2FE" strokeWidth="5.5" strokeLinecap="round" />

            {/* Subtle Lens Glare Curved Highlight */}
            <path d="M 330 160 A 50 50 0 0 1 410 160" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.35" fill="none" />

            {/* Hex Dump Matrix Inside Lens */}
            <text x="335" y="172" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="bold">4D 5A 90 00</text>
            <text x="335" y="186" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">03 00 00 00</text>
            
            {/* Pulsing Evidence Match Bytes */}
            <text x="335" y="200" fill="#10B981" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
              04 00 00 00
              <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
            </text>
            <text x="335" y="214" fill="#38BDF8" fontSize="8.5" fontFamily="monospace" fontWeight="bold">FF FF 00 00</text>

            {/* Active Byte Scan Cursor Highlight Moving Across Rows */}
            <rect x="333" y="163" width="18" height="12" rx="2" fill="#00F2FE" opacity="0.25">
              <animate attributeName="x" values="333;352;371;390;333" dur="4s" repeatCount="indefinite" />
              <animate attributeName="y" values="163;163;177;191;163" dur="4s" repeatCount="indefinite" />
            </rect>
          </motion.g>

          {/* SHA-256 Verification Trust Card (Evidence Integrity Confirmed) */}
          <g>
            <rect x="400" y="75" width="165" height="52" rx="8" fill="url(#df-card-bg)" stroke="#10B981" strokeWidth="1.5" filter="url(#df-glow-green)" />
            <rect x="400" y="75" width="165" height="52" rx="8" fill="none" stroke="#34D399" strokeWidth="1" opacity="0.8">
              <animate attributeName="stroke-opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite" />
            </rect>

            {/* Verified Shield Checkmark Icon */}
            <circle cx="418" cy="94" r="8" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.2" />
            <path d="M 414 94 L 417 97 L 423 91" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

            <text x="432" y="97" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif" fontWeight="800" letterSpacing="0.05em">SHA-256 VERIFIED</text>
            <text x="412" y="114" fill="#10B981" fontSize="8" fontFamily="monospace">e3b0c44298fc1c149afb...</text>
          </g>

          {/* Chronological Incident Timeline Pipeline (Active Forensic Evidence Lifecycle) */}
          <g>
            {/* Timeline Base Rail */}
            <line x1="80" y1="390" x2="520" y2="390" stroke="#2563EB" strokeWidth="2.5" opacity="0.4" />
            <line x1="80" y1="390" x2="520" y2="390" stroke="#00F2FE" strokeWidth="1" opacity="0.6" />

            {/* Trailing Light Tail Behind Evidence Marker (Synchronized 18s Travel) */}
            <circle cx="80" cy="390" r="3.5" opacity="0.5">
              <animate attributeName="cx" values="80;520;80" dur="18s" repeatCount="indefinite" />
              <animate
                attributeName="fill"
                values="#EF4444;#EF4444;#38BDF8;#10B981;#10B981;#38BDF8;#EF4444;#EF4444"
                keyTimes="0;0.16;0.25;0.42;0.58;0.75;0.84;1"
                dur="18s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Moving Evidence Marker (Synchronized 18s Travel with Region Color Transition) */}
            <circle cx="80" cy="390" r="6" filter="url(#df-glow-cyan)">
              <animate attributeName="cx" values="80;520;80" dur="18s" repeatCount="indefinite" />
              <animate
                attributeName="fill"
                values="#EF4444;#EF4444;#38BDF8;#10B981;#10B981;#38BDF8;#EF4444;#EF4444"
                keyTimes="0;0.16;0.25;0.42;0.58;0.75;0.84;1"
                dur="18s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Checkpoint 1: Ingress (04:12 Red Region, Arrives at t=0.08 & 0.92) */}
            <g>
              <circle cx="150" cy="390" r="6.5" fill="#0F172A" stroke="#EF4444" strokeWidth="2" />
              <circle cx="150" cy="390" r="6.5" fill="none" stroke="#EF4444" strokeWidth="1.8">
                <animate attributeName="r" values="6.5;6.5;13.5;6.5;6.5;13.5;6.5" keyTimes="0;0.05;0.08;0.11;0.89;0.92;1" dur="18s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.2;0.2;1;0.2;0.2;1;0.2" keyTimes="0;0.05;0.08;0.11;0.89;0.92;1" dur="18s" repeatCount="indefinite" />
              </circle>
              <text x="150" y="418" fill="#EF4444" fontSize="11" fontFamily="sans-serif" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">04:12 Ingress</text>
            </g>

            {/* Checkpoint 2: Registry Mod (04:18 Blue Region, Arrives at t=0.25 & 0.75) */}
            <g>
              <circle cx="300" cy="390" r="6.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <circle cx="300" cy="390" r="6.5" fill="none" stroke="#38BDF8" strokeWidth="1.8">
                <animate attributeName="r" values="6.5;6.5;13.5;6.5;6.5;13.5;6.5" keyTimes="0;0.22;0.25;0.28;0.72;0.75;1" dur="18s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.2;0.2;1;0.2;0.2;1;0.2" keyTimes="0;0.22;0.25;0.28;0.72;0.75;1" dur="18s" repeatCount="indefinite" />
              </circle>
              <text x="300" y="418" fill="#38BDF8" fontSize="11" fontFamily="sans-serif" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">04:18 Registry Mod</text>
            </g>

            {/* Checkpoint 3: Volatility Dump (04:30 Green Region, Arrives at t=0.42 & 0.58) */}
            <g>
              <circle cx="450" cy="390" r="6.5" fill="#0F172A" stroke="#10B981" strokeWidth="2" />
              <circle cx="450" cy="390" r="6.5" fill="none" stroke="#10B981" strokeWidth="1.8">
                <animate attributeName="r" values="6.5;6.5;13.5;6.5;6.5;13.5;6.5" keyTimes="0;0.39;0.42;0.45;0.55;0.58;1" dur="18s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.2;0.2;1;0.2;0.2;1;0.2" keyTimes="0;0.39;0.42;0.45;0.55;0.58;1" dur="18s" repeatCount="indefinite" />
              </circle>
              <text x="450" y="418" fill="#10B981" fontSize="11" fontFamily="sans-serif" fontWeight="800" textAnchor="middle" letterSpacing="0.04em">04:30 Volatility Dump</text>
            </g>
          </g>
        </svg>
      );

    // 5. AI / ML: Enterprise AI Processing Pipeline (Dataset Ingestion -> Feature Extraction Core -> Deep Neural Network -> Prediction Output)
    case "artificial-intelligence":
    case "ai-ml":
    case "aiml":
      return (
        <svg viewBox="0 0 600 440" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]">
          <defs>
            {/* Enterprise AI Glow & Depth Filters */}
            <filter id="ai-glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="ai-glow-blue" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="ai-glow-green" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Faint Neural Lattice Grid Background */}
            <pattern id="ai-neural-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.06" />
            </pattern>

            <linearGradient id="ai-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Faint Neural Lattice Grid Background */}
          <rect width="600" height="440" fill="url(#ai-neural-grid)" rx="16" opacity="0.8" />

          {/* Ambient AI Core Spotlight */}
          <circle cx="300" cy="200" r="210" fill="#06B6D4" opacity="0.06" filter="blur(70px)" />

          {/* Straight Horizontal Pipeline Data Stream Traces (y=200) */}
          <line x1="165" y1="200" x2="238" y2="200" stroke="#00F2FE" strokeWidth="2" strokeDasharray="6 4" filter="url(#ai-glow-cyan)" />
          <line x1="362" y1="200" x2="436" y2="200" stroke="#38BDF8" strokeWidth="2" strokeDasharray="6 4" filter="url(#ai-glow-blue)" />

          {/* Continuous Straight Flow Data Packets */}
          <circle r="3" fill="#00F2FE" filter="url(#ai-glow-cyan)">
            <animateMotion path="M 165 200 L 238 200" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle r="3" fill="#38BDF8" filter="url(#ai-glow-blue)">
            <animateMotion path="M 362 200 L 436 200" dur="1.8s" begin="0.4s" repeatCount="indefinite" />
          </circle>

          {/* 1. Left Section: Multi-Modal Dataset Module (Center X=95, Center Y=200) */}
          <g>
            <rect x="25" y="90" width="140" height="220" rx="14" fill="url(#ai-card-bg)" stroke="#38BDF8" strokeWidth="1.8" filter="url(#ai-glow-blue)" />
            
            {/* Locked Panel Header Labels */}
            <text x="95" y="112" fill="#FFFFFF" fontSize="10.5" fontFamily="sans-serif" fontWeight="800" textAnchor="middle" letterSpacing="0.06em">DATASET INPUT</text>
            <text x="95" y="125" fill="#38BDF8" fontSize="8" fontFamily="monospace" textAnchor="middle">Multi-Modal Ingestion</text>

            {/* Modality Card 1: Computer Vision / Images */}
            <g transform="translate(37, 136)">
              <rect width="116" height="40" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1" opacity="0.9" />
              {/* 3x3 Pixel Tensor Icon */}
              <rect x="8" y="11" width="5" height="5" fill="#00F2FE" />
              <rect x="15" y="11" width="5" height="5" fill="#38BDF8" />
              <rect x="22" y="11" width="5" height="5" fill="#00F2FE" />
              <rect x="8" y="18" width="5" height="5" fill="#38BDF8" />
              <rect x="15" y="18" width="5" height="5" fill="#FFFFFF" />
              <rect x="22" y="18" width="5" height="5" fill="#38BDF8" />
              <rect x="8" y="25" width="5" height="5" fill="#00F2FE" />
              <rect x="15" y="25" width="5" height="5" fill="#38BDF8" />
              <rect x="22" y="25" width="5" height="5" fill="#00F2FE" />
              <text x="36" y="21" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">Vision Tensors</text>
              <text x="36" y="31" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">Images &amp; Video</text>
            </g>

            {/* Modality Card 2: NLP / Language */}
            <g transform="translate(37, 183)">
              <rect width="116" height="40" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" opacity="0.9" />
              <line x1="8" y1="15" x2="26" y2="15" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
              <line x1="8" y1="21" x2="22" y2="21" stroke="#00F2FE" strokeWidth="2" strokeLinecap="round" />
              <line x1="8" y1="27" x2="18" y2="27" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
              <text x="36" y="21" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">Text Tokens</text>
              <text x="36" y="31" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">LLM Sequences</text>
            </g>

            {/* Modality Card 3: Sensor / Tabular */}
            <g transform="translate(37, 230)">
              <rect width="116" height="40" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1" opacity="0.9" />
              <path d="M 8 26 L 13 18 L 18 23 L 23 13 L 28 20" stroke="#00F2FE" strokeWidth="1.5" fill="none" />
              <text x="36" y="21" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">Sensor Signals</text>
              <text x="36" y="31" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">Telemetry Stream</text>
            </g>

            {/* Locked Panel Footer Label */}
            <text x="95" y="296" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle">Ingress Pipeline</text>
          </g>

          {/* 2. Center Section: AI Feature Extraction Core (Center X=300, Center Y=200) */}
          <g>
            {/* Outer Radiating Soft Chamber */}
            <circle cx="300" cy="200" r="62" fill="none" stroke="#00F2FE" strokeWidth="1.2" opacity="0.6">
              <animate attributeName="r" values="54;74;54" dur="4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0;0.7" dur="4s" repeatCount="indefinite" />
            </circle>

            {/* Solid Glass Core Base */}
            <circle cx="300" cy="200" r="54" fill="#0F172A" stroke="#00F2FE" strokeWidth="2.5" filter="url(#ai-glow-cyan)" />

            {/* Counter-Rotating Tech Ring */}
            <circle cx="300" cy="200" r="46" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="8 6">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="360 300 200"
                to="0 300 200"
                dur="14s"
                repeatCount="indefinite"
              />
            </circle>

            {/* 3x3 Feature Extraction Convolution Kernel Inside Core */}
            <g transform="translate(278, 178)">
              <rect width="44" height="44" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
              {/* Feature Grid Cells */}
              <rect x="4" y="4" width="9" height="9" rx="2" fill="#00F2FE" opacity="0.8" />
              <rect x="17.5" y="4" width="9" height="9" rx="2" fill="#38BDF8" opacity="0.5" />
              <rect x="31" y="4" width="9" height="9" rx="2" fill="#00F2FE" opacity="0.8" />
              <rect x="4" y="17.5" width="9" height="9" rx="2" fill="#38BDF8" opacity="0.5" />
              <rect x="17.5" y="17.5" width="9" height="9" rx="2" fill="#FFFFFF" filter="url(#ai-glow-cyan)" />
              <rect x="31" y="17.5" width="9" height="9" rx="2" fill="#38BDF8" opacity="0.5" />
              <rect x="4" y="31" width="9" height="9" rx="2" fill="#00F2FE" opacity="0.8" />
              <rect x="17.5" y="31" width="9" height="9" rx="2" fill="#38BDF8" opacity="0.5" />
              <rect x="31" y="31" width="9" height="9" rx="2" fill="#00F2FE" opacity="0.8" />
            </g>

            {/* Locked Core Labels directly below core */}
            <text x="300" y="284" fill="#00F2FE" fontSize="10.5" fontFamily="sans-serif" fontWeight="800" textAnchor="middle" letterSpacing="0.06em">FEATURE EXTRACTION</text>
            <text x="300" y="297" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle">Convolution &amp; Embeddings</text>
          </g>

          {/* 3. Right Section: Deep Neural Network (Center X=505, Center Y=200) */}
          <g>
            {/* Synaptic Connection Lines */}

            {/* Input -> Hidden 1 Connections */}
            {[125, 175, 225, 275].map((y1) =>
              [145, 200, 255].map((y2, i) => (
                <line key={`l1-${y1}-${y2}-${i}`} x1="440" y1={y1} x2="488" y2={y2} stroke="#38BDF8" strokeWidth="1" opacity="0.35" />
              ))
            )}

            {/* Hidden 1 -> Hidden 2 Connections */}
            {[145, 200, 255].map((y1) =>
              [165, 235].map((y2, i) => (
                <line key={`l2-${y1}-${y2}-${i}`} x1="488" y1={y1} x2="532" y2={y2} stroke="#00F2FE" strokeWidth="1.2" opacity="0.45" />
              ))
            )}

            {/* Hidden 2 -> Output Node Connections */}
            {[165, 235].map((y1, i) => (
              <line key={`l3-${y1}-${i}`} x1="532" y1={y1} x2="570" y2="200" stroke="#10B981" strokeWidth="1.8" opacity="0.65" />
            ))}

            {/* Animated Signal Packets Traveling Synapses */}
            <circle r="2.5" fill="#00F2FE" filter="url(#ai-glow-cyan)">
              <animateMotion path="M 440 125 L 488 145 L 532 165 L 570 200" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle r="2.5" fill="#38BDF8" filter="url(#ai-glow-blue)">
              <animateMotion path="M 440 275 L 488 255 L 532 235 L 570 200" dur="2.2s" begin="0.7s" repeatCount="indefinite" />
            </circle>

            {/* Layer Nodes */}

            {/* Input Layer (cx=440) */}
            {[125, 175, 225, 275].map((y, i) => (
              <circle key={`in-node-${i}`} cx="440" cy={y} r="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
            ))}

            {/* Hidden Layer 1 (cx=488) */}
            {[145, 200, 255].map((y, i) => (
              <g key={`h1-node-${i}`}>
                <circle cx="488" cy={y} r="7.5" fill="#1E293B" stroke="#00F2FE" strokeWidth="2" filter="url(#ai-glow-cyan)" />
                <circle cx="488" cy={y} r="2.8" fill="#00F2FE" />
              </g>
            ))}

            {/* Hidden Layer 2 (cx=532) */}
            {[165, 235].map((y, i) => (
              <g key={`h2-node-${i}`}>
                <circle cx="532" cy={y} r="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" filter="url(#ai-glow-blue)" />
                <circle cx="532" cy={y} r="3" fill="#38BDF8" />
              </g>
            ))}

            {/* Output Node (Prediction Output, cx=570, cy=200) */}
            <g>
              <circle cx="570" cy="200" r="14" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.8">
                <animate attributeName="r" values="12;21;12" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="570" cy="200" r="10.5" fill="#0F172A" stroke="#10B981" strokeWidth="2.5" filter="url(#ai-glow-green)" />
              <circle cx="570" cy="200" r="4" fill="#34D399" />
            </g>

            {/* Locked Network Labels directly below network */}
            <text x="505" y="284" fill="#FFFFFF" fontSize="10.5" fontFamily="sans-serif" fontWeight="800" textAnchor="middle" letterSpacing="0.06em">DEEP NEURAL NETWORK</text>
            <text x="505" y="297" fill="#10B981" fontSize="8" fontFamily="monospace" textAnchor="middle">Inference &amp; Prediction</text>
          </g>

          {/* 4. AI Capability Glass Badges (Shared Horizontal Baseline at y=390) */}
          <g>
            {/* Capability 1: Computer Vision (Aligned with Left Column X=95, Y=390) */}
            <g transform="translate(95, 390)">
              <rect x="-54" y="-13" width="108" height="26" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#ai-glow-blue)" opacity="0.95" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Computer Vision</text>
            </g>

            {/* Capability 2: NLP & LLMs (Aligned with Center Column X=300, Y=390) */}
            <g transform="translate(300, 390)">
              <rect x="-54" y="-13" width="108" height="26" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#ai-glow-cyan)" opacity="0.95" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">NLP &amp; LLMs</text>
            </g>

            {/* Capability 3: Predictive Analytics (Aligned with Right Column X=505, Y=390) */}
            <g transform="translate(505, 390)">
              <rect x="-58" y="-13" width="116" height="26" rx="7" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" filter="url(#ai-glow-green)" opacity="0.95" />
              <text x="0" y="4" fill="#34D399" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Predictive Analytics</text>
            </g>
          </g>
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

    // 7. DBMS & SQL: Enterprise Database Architecture (HA Primary/Replica, Query Engine, B+ Tree Index, Relational Tables Users->Orders->Products)
    case "dbms":
      return (
        <svg viewBox="0 0 600 440" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.2)]">
          <defs>
            {/* Enterprise Database Subtle Glow & Depth Filters */}
            <filter id="db-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="db-glow-blue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="db-glow-green" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Faint Relational Lattice Grid */}
            <pattern id="db-relational-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.05" />
            </pattern>

            <linearGradient id="db-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Faint Relational Grid Background */}
          <rect width="600" height="440" fill="url(#db-relational-grid)" rx="16" opacity="0.8" />

          {/* Ambient Engine Spotlight */}
          <circle cx="260" cy="200" r="190" fill="#06B6D4" opacity="0.04" filter="blur(65px)" />

          {/* 1. Top Section: High Availability Database Topology (Primary Write Master <-> WAL Replication <-> Read Replica) */}
          
          {/* WAL Replication Stream Sync Line */}
          <line x1="165" y1="85" x2="435" y2="85" stroke="#00F2FE" strokeWidth="1.8" strokeDasharray="5 4" filter="url(#db-glow-cyan)" />
          <text x="300" y="78" fill="#00F2FE" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.9">WAL Async Replication (HA)</text>

          {/* WAL Replication Stream Packet */}
          <circle r="3" fill="#00F2FE" filter="url(#db-glow-cyan)">
            <animateMotion path="M 165 85 L 435 85" dur="2.2s" repeatCount="indefinite" />
          </circle>

          {/* Primary Database (Left Stack, Center X=110, Y=85) */}
          <g>
            <ellipse cx="110" cy="62" rx="42" ry="12" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" filter="url(#db-glow-green)" />
            <path d="M 68 62 V 108 C 68 118, 152 118, 152 108 V 62 Z" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
            <ellipse cx="110" cy="85" rx="42" ry="10" fill="none" stroke="#34D399" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="140" cy="62" r="3" fill="#10B981" />
            <text x="110" y="82" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">PRIMARY DB</text>
            <text x="110" y="94" fill="#34D399" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Write Master</text>
          </g>

          {/* Read Replica Database (Right Stack, Center X=490, Y=85) */}
          <g>
            <ellipse cx="490" cy="62" rx="42" ry="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" filter="url(#db-glow-blue)" />
            <path d="M 448 62 V 108 C 448 118, 532 118, 532 108 V 62 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <ellipse cx="490" cy="85" rx="42" ry="10" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="520" cy="62" r="3" fill="#00F2FE" />
            <text x="490" y="82" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">READ REPLICA</text>
            <text x="490" y="94" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Read Scale</text>
          </g>

          {/* 2. Center Section: Central Query Engine Core & B+ Tree Index Module */}

          {/* Query Stream Lines (Primary -> Query Engine) */}
          <line x1="110" y1="108" x2="260" y2="160" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.5" />

          {/* Central Query Engine Core (Center X=260, Center Y=205) */}
          <g>
            <circle cx="260" cy="205" r="48" fill="#0F172A" stroke="#00F2FE" strokeWidth="2" filter="url(#db-glow-cyan)" />
            
            {/* Concentric Rotating Query Processing Ring */}
            <circle cx="260" cy="205" r="40" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.5">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="360 260 205"
                to="0 260 205"
                dur="14s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Central Query Processing Energy Pulse */}
            <circle cx="260" cy="205" r="5" fill="none" stroke="#00F2FE" strokeWidth="1.5">
              <animate attributeName="r" values="5;14;5" dur="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" repeatCount="indefinite" />
            </circle>
            <circle cx="260" cy="205" r="3" fill="#FFFFFF" filter="url(#db-glow-cyan)" />

            {/* Locked Core Labels */}
            <text x="260" y="270" fill="#00F2FE" fontSize="10" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">QUERY ENGINE</text>
            <text x="260" y="282" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" textAnchor="middle" opacity="0.75">SELECT / JOIN / ACID</text>
          </g>

          {/* Index Lookup Connection Line (Query Engine -> Index Engine) */}
          <line x1="308" y1="205" x2="420" y2="205" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
          <circle r="2.5" fill="#00F2FE" filter="url(#db-glow-cyan)">
            <animateMotion path="M 308 205 L 420 205" dur="1.6s" repeatCount="indefinite" />
          </circle>

          {/* B+ Tree Index Engine Side Module (Center X=485, Center Y=205) */}
          <g>
            <rect x="420" y="165" width="130" height="80" rx="10" fill="url(#db-card-bg)" stroke="#00F2FE" strokeWidth="1.2" filter="url(#db-glow-cyan)" />
            <text x="485" y="184" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">INDEX ENGINE</text>
            <text x="485" y="195" fill="#00F2FE" fontSize="7.5" fontFamily="monospace" textAnchor="middle">B+ Tree: O(log N)</text>

            {/* Visual B+ Tree Node Hierarchy */}
            <circle cx="485" cy="208" r="3" fill="#00F2FE" />
            <line x1="485" y1="211" x2="465" y2="225" stroke="#38BDF8" strokeWidth="1" />
            <line x1="485" y1="211" x2="505" y2="225" stroke="#38BDF8" strokeWidth="1" />
            <circle cx="465" cy="227" r="2.5" fill="#38BDF8" />
            <circle cx="505" cy="227" r="2.5" fill="#38BDF8" />
            <text x="485" y="239" fill="#10B981" fontSize="7" fontFamily="monospace" textAnchor="middle">Index Seek Hit</text>
          </g>

          {/* 3. Bottom Section: Relational Tables (Users -> Orders -> Products with Foreign Key Integrity) */}

          {/* FK Relationship Connector 1: Users (x=165) -> Orders (x=230) */}
          <line x1="165" y1="335" x2="230" y2="335" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
          <circle r="2.5" fill="#38BDF8" filter="url(#db-glow-blue)">
            <animateMotion path="M 165 335 L 230 335" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* FK Relationship Connector 2: Orders (x=370) -> Products (x=435) */}
          <line x1="370" y1="335" x2="435" y2="335" stroke="#10B981" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
          <circle r="2.5" fill="#10B981" filter="url(#db-glow-green)">
            <animateMotion path="M 370 335 L 435 335" dur="2s" begin="0.5s" repeatCount="indefinite" />
          </circle>

          {/* Table 1: Users Table (Left Column X=25 -> 165, Center X=95) */}
          <g>
            <rect x="25" y="295" width="140" height="80" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
            <rect x="25" y="295" width="140" height="20" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
            <text x="95" y="309" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">users_table</text>
            <text x="35" y="327" fill="#FACC15" fontSize="7.5" fontFamily="monospace">🔑 id (PK) INT</text>
            <text x="35" y="339" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace">email VARCHAR</text>
            <text x="35" y="351" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">created_at TS</text>
          </g>

          {/* Table 2: Orders Table (Center Column X=230 -> 370, Center X=300) */}
          <g>
            <rect x="230" y="295" width="140" height="80" rx="8" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" />
            <rect x="230" y="295" width="140" height="20" rx="8" fill="#1E293B" stroke="#00F2FE" strokeWidth="1" />
            <text x="300" y="309" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">orders_table</text>
            <text x="240" y="327" fill="#FACC15" fontSize="7.5" fontFamily="monospace">🔑 id (PK) INT</text>
            <text x="240" y="339" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">🔗 user_id (FK)</text>
            <text x="240" y="351" fill="#10B981" fontSize="7.5" fontFamily="monospace">🔗 prod_id (FK)</text>
          </g>

          {/* Table 3: Products Table (Right Column X=435 -> 575, Center X=505) */}
          <g>
            <rect x="435" y="295" width="140" height="80" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" />
            <rect x="435" y="295" width="140" height="20" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="1" />
            <text x="505" y="309" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">products_table</text>
            <text x="445" y="327" fill="#FACC15" fontSize="7.5" fontFamily="monospace">🔑 id (PK) INT</text>
            <text x="445" y="339" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace">name VARCHAR</text>
            <text x="445" y="351" fill="#34D399" fontSize="7.5" fontFamily="monospace">price DECIMAL</text>
          </g>

          {/* 4. Enterprise Capability Metric Cards (Shared Baseline at y=390) */}
          <g>
            {/* Capability 1: ACID Transactions (Aligned with Left Column X=95, Y=390) */}
            <g transform="translate(95, 390)">
              <rect x="-54" y="-13" width="108" height="26" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#db-glow-blue)" opacity="0.95" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">ACID Transactions</text>
            </g>

            {/* Capability 2: B+ Tree Indexing (Aligned with Center Column X=300, Y=390) */}
            <g transform="translate(300, 390)">
              <rect x="-54" y="-13" width="108" height="26" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#db-glow-cyan)" opacity="0.95" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">B+ Tree Indexing</text>
            </g>

            {/* Capability 3: HA Replication (Aligned with Right Column X=505, Y=390) */}
            <g transform="translate(505, 390)">
              <rect x="-58" y="-13" width="116" height="26" rx="7" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" filter="url(#db-glow-green)" opacity="0.95" />
              <text x="0" y="4" fill="#34D399" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">HA WAL Replication</text>
            </g>
          </g>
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

    // 9. Big Data: Enterprise Data Pipeline Architecture (Kafka Cluster -> Spark Compute Core -> Delta Lake Medallion -> AI & Analytics Consumers)
    case "big-data":
    case "bigdata":
    default:
      return (
        <svg viewBox="0 0 600 440" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.2)]">
          <defs>
            {/* Enterprise Big Data Subtle Glow & Depth Filters */}
            <filter id="bd-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="bd-glow-blue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="bd-glow-green" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Faint Data Pipeline Lattice Grid */}
            <pattern id="bd-pipeline-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.05" />
            </pattern>

            <linearGradient id="bd-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Faint Data Pipeline Grid Background */}
          <rect width="600" height="440" fill="url(#bd-pipeline-grid)" rx="16" opacity="0.8" />

          {/* Ambient Engine Spotlight */}
          <circle cx="300" cy="200" r="210" fill="#06B6D4" opacity="0.04" filter="blur(65px)" />

          {/* Straight Horizontal Pipeline Data Stream Traces (y=200) */}
          <line x1="165" y1="200" x2="238" y2="200" stroke="#00F2FE" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.6" />
          <line x1="362" y1="200" x2="436" y2="200" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="5 4" opacity="0.6" />

          {/* Continuous Straight Data Packets Telling Pipeline Story */}
          <circle r="3" fill="#00F2FE" filter="url(#bd-glow-cyan)">
            <animateMotion path="M 165 200 L 238 200" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <circle r="3" fill="#38BDF8" filter="url(#bd-glow-blue)">
            <animateMotion path="M 362 200 L 436 200" dur="2.4s" begin="0.6s" repeatCount="indefinite" />
          </circle>

          {/* 1. Left Section: Apache Kafka Streaming Cluster (Center X=95, Center Y=200) */}
          <g>
            <rect x="25" y="90" width="140" height="220" rx="14" fill="url(#bd-card-bg)" stroke="#38BDF8" strokeWidth="1.5" filter="url(#bd-glow-blue)" />
            
            {/* Locked Panel Header Labels */}
            <text x="95" y="112" fill="#FFFFFF" fontSize="10.5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">APACHE KAFKA</text>
            <text x="95" y="125" fill="#38BDF8" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.75">Event Streaming Cluster</text>

            {/* Partition Node 0 */}
            <g transform="translate(37, 136)">
              <rect width="116" height="40" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1" opacity="0.9" />
              <circle cx="16" cy="20" r="4.5" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.5" />
              <circle cx="16" cy="20" r="2" fill="#00F2FE" />
              <text x="32" y="21" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">Partition 0</text>
              <text x="32" y="31" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" opacity="0.8">Ingress Buffer</text>
            </g>

            {/* Partition Node 1 */}
            <g transform="translate(37, 183)">
              <rect width="116" height="40" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" opacity="0.9" />
              <line x1="10" y1="16" x2="24" y2="16" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
              <line x1="10" y1="22" x2="20" y2="22" stroke="#00F2FE" strokeWidth="2" strokeLinecap="round" />
              <text x="32" y="21" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">Partition 1</text>
              <text x="32" y="31" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" opacity="0.8">Active Stream</text>
            </g>

            {/* Partition Node 2 */}
            <g transform="translate(37, 230)">
              <rect width="116" height="40" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1" opacity="0.9" />
              <circle cx="12" cy="20" r="2.5" fill="#10B981" />
              <circle cx="19" cy="20" r="2.5" fill="#38BDF8" />
              <circle cx="26" cy="20" r="2.5" fill="#00F2FE" />
              <text x="36" y="21" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">Partition 2</text>
              <text x="36" y="31" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" opacity="0.8">Queue Storage</text>
            </g>

            {/* Locked Panel Footer Label */}
            <text x="95" y="296" fill="#10B981" fontSize="8" fontFamily="monospace" textAnchor="middle">● High Throughput</text>
          </g>

          {/* 2. Center Section: Spark Distributed Compute Core (Center X=300, Center Y=200) */}
          <g>
            {/* Soft Processing Chamber Pulse */}
            <circle cx="300" cy="200" r="54" fill="#0F172A" stroke="#00F2FE" strokeWidth="2" filter="url(#bd-glow-cyan)" />

            {/* Slow Counter-Rotating Distributed Compute Ring */}
            <circle cx="300" cy="200" r="46" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.5">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="360 300 200"
                to="0 300 200"
                dur="16s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Layered Spark Hexagon Engine */}
            <polygon points="300,168 326,184 326,216 300,232 274,216 274,184" fill="#1E293B" stroke="#00F2FE" strokeWidth="1.5" />
            
            {/* Multi-Node Execution Cluster (4 Worker Nodes) */}
            <circle cx="284" cy="189" r="3.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
            <circle cx="316" cy="189" r="3.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
            <circle cx="284" cy="211" r="3.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
            <circle cx="316" cy="211" r="3.5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />

            {/* Spark Energy Processing Pulse Every 3.5s */}
            <circle cx="300" cy="200" r="6" fill="none" stroke="#00F2FE" strokeWidth="1.5">
              <animate attributeName="r" values="6;16;6" dur="3.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <circle cx="300" cy="200" r="3.5" fill="#FFFFFF" filter="url(#bd-glow-cyan)" />

            {/* Locked Core Labels directly below Spark Core */}
            <text x="300" y="284" fill="#00F2FE" fontSize="10.5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">SPARK DISTRIBUTED ENGINE</text>
            <text x="300" y="297" fill="#94A3B8" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.75">Structured Streaming &amp; ETL</text>
          </g>

          {/* 3. Right Section: Delta Lake Medallion Storage (Center X=505, Center Y=200) */}
          <g>
            {/* Top Storage Lid Ellipse */}
            <ellipse cx="505" cy="100" rx="55" ry="12" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" />

            {/* Gold Layer: Curated Analytics (Top - Illuminates 3rd in sequence) */}
            <g transform="translate(445, 100)">
              <path d="M 0 0 V 42 C 0 54, 120 54, 120 42 V 0 Z" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
              <path d="M 0 0 V 42 C 0 54, 120 54, 120 42 V 0 Z" fill="#10B981" fillOpacity="0.12">
                <animate attributeName="opacity" values="0.2;0.2;0.2;1;0.2" keyTimes="0;0.5;0.65;0.85;1" dur="6s" repeatCount="indefinite" />
              </path>
              <ellipse cx="60" cy="0" rx="60" ry="12" fill="#1E293B" stroke="#10B981" strokeWidth="1" />
              <text x="60" y="24" fill="#34D399" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Gold Layer</text>
              <text x="60" y="35" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" textAnchor="middle" opacity="0.8">Curated Analytics</text>
            </g>

            {/* Silver Layer: Cleansed ETL (Middle - Illuminates 2nd in sequence) */}
            <g transform="translate(445, 142)">
              <path d="M 0 0 V 42 C 0 54, 120 54, 120 42 V 0 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
              <path d="M 0 0 V 42 C 0 54, 120 54, 120 42 V 0 Z" fill="#38BDF8" fillOpacity="0.12">
                <animate attributeName="opacity" values="0.2;0.2;1;0.2;0.2" keyTimes="0;0.3;0.5;0.7;1" dur="6s" repeatCount="indefinite" />
              </path>
              <ellipse cx="60" cy="0" rx="60" ry="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
              <text x="60" y="24" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Silver Layer</text>
              <text x="60" y="35" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" textAnchor="middle" opacity="0.8">Cleansed ETL</text>
            </g>

            {/* Bronze Layer: Raw Ingress (Bottom - Illuminates 1st in sequence) */}
            <g transform="translate(445, 184)">
              <path d="M 0 0 V 42 C 0 54, 120 54, 120 42 V 0 Z" fill="#0F172A" stroke="#D97706" strokeWidth="1.5" />
              <path d="M 0 0 V 42 C 0 54, 120 54, 120 42 V 0 Z" fill="#F59E0B" fillOpacity="0.12">
                <animate attributeName="opacity" values="0.2;1;0.2;0.2;0.2" keyTimes="0;0.2;0.4;0.7;1" dur="6s" repeatCount="indefinite" />
              </path>
              <ellipse cx="60" cy="0" rx="60" ry="12" fill="#1E293B" stroke="#D97706" strokeWidth="1" />
              <text x="60" y="24" fill="#F59E0B" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Bronze Layer</text>
              <text x="60" y="35" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" textAnchor="middle" opacity="0.8">Raw Ingress</text>
            </g>

            {/* Locked Delta Lake Labels directly below storage stack */}
            <text x="505" y="284" fill="#FFFFFF" fontSize="10.5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">DELTA LAKEHOUSE</text>
            <text x="505" y="297" fill="#10B981" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.75">ACID Parquet Storage</text>
          </g>

          {/* 4. Enterprise Big Data Metric Cards (Shared Horizontal Baseline at y=390) */}
          <g>
            {/* Metric 1: Throughput (Aligned with Left Column X=95, Y=390) */}
            <g transform="translate(95, 390)">
              <rect x="-54" y="-13" width="108" height="26" rx="7" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#bd-glow-blue)" opacity="0.95" />
              <text x="0" y="4" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">10M+ Events / sec</text>
            </g>

            {/* Metric 2: Compute (Aligned with Center Column X=300, Y=390) */}
            <g transform="translate(300, 390)">
              <rect x="-54" y="-13" width="108" height="26" rx="7" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#bd-glow-cyan)" opacity="0.95" />
              <text x="0" y="4" fill="#00F2FE" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Distributed Compute</text>
            </g>

            {/* Metric 3: Scale (Aligned with Right Column X=505, Y=390) */}
            <g transform="translate(505, 390)">
              <rect x="-58" y="-13" width="116" height="26" rx="7" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" filter="url(#bd-glow-green)" opacity="0.95" />
              <text x="0" y="4" fill="#34D399" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Petabyte Scale Lake</text>
            </g>
          </g>
        </svg>
      );
  }
}
