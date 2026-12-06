import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { GitHubHeatmap } from "../components/GitHubHeatmap";
import { ExperienceSection } from "../components/ExperienceSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { OpenSourceSection } from "../components/OpenSourceSection";
import { RecognitionSection } from "../components/RecognitionSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { NekoCat } from "../components/NekoCat";

export const Home = () => {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] overflow-x-hidden">
      <NekoCat />
      <Navbar />
      <main className="sheet">
        <HeroSection />
        <GitHubHeatmap />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <OpenSourceSection />
        <RecognitionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};
