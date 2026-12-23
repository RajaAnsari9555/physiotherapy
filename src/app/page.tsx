"use client";

import { useCallback, useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ScrollingBands } from "@/components/ScrollingBands";
import { AboutSection } from "@/components/AboutSection";
import { NeuroSection } from "@/components/NeuroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ParallaxGallery } from "@/components/ParallaxGallery";
import { TechnologySection } from "@/components/TechnologySection";
import { ConditionsSection } from "@/components/ConditionsSection";
import { ScrollMarquee } from "@/components/ScrollMarquee";
import { TreatmentSection } from "@/components/TreatmentSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CursorFollower, ScrollProgress } from "@/components/PageChrome";
import { useSmoothScroll } from "@/components/SmoothScroll";
import type { CareMode } from "@/data/clinic";

export default function HomePage() {
  const { scrollTo } = useSmoothScroll();
  const [selectedArea, setSelectedArea] = useState<string>("Robotic gait training");
  const [selectedMode, setSelectedMode] = useState<CareMode | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToContact = useCallback(() => scrollTo("contact"), [scrollTo]);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);

  const handleBookArea = (area: string) => {
    setSelectedArea(area);
    scrollToContact();
  };

  const handleBookService = (serviceTitle: string, mode: CareMode) => {
    setSelectedArea(serviceTitle);
    setSelectedMode(mode);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f7f5f0]">
      <ScrollProgress />
      <Header />
      <main>
        <HeroSection onBook={scrollToContact} onScrollNext={() => scrollTo("about")} />
        <ScrollingBands />
        <AboutSection />
        <NeuroSection />
        <ServicesSection onBookService={handleBookService} />
        <ParallaxGallery />
        <TechnologySection />
        <ScrollMarquee />
        <ConditionsSection onBookCondition={handleBookArea} />
        <TreatmentSection />
        <FaqSection />
        <ContactSection
          selectedArea={selectedArea}
          selectedMode={selectedMode}
          onOpenPrivacy={openPrivacy}
        />
      </main>
      <Footer
        privacyOpen={privacyOpen}
        onOpenPrivacy={openPrivacy}
        onClosePrivacy={closePrivacy}
      />
      <CursorFollower />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
