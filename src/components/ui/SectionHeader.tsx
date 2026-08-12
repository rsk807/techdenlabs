"use client";

interface SectionHeaderProps {
  /** Small uppercase label above the main heading, e.g. "Training Curriculums" */
  eyebrow?: string;
  /** Main heading text */
  heading: string;
  /** Optional description paragraph rendered below the heading */
  subtext?: string;
  /** Text / content alignment. Left used in About & Success; center used in Domains, Contact, Leadership. */
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  heading,
  subtext,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  return (
    <div
      className={`${
        align === "center" ? "text-center max-w-3xl mx-auto" : ""
      } mb-12 ${className}`}
    >
      {eyebrow && (
        <h2 className="font-display text-base font-semibold text-accent-sky uppercase tracking-wider mb-2">
          {eyebrow}
        </h2>
      )}

      <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {heading}
      </h3>

      {subtext && (
        <p
          className={`mt-4 text-slate-400 text-base sm:text-lg leading-relaxed ${
            align === "center" ? "" : "max-w-2xl"
          }`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
