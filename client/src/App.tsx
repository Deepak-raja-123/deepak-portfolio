import { useCallback, useState } from 'react';
import { AboutSection } from './components/about/AboutSection';
import { ContactSection } from './components/contact/ContactSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { HeroSection } from './components/home/HeroSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { Preloader } from './components/ui/Preloader';
import { ResumeModal } from './components/ui/ResumeModal';
import { PageContainer } from './layouts';

function shouldShowInitialPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [showPreloader, setShowPreloader] = useState(shouldShowInitialPreloader);
  const [heroReady, setHeroReady] = useState(() => !shouldShowInitialPreloader());

  const handlePreloaderComplete = useCallback(() => {
    setShowPreloader(false);
    setHeroReady(true);
  }, []);

  return (
    <>
      <Preloader
        isVisible={showPreloader}
        onComplete={handlePreloaderComplete}
      />

      <PageContainer onOpenResume={() => setIsResumeModalOpen(true)}>
        <HeroSection
          isReady={heroReady}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />
        <ExperienceSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </PageContainer>
    </>
  );
}

export default App;
