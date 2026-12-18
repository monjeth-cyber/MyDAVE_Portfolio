"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

interface RevealBlockProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly id?: string;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  id,
}: RevealBlockProps) {
  return (
    <motion.div
      id={id}
      className={`reveal-safe ${className}`.trim()}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
