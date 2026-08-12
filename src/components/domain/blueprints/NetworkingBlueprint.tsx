import { memo } from 'react';

const NetworkingBlueprint = memo(function NetworkingBlueprint() {
  return (
    <svg viewBox="0 0 600 410" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[410px] object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.2)]">
          <defs>
            {/* Enterprise Networking Glow Filters */}
            <filter id="cn-glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="cn-glow-blue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="cn-glow-green" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Faint Network Topology Mesh Grid */}
            <pattern id="cn-topology-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38BDF8" strokeWidth="0.8" opacity="0.05" />
            </pattern>

            <linearGradient id="cn-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Faint Network Grid Background */}
          <rect width="600" height="410" fill="url(#cn-topology-grid)" rx="16" opacity="0.8" />

          {/* Ambient Hero Spotlight behind Core Router */}
          <circle cx="215" cy="185" r="180" fill="#06B6D4" opacity="0.05" filter="blur(65px)" />

          {/* 1. TOP LAYER: SIMPLIFIED VLAN SEGMENTS */}
          <g>
            {/* VLAN 10 Segment */}
            <rect x="30" y="35" width="105" height="46" rx="8" fill="url(#cn-card-bg)" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="82" y="55" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">VLAN 10</text>
            <circle cx="62" cy="67" r="2" fill="#38BDF8" />
            <circle cx="82" cy="67" r="2" fill="#38BDF8" />
            <circle cx="102" cy="67" r="2" fill="#38BDF8" />

            {/* VLAN 20 Segment */}
            <rect x="162" y="35" width="105" height="46" rx="8" fill="url(#cn-card-bg)" stroke="#00F2FE" strokeWidth="1.2" />
            <text x="215" y="55" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">VLAN 20</text>
            <circle cx="195" cy="67" r="2" fill="#00F2FE" />
            <circle cx="215" cy="67" r="2" fill="#00F2FE" />
            <circle cx="235" cy="67" r="2" fill="#00F2FE" />

            {/* VLAN 30 Segment */}
            <rect x="295" y="35" width="105" height="46" rx="8" fill="url(#cn-card-bg)" stroke="#10B981" strokeWidth="1.2" />
            <text x="347" y="55" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">VLAN 30</text>
            <circle cx="327" cy="67" r="2" fill="#10B981" />
            <circle cx="347" cy="67" r="2" fill="#10B981" />
            <circle cx="367" cy="67" r="2" fill="#10B981" />
          </g>

          {/* Trunk Cabling Paths (VLANs -> Core Router Hero Node) */}
          <line x1="82" y1="81" x2="215" y2="142" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
          <line x1="215" y1="81" x2="215" y2="142" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
          <line x1="347" y1="81" x2="215" y2="142" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />

          {/* Incoming Packet Flow from VLAN 10 -> Core Router */}
          <circle r="3" fill="#38BDF8" filter="url(#cn-glow-blue)">
            <animateMotion path="M 82 81 L 215 142" dur="1.8s" repeatCount="indefinite" />
          </circle>
          {/* Incoming Packet Flow from VLAN 20 -> Core Router */}
          <circle r="3" fill="#00F2FE" filter="url(#cn-glow-cyan)">
            <animateMotion path="M 215 81 L 215 142" dur="1.8s" begin="0.5s" repeatCount="indefinite" />
          </circle>

          {/* 2. CENTER LAYER: HERO CORE ROUTER NODE (Center X=215, Center Y=185) */}
          <g>
            <circle cx="215" cy="185" r="46" fill="#0F172A" stroke="#00F2FE" strokeWidth="2.2" filter="url(#cn-glow-cyan)" />

            {/* Rotating Routing Engine Ring */}
            <circle cx="215" cy="185" r="38" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="6 4" opacity="0.6">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="360 215 185"
                to="0 215 185"
                dur="12s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Central Route Lookup Energy Pulse */}
            <circle cx="215" cy="185" r="5" fill="none" stroke="#00F2FE" strokeWidth="1.5">
              <animate attributeName="r" values="5;15;5" dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="2.8s" repeatCount="indefinite" />
            </circle>

            {/* Core Router Label (Inside Circle) */}
            <text x="215" y="181" fill="#00F2FE" fontSize="9" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.08em">CORE</text>
            <text x="215" y="194" fill="#00F2FE" fontSize="9" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.08em">ROUTER</text>
          </g>

          {/* Connection Trunk Line (Core Router -> NGFW) */}
          <line x1="215" y1="231" x2="215" y2="275" stroke="#00F2FE" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
          
          {/* Uninspected Packet Flow (Core Router -> NGFW) */}
          <circle r="3" fill="#00F2FE" filter="url(#cn-glow-cyan)">
            <animateMotion path="M 215 231 L 215 275" dur="1.2s" repeatCount="indefinite" />
          </circle>

          {/* 3. SECURITY LAYER: COMPACT NEXT-GEN FIREWALL (NGFW, Center X=215, Center Y=298) */}
          <g>
            <rect x="145" y="275" width="140" height="48" rx="8" fill="url(#cn-card-bg)" stroke="#00F2FE" strokeWidth="1.2" filter="url(#cn-glow-cyan)" />
            <text x="215" y="294" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">NEXT-GEN FIREWALL</text>
            <text x="215" y="306" fill="#00F2FE" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Stateful ACL Inspection</text>

            {/* Firewall Scanning Beam Line */}
            <line x1="155" y1="314" x2="275" y2="314" stroke="#10B981" strokeWidth="1" strokeDasharray="3 3">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
            </line>
          </g>

          {/* Connection Lines from NGFW to Destination Nodes */}
          <line x1="175" y1="323" x2="90" y2="355" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" filter="url(#cn-glow-green)" opacity="0.7" />
          <line x1="215" y1="323" x2="215" y2="355" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" filter="url(#cn-glow-green)" opacity="0.7" />
          <line x1="255" y1="323" x2="340" y2="355" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 3" filter="url(#cn-glow-green)" opacity="0.7" />

          {/* Inspected Green Packets Flowing to Destinations */}
          <circle r="2.5" fill="#10B981" filter="url(#cn-glow-green)">
            <animateMotion path="M 175 323 L 90 355" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle r="2.5" fill="#10B981" filter="url(#cn-glow-green)">
            <animateMotion path="M 215 323 L 215 355" dur="1.8s" begin="0.4s" repeatCount="indefinite" />
          </circle>
          <circle r="2.5" fill="#10B981" filter="url(#cn-glow-green)">
            <animateMotion path="M 255 323 L 340 355" dur="1.8s" begin="0.8s" repeatCount="indefinite" />
          </circle>

          {/* 4. BOTTOM LAYER: MINIMALIST DESTINATION NODES (LAN / DC / WAN) */}
          <g>
            {/* Destination 1: Corporate LAN (X=90, Y=365) */}
            <g transform="translate(90, 365)">
              <circle r="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#cn-glow-blue)" />
              <text y="4" fill="#FFFFFF" fontSize="8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">LAN</text>
            </g>

            {/* Destination 2: Data Center (X=215, Y=365) */}
            <g transform="translate(215, 365)">
              <circle r="14" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#cn-glow-cyan)" />
              <text y="4" fill="#00F2FE" fontSize="8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">DC</text>
            </g>

            {/* Destination 3: Internet WAN (X=340, Y=365) */}
            <g transform="translate(340, 365)">
              <circle r="14" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" filter="url(#cn-glow-green)" />
              <text y="4" fill="#34D399" fontSize="8" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">WAN</text>
            </g>
          </g>

          {/* 5. RIGHT COLUMN: BALANCED VERTICAL OSI 7-LAYER STACK (X=445 -> 575) */}
          <g transform="translate(445, 35)">
            <rect width="130" height="340" rx="10" fill="url(#cn-card-bg)" stroke="#38BDF8" strokeWidth="1.2" opacity="0.9" />
            <text x="65" y="20" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">OSI 7-LAYER MODEL</text>

            {/* Layer 7: Application */}
            <g transform="translate(10, 32)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" opacity="0.8" />
              <text x="10" y="16" fill="#38BDF8" fontSize="8" fontFamily="monospace" fontWeight="bold">L7 Application</text>
              <text x="10" y="28" fill="#94A3B8" fontSize="7" fontFamily="sans-serif">HTTP / DNS / TLS</text>
            </g>

            {/* Layer 6: Presentation */}
            <g transform="translate(10, 74)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
              <text x="10" y="16" fill="#94A3B8" fontSize="8" fontFamily="monospace" fontWeight="bold">L6 Presentation</text>
              <text x="10" y="28" fill="#64748B" fontSize="7" fontFamily="sans-serif">SSL / Encryption</text>
            </g>

            {/* Layer 5: Session */}
            <g transform="translate(10, 116)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
              <text x="10" y="16" fill="#94A3B8" fontSize="8" fontFamily="monospace" fontWeight="bold">L5 Session</text>
              <text x="10" y="28" fill="#64748B" fontSize="7" fontFamily="sans-serif">RPC / Sockets</text>
            </g>

            {/* Layer 4: Transport */}
            <g transform="translate(10, 158)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" />
              <text x="10" y="16" fill="#00F2FE" fontSize="8" fontFamily="monospace" fontWeight="bold">L4 Transport</text>
              <text x="10" y="28" fill="#94A3B8" fontSize="7" fontFamily="sans-serif">TCP / UDP Ports</text>
            </g>

            {/* Layer 3: Network (Glows dynamically in sync with Core Router!) */}
            <g transform="translate(10, 200)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.5" filter="url(#cn-glow-cyan)" />
              <path d="M 0 0 H 110 V 38 H 0 Z" fill="#00F2FE" fillOpacity="0.12">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="2.8s" repeatCount="indefinite" />
              </path>
              <text x="10" y="16" fill="#00F2FE" fontSize="8" fontFamily="monospace" fontWeight="bold">L3 Network</text>
              <text x="10" y="28" fill="#38BDF8" fontSize="7" fontFamily="sans-serif">IP / OSPF Routing</text>
            </g>

            {/* Layer 2: Data Link */}
            <g transform="translate(10, 242)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" />
              <text x="10" y="16" fill="#34D399" fontSize="8" fontFamily="monospace" fontWeight="bold">L2 Data Link</text>
              <text x="10" y="28" fill="#94A3B8" fontSize="7" fontFamily="sans-serif">Ethernet / VLANs</text>
            </g>

            {/* Layer 1: Physical */}
            <g transform="translate(10, 284)">
              <rect width="110" height="38" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" opacity="0.8" />
              <text x="10" y="16" fill="#94A3B8" fontSize="8" fontFamily="monospace" fontWeight="bold">L1 Physical</text>
              <text x="10" y="28" fill="#64748B" fontSize="7" fontFamily="sans-serif">Fiber / Cat6 / Bits</text>
            </g>
          </g>
        </svg>
  );
});

export default NetworkingBlueprint;
