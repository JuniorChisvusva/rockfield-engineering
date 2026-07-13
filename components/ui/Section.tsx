import React from "react";
import Container from "./Container";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  spacing?: "sm" | "md" | "lg" | "xl";
  background?: "dark" | "darker" | "surface" | "transparent";
  ariaLabel?: string;
}

const spacingClasses = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-20",
  lg: "py-20 sm:py-24",
  xl: "py-24 sm:py-32",
};

const backgroundClasses = {
  dark: "bg-slate-950",
  darker: "bg-[#030712]",
  surface: "bg-slate-900",
  transparent: "bg-transparent",
};

export default function Section({ children, className = "", spacing = "lg", background = "dark", ariaLabel }: SectionProps) {
  return (
    <section className={`text-white ${backgroundClasses[background]} ${spacingClasses[spacing]} ${className}`} aria-label={ariaLabel}>
      <Container>{children}</Container>
    </section>
  );
}
