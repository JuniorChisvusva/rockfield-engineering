import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  as?: "div" | "article" | "section";
  ariaLabel?: string;
}

export default function Card({ children, className = "", hover = true, glow = false, as: Component = "div", ariaLabel }: CardProps) {
  const base = "rounded-[var(--radius-card)] border border-white/6 bg-[var(--color-surface)] p-6 sm:p-8";
  const interactive = hover ? "premium-card" : "";
  const glowEffect = glow ? "hover:shadow-[0_0_30px_rgba(37,99,235,0.15)]" : "";

  return (
    <Component className={`${base} ${interactive} ${glowEffect} ${className}`} aria-label={ariaLabel}>
      {children}
    </Component>
  );
}
