"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.4,
  yOffset = 12,
  inView = false,
}: BlurFadeProps) {
  const prefersReduced = useReducedMotion();

  const hidden = prefersReduced
    ? { opacity: 0 }
    : { opacity: 0, y: yOffset, filter: "blur(4px)" };

  const visible = prefersReduced
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: "blur(0px)" };

  const transition = {
    duration: prefersReduced ? 0.15 : duration,
    delay: prefersReduced ? 0 : delay,
    ease: EDITORIAL_EASE,
  };

  if (inView) {
    return (
      <motion.div
        initial={hidden}
        whileInView={visible}
        viewport={{ once: true, margin: "-60px" }}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hidden}
      animate={visible}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
