import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsCredentialsSection } from './components/SkillsCredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { CvModal } from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div id="top" className="page-ambient-bg min-h-screen text-slate-900">
      <Navbar />
      <main>
        <HeroSection onOpenCv={() => setCvModalOpen(true)} />
        <ProjectsSection />
        <SkillsCredentialsSection />
        <ExperienceSection />
        <ContactFooter />
      </main>
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
