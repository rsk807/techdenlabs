import { memo } from "react";

const DBMSBlueprint = memo(function DBMSBlueprint() {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[400px] object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.2)]">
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
      <rect width="600" height="400" fill="url(#db-relational-grid)" rx="16" opacity="0.8" />

      {/* Ambient Engine Spotlight */}
      <circle cx="220" cy="190" r="170" fill="#06B6D4" opacity="0.04" filter="blur(65px)" />

      {/* 1. TOP ROW: DATABASE CLUSTER (PRIMARY DATABASE <-> HA REPLICA) */}
      
      {/* Straight Replication Connection Pipe */}
      <line x1="165" y1="75" x2="435" y2="75" stroke="#00F2FE" strokeWidth="1.8" strokeDasharray="5 4" filter="url(#db-glow-cyan)" opacity="0.85" />
      <text x="300" y="68" fill="#00F2FE" fontSize="8" fontFamily="monospace" textAnchor="middle" opacity="0.9">HA WAL Replication</text>

      {/* Replication Data Packet (Primary -> Replica) */}
      <circle r="3" fill="#00F2FE" filter="url(#db-glow-cyan)">
        <animateMotion path="M 165 75 L 435 75" dur="2.4s" repeatCount="indefinite" />
      </circle>

      {/* Primary Database (Left Stack, Center X=110, Y=75) */}
      <g>
        <ellipse cx="110" cy="54" rx="42" ry="12" fill="#1E293B" stroke="#10B981" strokeWidth="1.5" filter="url(#db-glow-green)" />
        <path d="M 68 54 V 96 C 68 106, 152 106, 152 96 V 54 Z" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
        <ellipse cx="110" cy="75" rx="42" ry="10" fill="none" stroke="#34D399" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="140" cy="54" r="3" fill="#10B981" />
        <text x="110" y="73" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">PRIMARY DB</text>
        <text x="110" y="85" fill="#34D399" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Write Master</text>
      </g>

      {/* Read Replica Database (Right Stack, Center X=490, Y=75) */}
      <g>
        <ellipse cx="490" cy="54" rx="42" ry="12" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" filter="url(#db-glow-blue)" />
        <path d="M 448 54 V 96 C 448 106, 532 106, 532 96 V 54 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
        <ellipse cx="490" cy="75" rx="42" ry="10" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="520" cy="54" r="3" fill="#00F2FE" />
        <text x="490" y="73" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">READ REPLICA</text>
        <text x="490" y="85" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" textAnchor="middle">Read Scale</text>
      </g>

      {/* 2. MIDDLE ROW: QUERY PROCESSING HUB & INDEX ENGINE */}

      {/* Connection Pipe (Primary DB -> Query Engine) */}
      <line x1="110" y1="96" x2="220" y2="152" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 3" opacity="0.4" />

      {/* Query Processing Engine Hub (Reduced Size - Center X=220, Center Y=190) */}
      <g>
        <circle cx="220" cy="190" r="38" fill="#0F172A" stroke="#00F2FE" strokeWidth="2" filter="url(#db-glow-cyan)" />
        
        {/* Active Rotating Execution Ring */}
        <circle cx="220" cy="190" r="32" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.5">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="360 220 190"
            to="0 220 190"
            dur="12s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Processing Pulse Kernel */}
        <circle cx="220" cy="190" r="4" fill="none" stroke="#00F2FE" strokeWidth="1.5">
          <animate attributeName="r" values="4;12;4" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0;0.8" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="220" cy="190" r="3" fill="#FFFFFF" filter="url(#db-glow-cyan)" />

        {/* Embedded Engine Labels */}
        <text x="220" y="244" fill="#00F2FE" fontSize="9.5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.05em">QUERY ENGINE</text>
        <text x="220" y="256" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" textAnchor="middle" opacity="0.75">ACID Transactions</text>
      </g>

      {/* Query Pulse Line (Query Engine -> Index Engine -> Back) */}
      <line x1="258" y1="190" x2="380" y2="190" stroke="#00F2FE" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
      <circle r="2.5" fill="#00F2FE" filter="url(#db-glow-cyan)">
        <animateMotion path="M 258 190 L 380 190 L 258 190" dur="2.4s" repeatCount="indefinite" />
      </circle>

      {/* Index Engine Module (Positioned Close Right, Center X=450, Center Y=190) */}
      <g>
        <rect x="380" y="153" width="140" height="74" rx="10" fill="url(#db-card-bg)" stroke="#00F2FE" strokeWidth="1.2" filter="url(#db-glow-cyan)" />
        <text x="450" y="172" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">INDEX ENGINE</text>
        <text x="450" y="184" fill="#00F2FE" fontSize="7.5" fontFamily="monospace" textAnchor="middle">B+ Tree &amp; Hash Index</text>

        {/* Visual B+ Tree Hierarchy */}
        <circle cx="450" cy="196" r="3" fill="#00F2FE" />
        <line x1="450" y1="199" x2="432" y2="211" stroke="#38BDF8" strokeWidth="1" />
        <line x1="450" y1="199" x2="468" y2="211" stroke="#38BDF8" strokeWidth="1" />
        <circle cx="432" cy="213" r="2.5" fill="#38BDF8" />
        <circle cx="468" cy="213" r="2.5" fill="#38BDF8" />
      </g>

      {/* 3. BOTTOM ROW: RELATIONAL DATA MODEL (CHAIN: users -> orders -> products) */}

      {/* FK Relationship Connector 1: users (x=165) -> orders (x=230) */}
      <line x1="165" y1="330" x2="230" y2="330" stroke="#38BDF8" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
      <circle r="2.5" fill="#38BDF8" filter="url(#db-glow-blue)">
        <animateMotion path="M 165 330 L 230 330" dur="2.5s" repeatCount="indefinite" />
      </circle>

      {/* FK Relationship Connector 2: orders (x=370) -> products (x=435) */}
      <line x1="370" y1="330" x2="435" y2="330" stroke="#10B981" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.8" />
      <circle r="2.5" fill="#10B981" filter="url(#db-glow-green)">
        <animateMotion path="M 370 330 L 435 330" dur="2.5s" begin="0.6s" repeatCount="indefinite" />
      </circle>

      {/* Table 1: users (Left Column X=25 -> 165, Center X=95) */}
      <g>
        <rect x="25" y="290" width="140" height="80" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
        <rect x="25" y="290" width="140" height="20" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
        <text x="95" y="304" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">users</text>
        <text x="35" y="322" fill="#FACC15" fontSize="7.5" fontFamily="monospace">🔑 id (PK) INT</text>
        <text x="35" y="334" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace">email VARCHAR</text>
        <text x="35" y="346" fill="#94A3B8" fontSize="7.5" fontFamily="monospace">created_at TS</text>
      </g>

      {/* Table 2: orders (Center Column X=230 -> 370, Center X=300) */}
      <g>
        <rect x="230" y="290" width="140" height="80" rx="8" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" />
        <rect x="230" y="290" width="140" height="20" rx="8" fill="#1E293B" stroke="#00F2FE" strokeWidth="1" />
        <text x="300" y="304" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">orders</text>
        <text x="240" y="322" fill="#FACC15" fontSize="7.5" fontFamily="monospace">🔑 id (PK) INT</text>
        <text x="240" y="334" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">🔗 user_id (FK)</text>
        <text x="240" y="346" fill="#10B981" fontSize="7.5" fontFamily="monospace">🔗 prod_id (FK)</text>
      </g>

      {/* Table 3: products (Right Column X=435 -> 575, Center X=505) */}
      <g>
        <rect x="435" y="290" width="140" height="80" rx="8" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" />
        <rect x="435" y="290" width="140" height="20" rx="8" fill="#1E293B" stroke="#10B981" strokeWidth="1" />
        <text x="505" y="304" fill="#FFFFFF" fontSize="9" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">products</text>
        <text x="445" y="322" fill="#FACC15" fontSize="7.5" fontFamily="monospace">🔑 id (PK) INT</text>
        <text x="445" y="334" fill="#CBD5E1" fontSize="7.5" fontFamily="monospace">name VARCHAR</text>
        <text x="445" y="346" fill="#34D399" fontSize="7.5" fontFamily="monospace">price DECIMAL</text>
      </g>
    </svg>
  );
});

export default DBMSBlueprint;
