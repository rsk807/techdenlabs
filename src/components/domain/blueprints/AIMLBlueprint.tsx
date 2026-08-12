import { memo } from 'react';

const AIMLBlueprint = memo(function AIMLBlueprint() {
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
              <rect x="-58" y="-13" width="116" height="26" rx="7" fill="#10B981" strokeWidth="1.2" filter="url(#ai-glow-green)" opacity="0.95" />
              <text x="0" y="4" fill="#34D399" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">Predictive Analytics</text>
            </g>
          </g>
        </svg>
  );
});

export default AIMLBlueprint;
