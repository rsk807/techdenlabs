import { ReactNode } from "react";

interface IconBoxProps {
  children: ReactNode;
  /** sm = 40px, md = 48px, lg = 56px */
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses: Record<NonNullable<IconBoxProps["size"]>, string> = {
  sm: "w-10 h-10 rounded-lg",
  md: "w-12 h-12 rounded-xl",
  lg: "w-14 h-14 rounded-xl",
};

export default function IconBox({
  children,
  size = "md",
  className = "",
}: IconBoxProps) {
  return (
    <div
      className={`${sizeClasses[size]} bg-slate-800/60 flex items-center justify-center border border-white/5 shrink-0 ${className}`}
    >
      {children}
    </div>
  );
}
