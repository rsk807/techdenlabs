import { memo, Suspense, lazy } from "react";

// Lazy load each blueprint — only the current domain's SVG chunk is downloaded on demand
const AWSBlueprint = lazy(() => import("./blueprints/AWSBlueprint"));
const DevOpsBlueprint = lazy(() => import("./blueprints/DevOpsBlueprint"));
const CyberSecurityBlueprint = lazy(() => import("./blueprints/CyberSecurityBlueprint"));
const DigitalForensicsBlueprint = lazy(() => import("./blueprints/DigitalForensicsBlueprint"));
const AIMLBlueprint = lazy(() => import("./blueprints/AIMLBlueprint"));
const BigDataBlueprint = lazy(() => import("./blueprints/BigDataBlueprint"));
const DBMSBlueprint = lazy(() => import("./blueprints/DBMSBlueprint"));
const NetworkingBlueprint = lazy(() => import("./blueprints/NetworkingBlueprint"));
const OSBlueprint = lazy(() => import("./blueprints/OSBlueprint"));

interface DomainHeroVisualProps {
  slug: string;
}

/** Minimal fallback skeleton displayed while the specific blueprint SVG chunk loads */
function BlueprintSkeleton() {
  return (
    <div className="w-full max-w-[260px] sm:max-w-[310px] lg:w-[44%] xl:w-5/12 h-[300px] flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border border-white/10 animate-pulse bg-white/5" />
    </div>
  );
}

const BLUEPRINT_MAP: Record<string, React.ComponentType> = {
  "aws-cloud": AWSBlueprint,
  aws: AWSBlueprint,
  cloud: AWSBlueprint,
  devops: DevOpsBlueprint,
  "cyber-security": CyberSecurityBlueprint,
  cybersec: CyberSecurityBlueprint,
  security: CyberSecurityBlueprint,
  "digital-forensics": DigitalForensicsBlueprint,
  forensics: DigitalForensicsBlueprint,
  "artificial-intelligence": AIMLBlueprint,
  "ai-ml": AIMLBlueprint,
  aiml: AIMLBlueprint,
  "big-data": BigDataBlueprint,
  bigdata: BigDataBlueprint,
  dbms: DBMSBlueprint,
  "computer-networking": NetworkingBlueprint,
  cn: NetworkingBlueprint,
  networking: NetworkingBlueprint,
  "operating-systems": OSBlueprint,
  os: OSBlueprint,
};

const DomainHeroVisual = memo(function DomainHeroVisual({ slug }: DomainHeroVisualProps) {
  const Component = BLUEPRINT_MAP[slug] || OSBlueprint;

  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full max-w-[260px] sm:max-w-[310px] lg:max-w-none lg:w-[44%] xl:w-5/12 h-full opacity-80 sm:opacity-90 lg:opacity-100 pointer-events-none z-0 flex items-center justify-center pr-3 sm:pr-6 lg:pr-8 xl:pr-12 shrink-0 transform scale-[0.91] origin-center lg:origin-right-center gpu-accelerated">
      <Suspense fallback={<BlueprintSkeleton />}>
        <Component />
      </Suspense>
    </div>
  );
});

export default DomainHeroVisual;
