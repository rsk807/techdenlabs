import { memo } from 'react';

const CyberSecurityBlueprint = memo(function CyberSecurityBlueprint() {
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
});

export default CyberSecurityBlueprint;
