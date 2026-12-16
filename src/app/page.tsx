"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ScrollingBands } from "@/components/ScrollingBands";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TreatmentSection } from "@/components/TreatmentSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import type { CareMode } from "@/data/clinic";

export default function HomePage() {
  const [selectedArea, setSelectedArea] = useState<string>("Neck");
  const [selectedMode, setSelectedMode] = useState<CareMode | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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
      <Header />
      <main>
        <HeroSection onBookArea={handleBookArea} />
        <ScrollingBands />
        <AboutSection />
        <ServicesSection onBookService={handleBookService} />
        <TreatmentSection />
        <FaqSection />
        <ContactSection
          selectedArea={selectedArea}
          selectedMode={selectedMode}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>
      <Footer
        privacyOpen={privacyOpen}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onClosePrivacy={() => setPrivacyOpen(false)}
      />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
