import { memo } from 'react';

const DevOpsBlueprint = memo(function DevOpsBlueprint() {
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
});

export default DevOpsBlueprint;
