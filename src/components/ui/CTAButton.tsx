import { ReactNode, MouseEventHandler } from "react";
import Link from "next/link";

interface CTAButtonProps {
  children: ReactNode;
  /** If provided, renders as an anchor (<a>) or Next.js <Link> */
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** primary = liquid-glass-btn (blue); ghost = translucent white */
  variant?: "primary" | "ghost";
  /** When true (and href is set) renders a plain <a> with target=_blank */
  external?: boolean;
  /** Optional trailing icon rendered after children */
  icon?: ReactNode;
  className?: string;
  disabled?: boolean;
  /** sm = compact pill, md = default, lg = large CTA */
  size?: "sm" | "md" | "lg";
}

const sizeClasses: Record<NonNullable<CTAButtonProps["size"]>, string> = {
  sm: "text-xs px-4 py-2",
  md: "text-sm px-6 py-3",
  lg: "text-base px-8 py-4",
};

const variantClasses: Record<NonNullable<CTAButtonProps["variant"]>, string> = {
  primary:
    "liquid-glass-btn text-white shadow-lg shadow-primary-blue/25",
  ghost:
    "bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 border border-white/10 transition-all duration-200",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold active:scale-95 transition-all min-h-[44px] cursor-pointer select-none";

export default function CTAButton({
  children,
  href,
  onClick,
  variant = "primary",
  external = false,
  icon,
  className = "",
  disabled = false,
  size = "md",
}: CTAButtonProps) {
  const combinedClass = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${className}`;

  const content = (
    <>
      {children}
      {icon && <span className="shrink-0">{icon}</span>}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
          aria-disabled={disabled}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass} aria-disabled={disabled}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={combinedClass}
    >
      {content}
    </button>
  );
}
