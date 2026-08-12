import { ReactNode } from "react";

interface TagPillProps {
  children: ReactNode;
  /** default = slate chip; sky = accent-sky chip; emerald = green designation badge */
  variant?: "default" | "sky" | "emerald";
  className?: string;
}

const variantClasses: Record<NonNullable<TagPillProps["variant"]>, string> = {
  default:
    "px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900/40 border border-white/5 text-slate-300",
  sky: "px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-500/10 border border-sky-400/20 text-sky-300",
  emerald:
    "px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/10 border border-emerald-400/20 text-emerald-300",
};

export default function TagPill({
  children,
  variant = "default",
  className = "",
}: TagPillProps) {
  return (
    <span className={`${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
}
