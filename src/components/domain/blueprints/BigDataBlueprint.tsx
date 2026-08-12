import { memo } from "react";

const BigDataBlueprint = memo(function BigDataBlueprint() {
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
});

export default BigDataBlueprint;
