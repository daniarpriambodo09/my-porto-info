"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  onClick,
  spotlightColor = "rgba(255, 255, 255, 0.14)",
}: SpotlightCardProps) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;
  const innerGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.045), transparent 80%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] transition-colors duration-200 hover:border-white/[0.16] ${className}`}
    >
      {!prefersReduced && (
        <>
          <motion.div
            aria-hidden="true"
            style={{ background: borderGlow }}
            className="pointer-events-none absolute -inset-px z-20 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-px"
          />
          <motion.div
            aria-hidden="true"
            style={{ background: innerGlow }}
            className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </>
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
