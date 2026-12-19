import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TechMarquee } from "@/components/TechMarquee";
import { GitHubActivity } from "@/components/GitHubActivity";
import { ProjectsBento } from "@/components/ProjectsBento";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { PortfolioChatbot } from "@/components/PortfolioChatbot";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#09090B] text-[#FAFAFA]">
      {/* Subtle 1px editorial grid fading smoothly to edges */}
      <div
        className="bg-grid-editorial pointer-events-none fixed inset-0 z-0 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,black_25%,transparent_85%)]"
        aria-hidden="true"
      />
      {/* Subtle monochrome top highlight */}
      <div
        className="pointer-events-none fixed -top-48 left-1/2 z-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-white/[0.035] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <TechMarquee />
          <GitHubActivity />
          <ProjectsBento />
          <ExperienceTimeline />
          <ContactSection />
        </main>
        <Footer />
      </div>

      <PortfolioChatbot />
    </div>
  );
}
