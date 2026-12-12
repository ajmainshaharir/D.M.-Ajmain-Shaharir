import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsCredentialsSection } from './components/SkillsCredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { CvModal } from './components/CvModal';
import {
  AmbientAuraBackground,
  ScrollProgressBar,
} from './components/MotionPrimitives';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="page-ambient-bg relative min-h-screen text-slate-900">
        <ScrollProgressBar />
        <AmbientAuraBackground />
        <div className="relative z-10">
          <Navbar />
          <main>
            <HeroSection onOpenCv={() => setCvModalOpen(true)} />
            <ProjectsSection />
            <SkillsCredentialsSection />
            <ExperienceSection />
            <ContactFooter />
          </main>
        </div>
        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
