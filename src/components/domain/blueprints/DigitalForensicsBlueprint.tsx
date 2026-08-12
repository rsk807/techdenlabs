import { memo } from 'react';

const DigitalForensicsBlueprint = memo(function DigitalForensicsBlueprint() {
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
          <g>
            <animateTransform attributeName="transform" type="translate" values="0 0; 0 -5; 0 0" dur="4s" repeatCount="indefinite" />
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
          </g>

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
});

export default DigitalForensicsBlueprint;
