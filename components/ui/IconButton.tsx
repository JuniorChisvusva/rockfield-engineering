import type { ReactNode } from "react";

interface IconButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  ariaLabel: string;
  ariaExpanded?: boolean;
  variant?: "default" | "primary";
}

export default function IconButton({
  children,
  onClick,
  href,
  className = "",
  ariaLabel,
  ariaExpanded,
  variant = "default",
}: IconButtonProps) {
  const base =
    "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200";
  const variants = {
    default:
      "border-white/10 bg-white/5 text-white hover:border-white/20 hover:bg-white/10",
    primary:
      "border-blue-500/30 bg-blue-600/10 text-blue-400 hover:border-blue-400/50 hover:bg-blue-600/20",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
    >
      {children}
    </button>
  );
}
