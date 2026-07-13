"use client";

import { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import Container from "./Container";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "main";
  spacing?: string;
  id?: string;
  ariaLabel?: string;
  variants?: Variants;
  threshold?: number;
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function AnimatedSection({
  children,
  className = "",
  as: Component = "section",
  spacing = "py-20 sm:py-24",
  id,
  ariaLabel,
  variants,
  threshold = 0.1,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px", amount: threshold });

  return (
    <Component
      ref={ref}
      id={id}
      className={`bg-[#030712] text-white ${spacing} ${className}`}
      aria-label={ariaLabel}
    >
      <Container>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={variants || defaultVariants}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </Container>
    </Component>
  );
}
