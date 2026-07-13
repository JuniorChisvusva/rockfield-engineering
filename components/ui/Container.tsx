import React from "react";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "main" | "header" | "footer";
  ariaLabel?: string;
}

export default function Container({ children, className = "", as: Component = "div", ariaLabel }: ContainerProps) {
  return (
    <Component className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`} aria-label={ariaLabel}>
      {children}
    </Component>
  );
}
