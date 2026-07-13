import type { ReactNode } from "react";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignClasses = align === "center" ? "text-center" : "text-left";

  return (
    <div className={`max-w-3xl ${alignClasses} ${className}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-600/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
        {label}
      </span>
      <h2 className="section-heading mt-5 text-3xl font-semibold sm:text-4xl lg:text-5xl text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-400">{description}</p>
      )}
    </div>
  );
}
