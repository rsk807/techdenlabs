import React from "react";
import {
  Cloud,
  GitBranch,
  ShieldAlert,
  HardDrive,
  Brain,
  Network,
  Database,
  Cpu,
  Layers,
} from "lucide-react";

export function renderDomainIcon(iconName: string, className: string = "w-8 h-8 text-accent-sky") {
  switch (iconName) {
    case "Cloud":
      return <Cloud className={className} />;
    case "GitBranch":
      return <GitBranch className={className} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} />;
    case "HardDrive":
      return <HardDrive className={className} />;
    case "Brain":
      return <Brain className={className} />;
    case "Network":
      return <Network className={className} />;
    case "Database":
      return <Database className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Layers":
      return <Layers className={className} />;
    default:
      return <Cloud className={className} />;
  }
}
