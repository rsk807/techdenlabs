import { memo } from 'react';

const OSBlueprint = memo(function OSBlueprint() {
  return (
    <svg viewBox="0 0 600 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-h-[420px] object-contain drop-shadow-[0_0_25px_rgba(37,99,235,0.2)]">
          <defs>
            {/* OS Glow Filters */}
            <filter id="os-glow-blue" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="os-glow-cyan" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="os-glow-green" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Faint Topology Grid */}
            <pattern id="os-topology-grid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#2563EB" strokeWidth="0.8" opacity="0.04" />
            </pattern>

            <linearGradient id="os-card-bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#0F172A" stopOpacity="0.98" />
            </linearGradient>
          </defs>

          {/* Faint Grid Background */}
          <rect width="600" height="420" fill="url(#os-topology-grid)" rx="16" opacity="0.8" />

          {/* Core Kernel Spotlight Glow */}
          <circle cx="300" cy="210" r="170" fill="#2563EB" opacity="0.04" filter="blur(65px)" />

          {/* CONCENTRIC ARCHITECTURE RINGS (ILLUMINATED LAYERS) */}
          <g>
            {/* Outer Ring: User Space Boundary */}
            <circle cx="300" cy="210" r="165" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="6 6" opacity="0.25">
              <animate attributeName="opacity" values="0.25;0.6;0.25" dur="4.5s" repeatCount="indefinite" />
            </circle>
            <text x="300" y="52" fill="#94A3B8" fontSize="8" fontFamily="monospace" fontWeight="600" textAnchor="middle" letterSpacing="0.05em" opacity="0.5">USER SPACE</text>

            {/* Middle Ring: System Call Interface Boundary */}
            <circle cx="300" cy="210" r="115" fill="none" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.35">
              <animate attributeName="opacity" values="0.35;0.7;0.35" dur="4.5s" begin="1.5s" repeatCount="indefinite" />
            </circle>
            <text x="300" y="103" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" fontWeight="600" textAnchor="middle" letterSpacing="0.05em" opacity="0.6">SYSTEM CALL INTERFACE</text>

            {/* Inner Ring: Kernel Space Boundary */}
            <circle cx="300" cy="210" r="64" fill="none" stroke="#00F2FE" strokeWidth="1.5" opacity="0.5">
              <animate attributeName="opacity" values="0.5;0.9;0.5" dur="4.5s" begin="3s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* MODULE CONCURRENT DATA CHANNELS (Soft Curved Lines with Pulse Particles) */}
          <g stroke="#38BDF8" strokeWidth="1.5" opacity="0.25" fill="none">
            <path d="M 300 210 Q 200 150, 135 100" />  {/* Kernel to CPU Cores */}
            <path d="M 300 210 Q 200 270, 135 320" />  {/* Kernel to Scheduler */}
            <path d="M 300 210 Q 400 150, 465 100" />  {/* Kernel to Memory */}
            <path d="M 300 210 Q 400 270, 465 320" />  {/* Kernel to VFS */}
          </g>

          {/* DATA CHANNEL PULSES (Occasional, subtle data travel) */}
          <circle r="2.5" fill="#38BDF8" filter="url(#os-glow-blue)">
            <animateMotion path="M 300 210 Q 200 150, 135 100" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle r="2.5" fill="#10B981" filter="url(#os-glow-green)">
            <animateMotion path="M 300 210 Q 400 270, 465 320" dur="4.8s" begin="1s" repeatCount="indefinite" />
          </circle>

          {/* 1. TOP-LEFT: CPU CORES */}
          <g>
            <rect x="80" y="65" width="110" height="70" rx="6" fill="url(#os-card-bg)" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="90" y="81" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">CPU CORES</text>

            {/* Alternating Core Activity Indicators */}
            <g transform="translate(90, 88)">
              {/* Core 0 */}
              <rect x="0" y="5" width="42" height="18" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="0.8">
                <animate attributeName="stroke" values="#38BDF8;#1E293B;#38BDF8" dur="3s" repeatCount="indefinite" />
              </rect>
              <text x="21" y="16" fill="#94A3B8" fontSize="7" fontFamily="monospace" textAnchor="middle">CORE 0</text>
              <circle cx="35" cy="14" r="2.5" fill="#38BDF8">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" repeatCount="indefinite" />
              </circle>

              {/* Core 1 */}
              <rect x="48" y="5" width="42" height="18" rx="3" fill="#1E293B" stroke="#10B981" strokeWidth="0.8">
                <animate attributeName="stroke" values="#1E293B;#10B981;#1E293B" dur="3s" repeatCount="indefinite" />
              </rect>
              <text x="69" y="16" fill="#94A3B8" fontSize="7" fontFamily="monospace" textAnchor="middle">CORE 1</text>
              <circle cx="83" cy="14" r="2.5" fill="#10B981">
                <animate attributeName="opacity" values="1;0.3;1" dur="3s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>

          {/* 2. BOTTOM-LEFT: CPU SCHEDULER */}
          <g>
            <rect x="80" y="285" width="110" height="70" rx="6" fill="url(#os-card-bg)" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="90" y="301" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">SCHEDULER</text>

            {/* Ready to Running queue movement */}
            <g transform="translate(90, 312)">
              {/* Ready Area */}
              <text x="0" y="8" fill="#64748B" fontSize="6.5" fontFamily="monospace">READY</text>
              <rect x="0" y="12" width="40" height="16" rx="2.5" fill="#1E293B" stroke="#38BDF8" strokeWidth="0.5" />
              
              {/* Running Slot */}
              <text x="52" y="8" fill="#64748B" fontSize="6.5" fontFamily="monospace">RUNNING</text>
              <rect x="50" y="12" width="40" height="16" rx="2.5" fill="#1E293B" stroke="#10B981" strokeWidth="0.5" />

              {/* Task queue sliding particle (Ready -> Running) */}
              <circle r="3.5" fill="#00F2FE" filter="url(#os-glow-cyan)">
                <animateMotion path="M 12 20 L 70 20 Z" dur="2.5s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>

          {/* 3. TOP-RIGHT: MEMORY MANAGER */}
          <g>
            <rect x="410" y="65" width="110" height="70" rx="6" fill="url(#os-card-bg)" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="420" y="81" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">MEMORY</text>

            {/* Page block state transitions: Alloc (Cyan) -> Active (Green) -> Release (Slate) */}
            <g transform="translate(420, 92)">
              {/* Page 0 */}
              <rect x="0" y="4" width="14" height="10" rx="2" fill="#1E293B">
                <animate attributeName="fill" values="#1E293B;#00F2FE;#10B981;#1E293B" dur="3.8s" repeatCount="indefinite" />
              </rect>
              {/* Page 1 */}
              <rect x="18" y="4" width="14" height="10" rx="2" fill="#1E293B">
                <animate attributeName="fill" values="#00F2FE;#10B981;#1E293B;#00F2FE" dur="3.2s" begin="0.6s" repeatCount="indefinite" />
              </rect>
              {/* Page 2 */}
              <rect x="36" y="4" width="14" height="10" rx="2" fill="#10B981">
                <animate attributeName="fill" values="#10B981;#1E293B;#00F2FE;#10B981" dur="3.5s" begin="1.2s" repeatCount="indefinite" />
              </rect>

              {/* Page 3 */}
              <rect x="0" y="18" width="14" height="10" rx="2" fill="#00F2FE">
                <animate attributeName="fill" values="#00F2FE;#10B981;#1E293B;#00F2FE" dur="4.2s" begin="0.3s" repeatCount="indefinite" />
              </rect>
              {/* Page 4 */}
              <rect x="18" y="18" width="14" height="10" rx="2" fill="#1E293B">
                <animate attributeName="fill" values="#1E293B;#00F2FE;#10B981;#1E293B" dur="3.6s" begin="1.8s" repeatCount="indefinite" />
              </rect>
              {/* Page 5 */}
              <rect x="36" y="18" width="14" height="10" rx="2" fill="#1E293B" />
            </g>
          </g>

          {/* 4. BOTTOM-RIGHT: VFS / INODES */}
          <g>
            <rect x="410" y="285" width="110" height="70" rx="6" fill="url(#os-card-bg)" stroke="#38BDF8" strokeWidth="1.2" />
            <text x="420" y="301" fill="#FFFFFF" fontSize="8.5" fontFamily="sans-serif" fontWeight="bold">VFS / INODES</text>

            {/* Alternating Highlights of active syscalls */}
            <g transform="translate(420, 311)">
              <text x="0" y="8" fill="#64748B" fontSize="7.5" fontFamily="monospace">open()</text>
              <circle cx="48" cy="5" r="2.5" fill="#1E293B">
                <animate attributeName="fill" values="#1E293B;#38BDF8;#1E293B" dur="3.6s" repeatCount="indefinite" />
              </circle>

              <text x="0" y="20" fill="#64748B" fontSize="7.5" fontFamily="monospace">read()</text>
              <circle cx="48" cy="17" r="2.5" fill="#1E293B">
                <animate attributeName="fill" values="#1E293B;#10B981;#1E293B" dur="3.6s" begin="1.2s" repeatCount="indefinite" />
              </circle>

              <text x="0" y="32" fill="#64748B" fontSize="7.5" fontFamily="monospace">write()</text>
              <circle cx="48" cy="29" r="2.5" fill="#1E293B">
                <animate attributeName="fill" values="#1E293B;#00F2FE;#1E293B" dur="3.6s" begin="2.4s" repeatCount="indefinite" />
              </circle>
            </g>
          </g>

          {/* 5. CENTER: STRENGTHENED KERNEL SPACE CORE (15-20% Larger) */}
          <g>
            {/* Outer Slow Pulse/Heartbeat Ring */}
            <circle cx="300" cy="210" r="74" fill="none" stroke="#2563EB" strokeWidth="1.2" opacity="0.3">
              <animate attributeName="r" values="70;78;70" dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.1;0.4;0.1" dur="3.2s" repeatCount="indefinite" />
            </circle>

            {/* Main Kernel Boundary (r=64px) */}
            <circle cx="300" cy="210" r="64" fill="#0F172A" stroke="#2563EB" strokeWidth="2.2" filter="url(#os-glow-blue)">
              <animate attributeName="strokeWidth" values="2.2;3;2.2" dur="3.2s" repeatCount="indefinite" />
            </circle>

            {/* Rotating Inner Ring */}
            <circle cx="300" cy="210" r="54" fill="none" stroke="#00F2FE" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7">
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 300 210"
                to="360 300 210"
                dur="16s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Heartbeat pulse inner ring */}
            <circle cx="300" cy="210" r="42" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

            {/* Dynamic Core Indicator */}
            <circle cx="300" cy="210" r="4.5" fill="none" stroke="#00F2FE" strokeWidth="1.5">
              <animate attributeName="r" values="4.5;14;4.5" dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="3.2s" repeatCount="indefinite" />
            </circle>

            {/* Centered Kernel Label */}
            <text x="300" y="214" fill="#FFFFFF" fontSize="10.5" fontFamily="sans-serif" fontWeight="700" textAnchor="middle" letterSpacing="0.06em">KERNEL</text>
          </g>

          {/* PROCESS FLOW TRAVERSAL - ASSIGNED TO SPECIFIC MODULE PATHS */}
          
          {/* P1 (CPU Path: User -> Kernel -> Scheduler -> CPU Cores -> Kernel) */}
          <g>
            <circle r="6" fill="#0F172A" stroke="#00F2FE" strokeWidth="1.2" filter="url(#os-glow-cyan)">
              <animateMotion path="M 200 60 C 240 100, 260 150, 300 210 C 220 270, 160 290, 135 320 Q 135 210, 135 100 C 190 130, 240 170, 300 210" dur="9.5s" repeatCount="indefinite" />
            </circle>
            <text fill="#00F2FE" fontSize="6.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle" y="2.5">
              P1
              <animateMotion path="M 200 60 C 240 100, 260 150, 300 210 C 220 270, 160 290, 135 320 Q 135 210, 135 100 C 190 130, 240 170, 300 210" dur="9.5s" repeatCount="indefinite" />
            </text>
          </g>

          {/* P2 (Memory Path: User -> Kernel -> Memory Manager -> Kernel) */}
          <g>
            <circle r="6" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" filter="url(#os-glow-green)">
              <animateMotion path="M 400 60 C 360 100, 340 150, 300 210 C 380 150, 420 120, 465 100 C 400 150, 350 180, 300 210" dur="8.2s" repeatCount="indefinite" />
            </circle>
            <text fill="#34D399" fontSize="6.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle" y="2.5">
              P2
              <animateMotion path="M 400 60 C 360 100, 340 150, 300 210 C 380 150, 420 120, 465 100 C 400 150, 350 180, 300 210" dur="8.2s" repeatCount="indefinite" />
            </text>
          </g>

          {/* P3 (VFS Path: User -> Kernel -> VFS/Inodes -> Kernel) */}
          <g>
            <circle r="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" filter="url(#os-glow-blue)">
              <animateMotion path="M 300 35 L 300 130 L 300 210 C 380 270, 420 290, 465 320 C 400 270, 350 240, 300 210" dur="8.8s" repeatCount="indefinite" />
            </circle>
            <text fill="#38BDF8" fontSize="6.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle" y="2.5">
              P3
              <animateMotion path="M 300 35 L 300 130 L 300 210 C 380 270, 420 290, 465 320 C 400 270, 350 240, 300 210" dur="8.8s" repeatCount="indefinite" />
            </text>
          </g>
        </svg>
  );
});

export default OSBlueprint;
