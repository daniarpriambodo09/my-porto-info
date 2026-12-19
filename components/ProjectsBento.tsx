"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  X,
} from "lucide-react";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilter,
  type ProjectItem,
} from "@/data/portfolio";
import { BlurFade } from "@/components/BlurFade";
import { SpotlightCard } from "@/components/SpotlightCard";

export function ProjectsBento() {
  const [filter, setFilter] = useState<ProjectFilter>("semua");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSelected(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  // Selalu utamakan proyek dengan gambar screenshot di baris atas pada setiap filter
  const visibleProjects = PROJECTS.filter(
    (project) => filter === "semua" || project.domain === filter
  ).sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)));

  return (
    <section
      id="proyek"
      className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24"
    >
      <BlurFade inView>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
              Proyek Unggulan
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
              Karya terpilih &amp; studi kasus
            </h2>
            <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
              Mulai dari aplikasi operasional pabrik, sistem RAG enterprise,
              peringatan dini pasar modal, hingga klasifikasi citra berbasis AI.
            </p>
          </div>

          {/* Filter Pills with Framer Motion layoutId */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="inline-flex flex-wrap gap-1 rounded-full border border-white/[0.08] bg-[#111113] p-1"
          >
            {PROJECT_FILTERS.map((item) => {
              const count = PROJECTS.filter(
                (p) => item.id === "semua" || p.domain === item.id
              ).length;
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active ? "text-[#09090B]" : "text-zinc-400 hover:text-[#FAFAFA]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#FAFAFA]"
                    />
                  )}
                  <span className="relative z-10">
                    {item.label}{" "}
                    <span className="ml-1 font-mono text-[11px] opacity-70">
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </BlurFade>

      {/* 3-Column Bento Grid with SpotlightCard */}
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, idx) => {
          const hasLiveUrl = Boolean(project.liveUrl);

          return (
            <BlurFade
              key={project.id}
              inView
              delay={Math.min(idx * 0.05, 0.25)}
              className="h-full"
            >
              <motion.div
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.15 }}
                className="h-full"
              >
                <SpotlightCard
                  onClick={() => setSelected(project)}
                  className="h-full cursor-pointer"
                >
                  {project.image ? (
                    /* Kartu Proyek Bergambar: Hanya Screenshot 16:10 + Baris Tombol Aksi Tipis */
                    <div className="flex h-full flex-col">
                      <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-zinc-900">
                        <Image
                          src={project.image}
                          alt={`Pratinjau ${project.title}`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-top brightness-90 saturate-[0.85] transition-all duration-500 ease-out group-hover:scale-105 group-hover:brightness-100 group-hover:saturate-100"
                        />
                      </div>

                      <div className="flex shrink-0 items-center justify-end gap-2 border-t border-white/[0.08] bg-[#111113] px-3.5 py-2.5">
                        {hasLiveUrl && project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="group/live inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#FAFAFA] px-3 py-1 text-[11px] font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              aria-hidden="true"
                            />
                            Live
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelected(project);
                          }}
                          className="group/btn inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#09090B] px-3 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-white/[0.22] hover:bg-zinc-800/80 hover:text-[#FAFAFA]"
                        >
                          Detail
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Kartu Proyek Tanpa Gambar: Kartu Teks Bersih */
                    <div className="flex h-full flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[12px] text-zinc-500">
                              {project.index}
                            </span>
                            <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                              {project.category}
                            </span>
                            {hasLiveUrl ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                                  aria-hidden="true"
                                />
                                Live
                              </span>
                            ) : project.status ? (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                                <Lock
                                  className="h-2.5 w-2.5 text-zinc-400"
                                  aria-hidden="true"
                                />
                                {project.status}
                              </span>
                            ) : null}
                          </div>
                          <span className="font-mono text-[12px] text-zinc-500">
                            {project.period}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                          {project.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-col gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/[0.08] bg-[#09090B] px-2 py-1 font-mono text-[12px] text-zinc-300"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.tech.length > 4 && (
                            <span className="rounded-md border border-white/[0.08] bg-[#09090B] px-2 py-1 font-mono text-[12px] text-zinc-500">
                              +{project.tech.length - 4}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                          <span className="truncate font-mono text-[12px] text-zinc-500">
                            {project.org}
                          </span>
                          <div className="flex shrink-0 items-center gap-3">
                            {hasLiveUrl && project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="group/live inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                              >
                                Live
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover/live:translate-x-0.5 group-hover/live:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelected(project);
                              }}
                              className="group/btn inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition-colors hover:text-[#FAFAFA]"
                            >
                              Detail
                              <ArrowUpRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              </motion.div>
            </BlurFade>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              key={selected.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="chatbot-scrollbar relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#111113] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12px] text-zinc-500">
                      {selected.index}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                      {selected.category}
                    </span>
                    {selected.liveUrl ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                        Live
                      </span>
                    ) : selected.status ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                        <Lock
                          className="h-2.5 w-2.5 text-zinc-400"
                          aria-hidden="true"
                        />
                        {selected.status}
                      </span>
                    ) : null}
                    <span className="font-mono text-[12px] text-zinc-400">
                      {selected.period}
                    </span>
                  </div>
                  <h3
                    id="modal-project-title"
                    className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA] sm:text-2xl"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-1 font-mono text-[12px] text-zinc-400">
                    {selected.org} · {selected.role}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup detail proyek"
                  className="rounded-full border border-white/[0.08] bg-[#09090B] p-2 text-zinc-400 transition-colors hover:border-white/[0.2] hover:text-[#FAFAFA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {selected.image && (
                <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900">
                  <Image
                    src={selected.image}
                    alt={`Pratinjau ${selected.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selected.summary}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-[12px] uppercase tracking-wider text-zinc-500">
                  Implementasi &amp; Kontribusi
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h4 className="font-mono text-[12px] uppercase tracking-wider text-zinc-500">
                  Teknologi
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {selected.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-[12px] text-zinc-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {selected.liveUrl && (
                <div className="mt-6 flex justify-end border-t border-white/[0.08] pt-5">
                  <motion.a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#FAFAFA] px-5 py-2.5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
                  >
                    Kunjungi Aplikasi ({selected.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")})
                    <ExternalLink
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
