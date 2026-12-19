"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "@/data/portfolio";
import { BlurFade } from "@/components/BlurFade";

interface TrailMilestone {
  experience: ExperienceItem;
  shortPeriod: string;
  shortLabel: string;
  bigYear: string;
  // Koordinat node pada SVG viewBox "0 0 1000 220"
  x: number;
  y: number;
  // Estimasi progres panjang kurva (0..1) hingga tepat di titik node
  pathFraction: number;
}

const CHRONOLOGICAL_ORDER = [
  "academic-2025",
  "pt-jai-intern",
  "beyond-ai-thesis",
  "personal-2026",
] as const;

const NODE_META: Record<
  string,
  {
    shortPeriod: string;
    shortLabel: string;
    bigYear: string;
    x: number;
    y: number;
    pathFraction: number;
  }
> = {
  "academic-2025": {
    shortPeriod: "2025",
    shortLabel: "Data Science & GIS",
    bigYear: "2025",
    x: 110,
    y: 148,
    pathFraction: 0.08,
  },
  "pt-jai-intern": {
    shortPeriod: "Jan – Jun 2026",
    shortLabel: "Magang PT JAI",
    bigYear: "2026",
    x: 370,
    y: 62,
    pathFraction: 0.38,
  },
  "beyond-ai-thesis": {
    shortPeriod: "2026",
    shortLabel: "Beyond AI (Skripsi)",
    bigYear: "2026",
    x: 630,
    y: 158,
    pathFraction: 0.69,
  },
  "personal-2026": {
    shortPeriod: "Sep 2026 – Kini",
    shortLabel: "Trading Bot & Culturace",
    bigYear: "2026+",
    x: 890,
    y: 68,
    pathFraction: 1,
  },
};

// Kurva S-curve halus melewati keempat titik milestone:
// (35, 168) -> (110, 148) -> (370, 62) -> (630, 158) -> (890, 68) -> (965, 58)
const TRAIL_PATH_D =
  "M 35 168 C 70 162, 85 154, 110 148 C 205 124, 275 62, 370 62 C 465 62, 535 158, 630 158 C 725 158, 795 92, 890 68 C 925 60, 945 58, 965 58";

// Kurva mini elevation profile untuk indikator bawah
const ELEVATION_PATH_D =
  "M 0 38 C 24 36, 40 28, 65 26 C 95 24, 112 12, 145 14 C 175 16, 192 28, 225 22 C 252 17, 270 6, 300 6";
const ELEVATION_AREA_D = `${ELEVATION_PATH_D} L 300 44 L 0 44 Z`;

export function ExperienceTimeline() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(1);

  const milestones: TrailMilestone[] = useMemo(() => {
    const byId = new Map(EXPERIENCES.map((item) => [item.id, item]));
    return CHRONOLOGICAL_ORDER.map((id) => {
      const exp = byId.get(id);
      if (!exp) return null;
      const meta = NODE_META[id];
      return {
        experience: exp,
        ...meta,
      };
    }).filter((item): item is TrailMilestone => item !== null);
  }, []);

  const active = milestones[activeIndex] ?? milestones[0];
  const totalSteps = milestones.length;
  const progressRatio = (activeIndex + 1) / totalSteps;

  function goPrev() {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }

  function goNext() {
    setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }

  if (!active) return null;

  return (
    <section
      id="pengalaman"
      className="relative mx-auto w-full max-w-6xl scroll-mt-28 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Subtle Monochrome Topographic Contour Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      >
        <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
          <path d="M-80 120 C 180 40, 380 220, 640 130 C 880 45, 1040 170, 1280 95" />
          <path d="M-80 175 C 200 95, 400 270, 660 185 C 900 105, 1060 220, 1280 155" />
          <path d="M-80 235 C 210 155, 420 330, 680 245 C 920 165, 1080 275, 1280 215" />
          <path d="M-80 305 C 230 225, 440 395, 700 315 C 930 240, 1100 335, 1280 280" />
          <path d="M-80 385 C 250 310, 460 465, 720 385 C 950 315, 1110 405, 1280 355" />
          <path d="M-80 470 C 270 395, 480 540, 740 465 C 970 395, 1120 480, 1280 435" />
          <ellipse cx="930" cy="170" rx="210" ry="95" />
          <ellipse cx="930" cy="170" rx="145" ry="62" />
          <ellipse cx="260" cy="480" rx="240" ry="105" />
        </g>
      </svg>

      <div className="relative z-10">
        {/* Editorial Section Header */}
        <BlurFade inView>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
                Pengalaman &amp; Perjalanan
              </span>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
                Timeline Pengalaman
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Rekam jejak dari proyek analitik kampus, magang industri pabrik,
              riset skripsi AI, hingga pengembangan produk mandiri.
            </p>
          </div>
        </BlurFade>

        {/* Desktop Interactive SVG S-Curve Trail (md and up) */}
        <div className="mt-10 hidden md:block">
          <div className="relative">
            <svg
              viewBox="0 0 1000 220"
              fill="none"
              className="h-[220px] w-full overflow-visible"
              aria-label="Jalur milestone perjalanan pengalaman"
            >
              {/* Base dashed trail */}
              <path
                d={TRAIL_PATH_D}
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1.75"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />

              {/* Active animated progress line */}
              <motion.path
                d={TRAIL_PATH_D}
                stroke="#34D399"
                strokeWidth="2.25"
                strokeLinecap="round"
                initial={{ pathLength: prefersReduced ? active.pathFraction : 0 }}
                whileInView={{ pathLength: active.pathFraction }}
                animate={{ pathLength: active.pathFraction }}
                viewport={{ once: true }}
                transition={{
                  duration: prefersReduced ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Milestone Nodes */}
              {milestones.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <g
                    key={item.experience.id}
                    transform={`translate(${item.x}, ${item.y})`}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Step ${idx + 1}: ${item.shortPeriod} - ${item.experience.title}`}
                    aria-pressed={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    {/* Invisible generous hit area */}
                    <circle r="24" fill="transparent" />

                    {/* Subtle active halo */}
                    {isSelected && (
                      <motion.circle
                        r="14"
                        fill="rgba(52, 211, 153, 0.14)"
                        stroke="rgba(52, 211, 153, 0.45)"
                        strokeWidth="1"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}

                    {/* Node circle */}
                    <circle
                      r={isSelected ? 6.5 : 5}
                      fill={
                        isSelected
                          ? "#34D399"
                          : isPassed
                            ? "#FAFAFA"
                            : "#09090B"
                      }
                      stroke={
                        isSelected
                          ? "#09090B"
                          : isPassed
                            ? "#34D399"
                            : "rgba(255,255,255,0.35)"
                      }
                      strokeWidth="2"
                    />

                    {/* Period & short label anchored cleanly above or below node */}
                    <text
                      y={item.y > 110 ? 28 : -26}
                      textAnchor="middle"
                      className={`font-mono text-[11px] transition-colors ${
                        isSelected
                          ? "fill-[#34D399] font-medium"
                          : "fill-zinc-500"
                      }`}
                    >
                      {item.shortPeriod}
                    </text>
                    <text
                      y={item.y > 110 ? 44 : -12}
                      textAnchor="middle"
                      className={`text-[12px] font-medium transition-colors ${
                        isSelected ? "fill-[#FAFAFA]" : "fill-zinc-400"
                      }`}
                    >
                      {item.shortLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Mobile Vertical Trail Selector (< md) */}
        <div className="relative mt-8 pl-6 md:hidden">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px border-l border-dashed border-white/20"
          />
          <div className="space-y-2">
            {milestones.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.experience.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#111113] text-[#FAFAFA]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[21px] h-3 w-3 rounded-full border-2 ${
                      isSelected
                        ? "border-[#09090B] bg-[#34D399] ring-4 ring-emerald-400/20"
                        : "border-white/30 bg-[#09090B]"
                    }`}
                  />
                  <div className="min-w-0 pr-3">
                    <div className="font-mono text-[11px] text-zinc-500">
                      {item.shortPeriod}
                    </div>
                    <div className="truncate text-sm font-medium">
                      {item.experience.title}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Focused Detail Card */}
        <div className="mt-6 md:mt-4">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.experience.id}
              initial={
                prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-white/[0.08] bg-[#111113]/95 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-zinc-300">
                    {active.experience.current && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
                        aria-hidden="true"
                      />
                    )}
                    {active.experience.type}
                  </span>
                  <span className="text-zinc-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[12px] text-zinc-400">
                    {active.experience.organization}
                  </span>
                </div>
                <span className="font-mono text-[12px] text-zinc-400">
                  {active.experience.period}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA] sm:text-2xl">
                {active.experience.title}
              </h3>

              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {active.experience.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                {active.experience.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#34D399]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Mini Progress Indicator (Elevation Profile Style) */}
        <div className="mt-6 flex flex-col justify-between gap-5 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <div className="flex items-baseline gap-4">
            <span className="text-3xl font-semibold tracking-[-0.04em] text-[#FAFAFA] sm:text-4xl">
              {active.bigYear}
            </span>
            <div className="flex flex-col">
              <span className="font-mono text-xs text-zinc-400">
                Step {activeIndex + 1} of {totalSteps}
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                {active.experience.period}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-5 sm:justify-end">
            {/* Mini Elevation Area Profile SVG */}
            <div
              className="w-44 sm:w-56"
              aria-label={`Progres perjalanan ${activeIndex + 1} dari ${totalSteps}`}
            >
              <svg
                viewBox="0 0 300 44"
                fill="none"
                className="h-11 w-full overflow-visible"
              >
                <defs>
                  <linearGradient
                    id="trailElevationFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="0.02" />
                  </linearGradient>
                  <clipPath id="trailElevationClip">
                    <motion.rect
                      x="0"
                      y="0"
                      height="44"
                      initial={{ width: 300 * progressRatio }}
                      animate={{ width: 300 * progressRatio }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </clipPath>
                </defs>

                {/* Base muted elevation curve */}
                <path
                  d={ELEVATION_PATH_D}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.25"
                />

                {/* Filled progress area */}
                <g clipPath="url(#trailElevationClip)">
                  <path d={ELEVATION_AREA_D} fill="url(#trailElevationFill)" />
                  <path
                    d={ELEVATION_PATH_D}
                    stroke="#34D399"
                    strokeWidth="1.5"
                  />
                </g>
              </svg>
            </div>

            {/* Step Navigation Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                aria-label="Milestone sebelumnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#111113] text-zinc-300 transition-colors hover:border-white/[0.25] hover:text-[#FAFAFA] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={activeIndex === totalSteps - 1}
                aria-label="Milestone berikutnya"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#111113] text-zinc-300 transition-colors hover:border-white/[0.25] hover:text-[#FAFAFA] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
