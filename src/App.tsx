import { useEffect, useState } from 'react';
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
  MouseSpotlight,
  ScrollProgressBar,
} from './components/MotionPrimitives';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const handlePointerMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest('.card-accent-glow') as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`);
      card.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`);
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('mousemove', handlePointerMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="page-ambient-bg relative min-h-screen overflow-x-hidden text-[#0B1220] antialiased selection:bg-blue-700 selection:text-white"
      >
        <AmbientAuraBackground />
        <ScrollProgressBar />
        <MouseSpotlight />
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
