"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Layers, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { BlurFade } from "@/components/BlurFade";
import { SpotlightCard } from "@/components/SpotlightCard";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Copy: Staggered Blur-Fade (0.07s increments) */}
        <div className="flex flex-col items-start lg:col-span-7">
          <BlurFade delay={0}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111113] px-3.5 py-1.5 font-mono text-[12px] text-zinc-300">
              <span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              {PROFILE.availability}
            </div>
          </BlurFade>

          <BlurFade delay={0.07}>
            <h1 className="mt-7 text-4xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              {PROFILE.name}
              <span className="mt-2 block bg-gradient-to-b from-zinc-200 to-zinc-500 bg-clip-text text-2xl font-medium tracking-[-0.03em] text-transparent sm:text-3xl lg:text-4xl">
                {PROFILE.tagline}
              </span>
            </h1>
          </BlurFade>

          <BlurFade delay={0.14}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.bio}
            </p>
          </BlurFade>

          <BlurFade delay={0.21}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#proyek"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#FAFAFA] px-6 py-3 text-sm font-semibold text-[#09090B] transition-colors hover:bg-zinc-200"
              >
                Lihat Proyek
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </motion.a>
              <motion.a
                href="#kontak"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111113] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.18] hover:text-[#FAFAFA]"
              >
                Hubungi Saya
              </motion.a>
            </div>
          </BlurFade>
        </div>

        {/* Right Column: Clean Photo Frame + 2 Spotlight Bento Cards */}
        <BlurFade
          delay={0.28}
          className="mx-auto flex w-full max-w-sm flex-col gap-3 lg:col-span-5 lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113] p-2">
            <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-xl bg-[#09090B]">
              <Image
                src={PROFILE.heroPhotoUrl}
                alt={`Foto ${PROFILE.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 384px, 440px"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <SpotlightCard className="p-4">
              <div className="flex items-center gap-2 font-mono text-[12px] text-zinc-500">
                <MapPin className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                Location
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                {PROFILE.location}
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-4">
              <div className="flex items-center gap-2 font-mono text-[12px] text-zinc-500">
                <Layers className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                Core Stack
              </div>
              <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]">
                Next.js · FastAPI · PG
              </p>
            </SpotlightCard>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
