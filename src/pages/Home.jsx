import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { ExperienceSection } from "../components/ExperienceSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { OpenSourceSection } from "../components/OpenSourceSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { NekoCat } from "../components/NekoCat";

export const Home = () => {

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <NekoCat />
      <Navbar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <OpenSourceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};