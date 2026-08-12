import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  /** "liquid" uses .liquid-glass-card, "premium" uses .premium-glass-card */
  variant?: "liquid" | "premium";
  /** Whether the card responds to hover (both CSS classes already include :hover styles) */
  hover?: boolean;
  className?: string;
  onClick?: () => void;
  /** Semantic HTML element to render. Defaults to "div". */
  as?: "div" | "article" | "section";
}

export default function GlassCard({
  children,
  variant = "liquid",
  hover = true,
  className = "",
  onClick,
  as: Tag = "div",
}: GlassCardProps) {
  const baseClass =
    variant === "liquid" ? "liquid-glass-card" : "premium-glass-card";

  // When hover is explicitly disabled we layer a no-op pointer-events class
  // so the CSS :hover transitions from globals.css are bypassed via a wrapper style.
  const hoverClass = hover ? "" : "[&:hover]:transform-none [&:hover]:shadow-none";

  return (
    <Tag
      className={`${baseClass} ${hoverClass} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
