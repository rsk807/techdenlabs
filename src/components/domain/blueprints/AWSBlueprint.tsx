import { memo } from 'react';

const AWSBlueprint = memo(function AWSBlueprint() {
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
});

export default AWSBlueprint;
