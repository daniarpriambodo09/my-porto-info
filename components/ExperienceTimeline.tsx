"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "@/data/portfolio";
import { BlurFade } from "@/components/BlurFade";

interface TrailMilestone {
  experience: ExperienceItem;
  shortPeriod: string;
  shortLabel: string;
  bigYear: string;
  x: number;
  y: number;
  pathFraction: number;
}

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
    pathFraction: 0,
  },
  "pt-jai-intern": {
    shortPeriod: "Jan – Jun 2026",
    shortLabel: "Magang PT JAI",
    bigYear: "2026",
    x: 370,
    y: 62,
    pathFraction: 0.332,
  },
  "personal-2026": {
    shortPeriod: "Sep 2026 – Kini",
    shortLabel: "Trading Bot & Proyek Mandiri",
    bigYear: "2026+",
    x: 630,
    y: 158,
    pathFraction: 0.668,
  },
  "beyond-ai-thesis": {
    shortPeriod: "2026",
    shortLabel: "Beyond AI (Skripsi)",
    bigYear: "2026",
    x: 890,
    y: 68,
    pathFraction: 1,
  },
};

// Garis dasar putus-putus penuh melintasi seluruh kanvas
const FULL_TRAIL_PATH_D =
  "M 35 168 C 70 162, 85 154, 110 148 C 205 124, 275 62, 370 62 C 465 62, 535 158, 630 158 C 725 158, 795 92, 890 68 C 925 60, 945 58, 965 58";

// Garis progres solid hijau (#34D399) dari titik 1 hingga titik 4
const ACTIVE_PROGRESS_PATH_D =
  "M 110 148 C 205 124, 275 62, 370 62 C 465 62, 535 158, 630 158 C 725 158, 795 92, 890 68";

const BEYOND_AI_FLOW = [
  "Audio",
  "Faster-Whisper",
  "pgvector RAG",
  "Gemini SOAP",
] as const;

export function ExperienceTimeline() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [useFallbackImg, setUseFallbackImg] = useState<Record<string, boolean>>({});

  const milestones: TrailMilestone[] = useMemo(() => {
    return EXPERIENCES.map((exp) => {
      const meta = NODE_META[exp.id];
      if (!meta) return null;
      return {
        experience: exp,
        ...meta,
      };
    }).filter((item): item is TrailMilestone => item !== null);
  }, []);

  const active = milestones[activeIndex] ?? milestones[0];
  const totalSteps = milestones.length;
  const progressPercent = ((activeIndex + 1) / totalSteps) * 100;

  useEffect(() => {
    setUseFallbackImg((prev) => ({ ...prev }));
  }, [activeIndex]);

  function goPrev() {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }

  function goNext() {
    setActiveIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  }

  if (!active) return null;

  const activeImageSrc =
    useFallbackImg[active.experience.id] && active.experience.fallbackImage
      ? active.experience.fallbackImage
      : active.experience.image;

  return (
    <section
      id="pengalaman"
      className="relative mx-auto w-full max-w-6xl scroll-mt-28 overflow-hidden px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Editorial Topographic Contour Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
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
              eksplorasi produk mandiri, hingga riset skripsi AI.
            </p>
          </div>
        </BlurFade>

        {/* Desktop Interactive SVG S-Curve Trail (md and up) */}
        <div className="mt-10 hidden md:block">
          <svg
            viewBox="0 0 1000 220"
            fill="none"
            className="h-[220px] w-full overflow-visible"
            aria-label="Jalur milestone perjalanan pengalaman"
          >
            {/* Base dashed trail */}
            <path
              d={FULL_TRAIL_PATH_D}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.75"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />

            {/* Active green solid line from node 1 to active node */}
            <motion.path
              d={ACTIVE_PROGRESS_PATH_D}
              stroke="#34D399"
              strokeWidth="2.25"
              strokeLinecap="round"
              initial={{ pathLength: prefersReduced ? active.pathFraction : 0 }}
              animate={{ pathLength: active.pathFraction }}
              transition={{
                duration: prefersReduced ? 0 : 0.42,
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
                  className="group/node cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`Step ${idx + 1}: ${item.shortPeriod} - ${item.shortLabel}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                >
                  {/* Generous invisible hit area */}
                  <circle r="26" fill="transparent" />

                  {/* Hover highlight ring on inactive nodes */}
                  {!isSelected && (
                    <circle
                      r="12"
                      fill="rgba(255,255,255,0.06)"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="1"
                      className="opacity-0 transition-opacity duration-200 group-hover/node:opacity-100"
                    />
                  )}

                  {/* Subtle pulsing ping ring on active node */}
                  {isSelected && (
                    <>
                      {!prefersReduced && (
                        <circle
                          r="13"
                          fill="rgba(52, 211, 153, 0.18)"
                          className="animate-ping"
                          style={{ animationDuration: "2.4s" }}
                        />
                      )}
                      <motion.circle
                        r="14"
                        fill="rgba(52, 211, 153, 0.12)"
                        stroke="rgba(52, 211, 153, 0.45)"
                        strokeWidth="1"
                        initial={{ scale: 0.75, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.25 }}
                      />
                    </>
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
                          : "rgba(255,255,255,0.38)"
                    }
                    strokeWidth="2"
                    className="transition-transform duration-200 group-hover/node:scale-110"
                  />

                  {/* Period & short label */}
                  <text
                    y={item.y > 110 ? 28 : -26}
                    textAnchor="middle"
                    className={`font-mono text-[11px] transition-colors ${
                      isSelected
                        ? "fill-[#34D399] font-medium"
                        : "fill-zinc-500 group-hover/node:fill-zinc-300"
                    }`}
                  >
                    {item.shortPeriod}
                  </text>
                  <text
                    y={item.y > 110 ? 44 : -12}
                    textAnchor="middle"
                    className={`text-[12px] font-medium transition-colors ${
                      isSelected
                        ? "fill-[#FAFAFA]"
                        : "fill-zinc-400 group-hover/node:fill-zinc-200"
                    }`}
                  >
                    {item.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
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
                      {item.shortLabel}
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

        {/* Active Milestone Detail Card */}
        <div className="mt-6 md:mt-4">
          <AnimatePresence mode="wait">
            <motion.article
              key={active.experience.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-white/[0.08] bg-[#111113]/95 p-6 sm:p-8"
            >
              <div
                className={
                  activeImageSrc
                    ? "grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8"
                    : ""
                }
              >
                {/* Milestone Image (16:10, subtle obsidian filter, full on hover) */}
                {activeImageSrc && (
                  <div className="lg:col-span-5">
                    <div className="group/img relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#09090B]">
                      <Image
                        src={activeImageSrc}
                        alt={`${active.experience.title} — ${active.experience.organization}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        onError={() => {
                          if (
                            active.experience.fallbackImage &&
                            !useFallbackImg[active.experience.id]
                          ) {
                            setUseFallbackImg((prev) => ({
                              ...prev,
                              [active.experience.id]: true,
                            }));
                          }
                        }}
                        className={`object-cover ${
                          useFallbackImg[active.experience.id]
                            ? "object-top"
                            : active.experience.imagePosition || "object-center"
                        } brightness-90 saturate-[0.88] transition-all duration-300 ease-out group-hover/img:scale-[1.03] group-hover/img:brightness-100 group-hover/img:saturate-100`}
                      />
                    </div>
                  </div>
                )}

                {/* Milestone Details */}
                <div className={activeImageSrc ? "lg:col-span-7" : ""}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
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

                  {/* Clean Text Flow Diagram for Beyond AI (no image, no generic placeholder) */}
                  {!activeImageSrc &&
                    active.experience.id === "beyond-ai-thesis" && (
                      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4 font-mono text-xs text-zinc-300">
                        {BEYOND_AI_FLOW.map((step, i) => (
                          <div key={step} className="flex items-center gap-2">
                            <span className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 text-zinc-200">
                              {step}
                            </span>
                            {i < BEYOND_AI_FLOW.length - 1 && (
                              <span
                                className="text-zinc-500"
                                aria-hidden="true"
                              >
                                →
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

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
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Bottom Progress Bar & Step Navigation */}
        <div className="mt-6">
          <div className="h-px w-full overflow-hidden rounded-full bg-white/[0.08]">
            <motion.div
              className="h-full bg-[#34D399]"
              initial={{ width: `${progressPercent}%` }}
              animate={{ width: `${progressPercent}%` }}
              transition={{
                duration: prefersReduced ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                {active.bigYear}
              </span>
              <span className="font-mono text-xs text-zinc-400">
                Step {activeIndex + 1} / {totalSteps}
              </span>
              <span className="hidden font-mono text-xs text-zinc-500 sm:inline">
                · {active.shortLabel}
              </span>
            </div>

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
