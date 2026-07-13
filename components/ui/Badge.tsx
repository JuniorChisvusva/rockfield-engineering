import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "subtle";
}

export default function Badge({ children, className = "", variant = "default" }: BadgeProps) {
  const base = "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em]";
  const variants = {
    default: "border border-blue-400/30 bg-blue-600/10 text-blue-400 shadow-[0_0_18px_rgba(37,99,235,0.12)]",
    subtle: "border border-white/10 bg-white/5 text-slate-300",
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
