"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Flame, GitCommit, Trophy } from "lucide-react";
import { BlurFade } from "@/components/BlurFade";
import { SpotlightCard } from "@/components/SpotlightCard";

type ContributionLevel = 0 | 1 | 2 | 3 | 4;

interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

interface ContributionsPayload {
  year: number;
  total: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: {
    date: string;
    count: number;
  };
  contributions: ContributionDay[];
}

const AVAILABLE_YEARS = [2026, 2025, 2024] as const;

const LEVEL_CLASSES: Record<ContributionLevel, string> = {
  0: "bg-white/[0.04]",
  1: "bg-emerald-950/90 border border-emerald-500/20",
  2: "bg-emerald-800/80",
  3: "bg-emerald-600/90",
  4: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.45)]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const TOOLTIP_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatTooltipDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d} ${TOOLTIP_MONTHS[m - 1] ?? ""} ${y}`;
}

function formatShortDate(dateStr: string): string {
  const [, m, d] = dateStr.split("-").map(Number);
  if (!m || !d) return "—";
  return `${d} ${MONTH_NAMES[m - 1] ?? ""}`;
}

export function GitHubActivity() {
  const [year, setYear] = useState<number>(AVAILABLE_YEARS[0]);
  const [cache, setCache] = useState<Record<number, ContributionsPayload>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hovered, setHovered] = useState<{
    day: ContributionDay;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadYear(targetYear: number) {
      if (cache[targetYear]) {
        setIsLoading(false);
        setError(null);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/github/contributions?year=${targetYear}`);
        const json = (await res.json()) as ContributionsPayload & {
          error?: string;
        };

        if (!res.ok || !Array.isArray(json.contributions)) {
          throw new Error(json.error || "Gagal memuat aktivitas GitHub.");
        }

        if (!cancelled) {
          setCache((prev) => ({ ...prev, [targetYear]: json }));
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Tidak dapat memuat data kontribusi GitHub."
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadYear(year);
    return () => {
      cancelled = true;
    };
  }, [year, cache]);

  // Tutup floating tooltip saat halaman di-scroll
  useEffect(() => {
    if (!hovered) return;
    function clearTooltip() {
      setHovered(null);
    }
    window.addEventListener("scroll", clearTooltip, { passive: true });
    return () => window.removeEventListener("scroll", clearTooltip);
  }, [hovered]);

  const activeData = cache[year] ?? null;

  const { weeks, monthLabels } = useMemo(() => {
    if (!activeData || activeData.contributions.length === 0) {
      return {
        weeks: [] as Array<Array<ContributionDay | null>>,
        monthLabels: [] as Array<string | null>,
      };
    }

    const days = activeData.contributions;
    const [fy, fm, fd] = days[0].date.split("-").map(Number);
    const firstWeekday = new Date(Date.UTC(fy, (fm || 1) - 1, fd || 1)).getUTCDay();

    const padded: Array<ContributionDay | null> = [
      ...Array.from({ length: firstWeekday }, () => null),
      ...days,
    ];

    while (padded.length % 7 !== 0) {
      padded.push(null);
    }

    const groupedWeeks: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      groupedWeeks.push(padded.slice(i, i + 7));
    }

    const labels: Array<string | null> = [];
    let lastMonth = -1;
    let lastLabelCol = -10;

    groupedWeeks.forEach((week, colIdx) => {
      const firstValid = week.find((cell) => cell !== null);
      if (!firstValid) {
        labels.push(null);
        return;
      }
      const [, mStr, dStr] = firstValid.date.split("-");
      const monthIdx = Number(mStr) - 1;
      const dayNum = Number(dStr);

      if (
        monthIdx !== lastMonth &&
        dayNum <= 7 &&
        colIdx - lastLabelCol >= 3
      ) {
        labels.push(MONTH_NAMES[monthIdx] ?? null);
        lastMonth = monthIdx;
        lastLabelCol = colIdx;
      } else {
        labels.push(null);
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [activeData]);

  return (
    <section
      id="github-activity"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-8 sm:px-6 sm:py-12"
    >
      <BlurFade inView>
        <SpotlightCard className="p-5 sm:p-7">
          {/* Header & Year Selector */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
                GITHUB ACTIVITY
              </span>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                Konsistensi kode sepanjang tahun
              </h2>
            </div>

            {/* Year Selector Pill Toggle */}
            <div
              role="tablist"
              aria-label="Pilih tahun kontribusi GitHub"
              className="inline-flex self-start rounded-full border border-white/[0.08] bg-[#09090B] p-1 sm:self-auto"
            >
              {AVAILABLE_YEARS.map((itemYear) => {
                const active = year === itemYear;
                return (
                  <button
                    key={itemYear}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setHovered(null);
                      setYear(itemYear);
                    }}
                    className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active
                        ? "text-[#09090B]"
                        : "text-zinc-400 hover:text-[#FAFAFA]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="githubYearPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                      />
                    )}
                    <span className="relative z-10">{itemYear}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mini Bento Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {/* 1. Total Contributions */}
            <div className="rounded-xl border border-white/[0.08] bg-[#09090B]/90 p-4">
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  Total Contributions
                </span>
                <GitCommit className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </div>
              {isLoading && !activeData ? (
                <div className="mt-2.5 h-7 w-24 animate-pulse rounded-md bg-white/[0.06]" />
              ) : (
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    {activeData ? activeData.total.toLocaleString("id-ID") : "—"}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    di {year}
                  </span>
                </div>
              )}
            </div>

            {/* 2. Longest Streak */}
            <div className="rounded-xl border border-white/[0.08] bg-[#09090B]/90 p-4">
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  Longest Streak
                </span>
                <Trophy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </div>
              {isLoading && !activeData ? (
                <div className="mt-2.5 h-7 w-20 animate-pulse rounded-md bg-white/[0.06]" />
              ) : (
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    {activeData ? activeData.longestStreak : "—"}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    hari
                  </span>
                </div>
              )}
            </div>

            {/* 3. Current Streak */}
            <div className="rounded-xl border border-white/[0.08] bg-[#09090B]/90 p-4">
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  Current Streak
                </span>
                <Flame
                  className={`h-3.5 w-3.5 ${
                    activeData && activeData.currentStreak > 0
                      ? "text-emerald-400"
                      : "text-zinc-400"
                  }`}
                  aria-hidden="true"
                />
              </div>
              {isLoading && !activeData ? (
                <div className="mt-2.5 h-7 w-20 animate-pulse rounded-md bg-white/[0.06]" />
              ) : (
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                    {activeData ? activeData.currentStreak : "—"}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    hari
                  </span>
                </div>
              )}
            </div>

            {/* 4. Peak Day */}
            <div className="rounded-xl border border-white/[0.08] bg-[#09090B]/90 p-4">
              <div className="flex items-center justify-between text-zinc-500">
                <span className="font-mono text-[11px] uppercase tracking-wider">
                  Peak Day
                </span>
                <Calendar className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </div>
              {isLoading && !activeData ? (
                <div className="mt-2.5 h-7 w-24 animate-pulse rounded-md bg-white/[0.06]" />
              ) : (
                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-semibold tracking-tight text-[#FAFAFA]">
                      {activeData ? activeData.bestDay.count : "—"}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      commit
                    </span>
                  </div>
                  {activeData && activeData.bestDay.count > 0 && (
                    <span className="font-mono text-[11px] text-zinc-500">
                      {formatShortDate(activeData.bestDay.date)}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Heatmap Container */}
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#09090B]/80 p-4 sm:p-5">
            {error && !activeData ? (
              <div className="flex h-[136px] items-center justify-center text-center font-mono text-xs text-zinc-400">
                {error}
              </div>
            ) : isLoading && !activeData ? (
              /* Dark Minimalist Skeleton (zero layout shift) */
              <div
                aria-label="Memuat grafik kontribusi GitHub"
                className="chatbot-scrollbar overflow-x-auto pb-1"
              >
                <div className="min-w-[740px]">
                  <div className="mb-2 ml-8 flex justify-between pr-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="h-3 w-6 animate-pulse rounded bg-white/[0.05]"
                      />
                    ))}
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="flex flex-col gap-[3px] pt-0.5 pr-1">
                      {Array.from({ length: 7 }).map((_, r) => (
                        <div key={r} className="h-[12px] w-6" />
                      ))}
                    </div>
                    <div className="flex flex-1 justify-between gap-[3px]">
                      {Array.from({ length: 53 }).map((_, c) => (
                        <div key={c} className="flex flex-col gap-[3px]">
                          {Array.from({ length: 7 }).map((__, r) => (
                            <div
                              key={r}
                              className="h-[12px] w-[12px] animate-pulse rounded-[3px] bg-white/[0.04]"
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="chatbot-scrollbar overflow-x-auto pb-1">
                <div className="inline-block min-w-full">
                  {/* Month Labels */}
                  <div className="mb-2 flex items-center gap-[3px] pl-8">
                    {weeks.map((_, colIdx) => (
                      <div
                        key={`month-${year}-${colIdx}`}
                        className="relative h-3.5 w-[12px] shrink-0"
                      >
                        {monthLabels[colIdx] && (
                          <span className="absolute top-0 left-0 font-mono text-[10px] whitespace-nowrap text-zinc-500">
                            {monthLabels[colIdx]}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Weekday Labels + 53x7 Grid */}
                  <div className="flex items-start gap-2">
                    <div
                      aria-hidden="true"
                      className="grid shrink-0 grid-rows-7 gap-[3px] pr-1 font-mono text-[10px] leading-[12px] text-zinc-500"
                    >
                      <span className="h-[12px]" />
                      <span className="h-[12px]">Mon</span>
                      <span className="h-[12px]" />
                      <span className="h-[12px]">Wed</span>
                      <span className="h-[12px]" />
                      <span className="h-[12px]">Fri</span>
                      <span className="h-[12px]" />
                    </div>

                    <motion.div
                      key={year}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.25 }}
                      className="flex gap-[3px]"
                    >
                      {weeks.map((week, colIdx) => (
                        <motion.div
                          key={`week-${year}-${colIdx}`}
                          initial={{ opacity: 0, y: 3 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.22,
                            delay: Math.min(colIdx * 0.006, 0.32),
                            ease: "easeOut",
                          }}
                          className="grid grid-rows-7 gap-[3px]"
                        >
                          {week.map((day, rowIdx) => {
                            if (!day) {
                              return (
                                <span
                                  key={`empty-${colIdx}-${rowIdx}`}
                                  aria-hidden="true"
                                  className="h-[12px] w-[12px] rounded-[3px] opacity-0"
                                />
                              );
                            }

                            const label = `${day.count} ${
                              day.count === 1 ? "contribution" : "contributions"
                            } • ${formatTooltipDate(day.date)}`;

                            return (
                              <button
                                key={day.date}
                                type="button"
                                aria-label={label}
                                onMouseEnter={(e) => {
                                  const rect =
                                    e.currentTarget.getBoundingClientRect();
                                  setHovered({
                                    day,
                                    x: rect.left + rect.width / 2,
                                    y: rect.top,
                                  });
                                }}
                                onMouseLeave={() => setHovered(null)}
                                onFocus={(e) => {
                                  const rect =
                                    e.currentTarget.getBoundingClientRect();
                                  setHovered({
                                    day,
                                    x: rect.left + rect.width / 2,
                                    y: rect.top,
                                  });
                                }}
                                onBlur={() => setHovered(null)}
                                className={`h-[12px] w-[12px] shrink-0 rounded-[3px] transition-transform duration-150 ease-out hover:z-20 hover:scale-125 hover:ring-1 hover:ring-white/40 focus:z-20 focus:scale-125 focus:outline-none ${
                                  LEVEL_CLASSES[day.level]
                                }`}
                              />
                            );
                          })}
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </div>
            )}

            {/* Compact Footer: Profile Link + Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3">
              <a
                href="https://github.com/daniarpriambodo09"
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-[#FAFAFA]"
              >
                github.com/daniarpriambodo09
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <div
                aria-label="Legenda intensitas kontribusi"
                className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500"
              >
                <span>Less</span>
                {([0, 1, 2, 3, 4] as ContributionLevel[]).map((lvl) => (
                  <span
                    key={lvl}
                    aria-hidden="true"
                    className={`h-[11px] w-[11px] rounded-[3px] ${LEVEL_CLASSES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </BlurFade>

      {/* Precision Floating Tooltip (outside overflow-x-auto to prevent clipping) */}
      {hovered && (
        <div
          role="tooltip"
          style={{
            left:
              typeof window !== "undefined"
                ? Math.min(
                    Math.max(hovered.x, 110),
                    window.innerWidth - 110
                  )
                : hovered.x,
            top: hovered.y - 10,
          }}
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-lg border border-white/15 bg-[#09090B]/95 px-2.5 py-1.5 font-mono text-[11px] whitespace-nowrap text-zinc-100 shadow-xl backdrop-blur-md"
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                hovered.day.count > 0 ? "bg-emerald-400" : "bg-zinc-600"
              }`}
            />
            <strong className="font-semibold text-white">
              {hovered.day.count}{" "}
              {hovered.day.count === 1 ? "contribution" : "contributions"}
            </strong>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-300">
              {formatTooltipDate(hovered.day.date)}
            </span>
          </span>
        </div>
      )}
    </section>
  );
}
