"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { AnimationModal, type AnimationModalTarget } from "@/animations/core/AnimationModal";

const GlobalCosmicBackground = dynamic(
  () =>
    import("@/components/background/GlobalCosmicBackground").then(
      (m) => m.GlobalCosmicBackground
    ),
  { ssr: false }
);

export function PortfolioApp() {
  const [animationTarget, setAnimationTarget] = useState<AnimationModalTarget | null>(null);

  return (
    <div className="relative min-h-screen flex flex-col">
      <GlobalCosmicBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ExperienceSection onViewAnimation={setAnimationTarget} />
          <ResearchSection onViewAnimation={setAnimationTarget} />
          <ProjectsSection onViewAnimation={setAnimationTarget} />
          <SkillsSection />
          <EducationSection />
          <AchievementsSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <AnimationModal
        target={animationTarget}
        onClose={() => setAnimationTarget(null)}
      />
    </div>
  );
}
