"use client";

import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "@/data/portfolio";
import { BlurFade } from "@/components/BlurFade";
import { SpotlightCard } from "@/components/SpotlightCard";

function TimelineIcon({ type }: { type: ExperienceItem["type"] }) {
  if (type === "Magang Industri") {
    return <Briefcase className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />;
  }
  if (type === "Akademik") {
    return (
      <GraduationCap className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />
    );
  }
  return <Sparkles className="h-3.5 w-3.5 text-zinc-300" aria-hidden="true" />;
}

export function ExperienceTimeline() {
  return (
    <section
      id="pengalaman"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
    >
      <BlurFade inView>
        <span className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
          Pengalaman &amp; Perjalanan
        </span>
        <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
          Timeline Pengalaman
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
          Rekam jejak magang industri, riset tugas akhir, dan pengembangan proyek
          mandiri.
        </p>
      </BlurFade>

      <div className="relative mt-12 pl-6 sm:pl-8">
        <div
          className="absolute top-2 bottom-2 left-2.5 w-px bg-white/[0.08] sm:left-3.5"
          aria-hidden="true"
        />

        <div className="space-y-4">
          {EXPERIENCES.map((exp, idx) => (
            <BlurFade key={exp.id} inView delay={idx * 0.06}>
              <div className="relative">
                <div
                  className={`absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[26px] ${
                    exp.current
                      ? "border-white/40 bg-[#111113]"
                      : "border-white/[0.12] bg-[#09090B]"
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      exp.current ? "bg-[#FAFAFA]" : "bg-zinc-600"
                    }`}
                  />
                </div>

                <SpotlightCard className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#09090B] px-3 py-1 font-mono text-[12px] text-zinc-300">
                      <TimelineIcon type={exp.type} />
                      {exp.type}
                    </div>
                    <span className="font-mono text-[12px] text-zinc-400">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                    {exp.title}
                  </h3>
                  <p className="mt-1 font-mono text-[12px] text-zinc-400">
                    {exp.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {exp.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/[0.08] pt-4">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-400"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
