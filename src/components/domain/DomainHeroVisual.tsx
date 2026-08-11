"use client";

import { motion } from "framer-motion";

interface DomainHeroVisualProps {
  slug: string;
}

export default function DomainHeroVisual({ slug }: DomainHeroVisualProps) {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-[260px] sm:max-w-[320px] lg:max-w-none lg:w-5/12 h-full opacity-20 sm:opacity-30 lg:opacity-40 pointer-events-none z-0 flex items-center justify-center pr-2 lg:pr-10 shrink-0">
      {renderBlueprint(slug)}
    </div>
  );
}

function renderBlueprint(slug: string) {
  switch (slug) {
    // 1. AWS Cloud: Enterprise Cloud Architecture Blueprint (VPC, EC2, S3, RDS, ALB, Hybrid Cloud)
    case "aws-cloud":
    case "aws":
    case "cloud":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* VPC Boundary */}
          <rect x="80" y="70" width="440" height="360" rx="16" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.4" />
          <text x="100" y="95" fill="#38BDF8" fontSize="11" fontFamily="monospace" fontWeight="bold" opacity="0.7">AWS VPC [10.0.0.0/16]</text>

          {/* Elastic Load Balancer (ALB) */}
          <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <circle cx="170" cy="250" r="32" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            <path d="M 155 242 L 185 242 M 170 232 L 185 242 L 170 252" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 155 258 L 185 258 M 170 248 L 185 258 L 170 268" stroke="#2563EB" strokeWidth="1.5" />
            <text x="145" y="295" fill="#94A3B8" fontSize="10" fontFamily="sans-serif">ALB Ingress</text>
          </motion.g>

          {/* EC2 Compute Fleet (Public/Private Subnet) */}
          <motion.g animate={{ y: [0, 4, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
            <rect x="270" y="120" width="90" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="280" y="132" width="24" height="16" rx="3" fill="#2563EB" opacity="0.6" />
            <text x="312" y="145" fill="#FFFFFF" fontSize="10" fontWeight="bold">EC2</text>
            <text x="280" y="168" fill="#94A3B8" fontSize="9" fontFamily="monospace">t3.xlarge</text>

            <rect x="270" y="210" width="90" height="60" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="280" y="222" width="24" height="16" rx="3" fill="#2563EB" opacity="0.6" />
            <text x="312" y="235" fill="#FFFFFF" fontSize="10" fontWeight="bold">EC2</text>
            <text x="280" y="258" fill="#94A3B8" fontSize="9" fontFamily="monospace">Auto-Scale</text>
          </motion.g>

          {/* S3 Storage Buckets (Cylinders) */}
          <g>
            <ellipse cx="440" cy="140" rx="32" ry="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 408 140 V 170 C 408 178, 472 178, 472 170 V 140" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <ellipse cx="440" cy="155" rx="32" ry="10" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" />
            <text x="424" y="162" fill="#38BDF8" fontSize="10" fontWeight="bold">S3 Bucket</text>
          </g>

          {/* RDS Multi-AZ Database (Cylinders) */}
          <g>
            <ellipse cx="440" cy="270" rx="32" ry="12" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M 408 270 V 310 C 408 318, 472 318, 472 310 V 270" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5" />
            <ellipse cx="440" cy="290" rx="32" ry="10" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
            <text x="418" y="296" fill="#FFFFFF" fontSize="10" fontWeight="bold">RDS Aurora</text>
          </g>

          {/* Connecting Cloud Telemetry Arcs */}
          <path d="M 202 250 H 270" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 202 250 C 230 250, 230 150, 270 150" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 360 150 H 408" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M 360 240 C 380 240, 380 290, 408 290" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Hybrid Cloud / Multi-Cloud Satellite Nodes (GCP & Azure) */}
          <circle cx="100" cy="380" r="16" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          <text x="88" y="384" fill="#94A3B8" fontSize="8">GCP</text>
          <circle cx="480" cy="380" r="16" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
          <text x="466" y="384" fill="#94A3B8" fontSize="8">Azure</text>
          <line x1="116" y1="380" x2="160" y2="380" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
          <line x1="464" y1="380" x2="420" y2="380" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
        </svg>
      );

    // 2. DevOps: Enterprise CI/CD Pipeline (Git -> Build -> Test -> Docker -> K8s -> Deploy -> Monitor)
    case "devops":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Continuous Loop Track */}
          <path
            d="M 180 250 C 180 170, 260 170, 300 250 C 340 330, 420 330, 420 250 C 420 170, 340 170, 300 250 C 260 330, 180 330, 180 250 Z"
            stroke="#1E293B"
            strokeWidth="10"
          />
          <motion.path
            d="M 180 250 C 180 170, 260 170, 300 250 C 340 330, 420 330, 420 250 C 420 170, 340 170, 300 250 C 260 330, 180 330, 180 250 Z"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeDasharray="14 14"
            animate={{ strokeDashoffset: -120 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />

          {/* Pipeline Stage Badges & Nodes */}
          {/* Git */}
          <g>
            <circle cx="180" cy="185" r="22" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5" />
            <circle cx="174" cy="180" r="3" fill="#38BDF8" />
            <circle cx="186" cy="180" r="3" fill="#38BDF8" />
            <circle cx="180" cy="192" r="3" fill="#38BDF8" />
            <path d="M 174 180 V 188 A 6 6 0 0 0 180 192 V 180" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="168" y="220" fill="#94A3B8" fontSize="9" fontWeight="bold">GIT</text>
          </g>

          {/* Docker Build */}
          <g>
            <rect x="215" y="130" width="46" height="30" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="221" y="138" width="6" height="5" fill="#38BDF8" />
            <rect x="229" y="138" width="6" height="5" fill="#38BDF8" />
            <rect x="237" y="138" width="6" height="5" fill="#38BDF8" />
            <rect x="229" y="145" width="6" height="5" fill="#38BDF8" />
            <text x="216" y="172" fill="#94A3B8" fontSize="9" fontWeight="bold">DOCKER</text>
          </g>

          {/* Kubernetes Deploy */}
          <g>
            <circle cx="420" cy="185" r="24" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
            {/* Helm Wheel */}
            <circle cx="420" cy="185" r="7" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="420" y1="168" x2="420" y2="202" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="405" y1="177" x2="435" y2="193" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="405" y1="193" x2="435" y2="177" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="412" y="222" fill="#94A3B8" fontSize="9" fontWeight="bold">K8S</text>
          </g>

          {/* Monitoring / Prometheus Telemetry */}
          <g>
            <rect x="335" y="325" width="50" height="32" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5" />
            <path d="M 342 345 L 350 338 L 358 344 L 368 335 L 378 342" stroke="#38BDF8" strokeWidth="1.5" />
            <text x="332" y="370" fill="#94A3B8" fontSize="9" fontWeight="bold">MONITOR</text>
          </g>

          {/* Center Orchestrator Nexus */}
          <circle cx="300" cy="250" r="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="300" cy="250" r="5" fill="#38BDF8" className="animate-pulse" />
        </svg>
      );

    // 3. Cyber Security: Enterprise SOC Defense Architecture (Shield, SIEM, Threat Radar, Telemetry)
    case "cyber-security":
    case "cybersec":
    case "security":
      return (
        <svg viewBox="0 0 600 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[440px] object-contain">
          {/* Concentric SOC Radar Sweep Rings */}
          <circle cx="300" cy="250" r="190" stroke="#2563EB" strokeWidth="1" strokeDasharray="6 8" opacity="0.3" />
          <circle cx="300" cy="250" r="130" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" opacity="0.4" />
          <line x1="300" y1="60" x2="300" y2="440" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
          <line x1="110" y1="250" x2="490" y2="250" stroke="#2563EB" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />

          {/* Central Enterprise Shield Geometry */}
          <motion.g animate={{ scale: [1, 1.015, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}>
            <polygon
              points="300,105 410,160 410,290 300,380 190,290 190,160"
              fill="#0F172A"
              fillOpacity="0.85"
              stroke="#2563EB"
              strokeWidth="2.5"
            />
            <polygon
              points="300,135 385,178 385,275 300,345 215,275 215,178"
              fill="#1E293B"
              fillOpacity="0.6"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            {/* Core Lock Symbol */}
            <rect x="286" y="235" width="28" height="22" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 292 235 V 224 A 8 8 0 0 1 308 224 V 235" stroke="#38BDF8" strokeWidth="2" fill="none" />
            <circle cx="300" cy="245" r="2.5" fill="#38BDF8" />
          </motion.g>

          {/* SOC SIEM Telemetry Dashboard Nodes */}
          <g>
            <rect x="100" y="130" width="80" height="46" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="110" y="148" fill="#38BDF8" fontSize="9" fontWeight="bold">SIEM / Splunk</text>
            <line x1="110" y1="158" x2="160" y2="158" stroke="#2563EB" strokeWidth="2" />
            <line x1="110" y1="165" x2="145" y2="165" stroke="#38BDF8" strokeWidth="2" />
            <line x1="180" y1="153" x2="230" y2="185" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
          </g>

          {/* Threat Hunting / EDR Node */}
          <g>
            <rect x="420" y="130" width="85" height="46" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="430" y="148" fill="#38BDF8" fontSize="9" fontWeight="bold">EDR / Telemetry</text>
            <circle cx="440" cy="162" r="3" fill="#10B981" />
            <text x="448" y="165" fill="#94A3B8" fontSize="8">Active</text>
            <line x1="420" y1="153" x2="370" y2="185" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
          </g>

          {/* Firewall / Network Perimeter */}
          <g>
            <rect x="100" y="325" width="80" height="44" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.2" />
            <text x="110" y="343" fill="#FFFFFF" fontSize="9" fontWeight="bold">Firewall IDS</text>
            <text x="110" y="357" fill="#94A3B8" fontSize="8" fontFamily="monospace">Blocked: 99.8%</text>
            <line x1="180" y1="347" x2="230" y2="310" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" />
          </g>

          {/* Vulnerability Scanning Node */}
          <g>
            <rect x="420" y="325" width="85" height="44" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.2" />
            <text x="430" y="343" fill="#FFFFFF" fontSize="9" fontWeight="bold">VAPT Scanning</text>
            <text x="430" y="357" fill="#94A3B8" fontSize="8" fontFamily="monospace">CVE-2026-OK</text>
            <line x1="420" y1="347" x2="370" y2="310" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 3" />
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
