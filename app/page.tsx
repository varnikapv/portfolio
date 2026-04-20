"use client";

import { Navbar } from "../src/components/Navbar";
import { Hero } from "../src/components/Hero";
import { ProjectSection } from "../src/components/ProjectSection";
import { SkillsAndExperience } from "../src/components/SkillsAndExperience";
import { ContactSection } from "../src/components/ContactSection";
import { Footer } from "../src/components/Footer";

export default function Page() {
  return (
    <div className="relative selection:bg-brand-fg selection:text-brand-bg bg-brand-bg min-h-screen">
      <div className="noise-overlay" />

      <Navbar />

      <main className="pb-24">
        <Hero />
        <ProjectSection />
        <SkillsAndExperience />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
