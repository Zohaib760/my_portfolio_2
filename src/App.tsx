import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { ProjectModal } from './components/sections/ProjectModal';
import { ResumeSection } from './components/sections/ResumeSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { Toast } from './components/sections/Toast';
import { SectionDivider } from './components/ui/SectionDivider';
import { NAV_ITEMS, PROFILE } from './data/portfolioData';
import type { ProjectItem, SectionId } from './types/portfolio';
import { downloadAtsCvPdf } from './utils/generateAtsCv';

export function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const observedIds = NAV_ITEMS.map((item) => item.id);
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleDownloadCv = useCallback(async () => {
    try {
      showToast('Generating ATS-friendly CV...');
      await downloadAtsCvPdf();
      showToast(`Downloaded ${PROFILE.cvFileName}`);
    } catch (error) {
      console.error('Failed to generate CV PDF:', error);
      showToast('Could not generate CV PDF. Please try again.');
    }
  }, [showToast]);

  return (
    <div className="min-h-screen flex flex-col md:pb-20">
      <Header
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onDownloadCv={handleDownloadCv}
      />

      <main className="flex-1">
        <HeroSection />
        <SectionDivider />

        <AboutSection />
        <SectionDivider />

        <ServicesSection />
        <SectionDivider />

        <PortfolioSection onSelectProject={setSelectedProject} />
        <SectionDivider />

        <SkillsSection />
        <SectionDivider />

        <ResumeSection />
        <SectionDivider />

        <ContactSection />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
