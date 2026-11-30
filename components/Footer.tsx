import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.08] bg-[#09090B]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 font-mono text-[12px] text-zinc-500 sm:flex-row sm:px-6">
        <p>
          © 2026 {PROFILE.name}. Dibangun dengan Next.js, Tailwind CSS &amp;
          Framer Motion.
        </p>
        <div className="flex items-center gap-5">
          <a href="#tech-stack" className="transition-colors hover:text-[#FAFAFA]">
            Tech Stack
          </a>
          <a href="#proyek" className="transition-colors hover:text-[#FAFAFA]">
            Proyek
          </a>
          <a
            href="#pengalaman"
            className="transition-colors hover:text-[#FAFAFA]"
          >
            Pengalaman
          </a>
          <a href="#top" className="transition-colors hover:text-[#FAFAFA]">
            Kembali ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
