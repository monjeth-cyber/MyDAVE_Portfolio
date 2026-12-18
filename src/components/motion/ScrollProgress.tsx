"use client";

import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none motion-reduce:hidden"
      aria-hidden="true"
    >
      <motion.div
        id="scroll-progress-bar"
        className="h-full w-full bg-[var(--accent-signal)] origin-left will-change-transform"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
