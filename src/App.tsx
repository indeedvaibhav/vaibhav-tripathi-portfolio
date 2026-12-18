import { Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LenisProvider } from '@/context/LenisContext';
import SwarmCursor from '@/components/SwarmCursor';
import { GrainOverlay } from '@/components/GrainOverlay';
import { NavbarEditorial } from '@/components/editorial/NavbarEditorial';
import { ScrollProgress } from '@/components/editorial/ScrollProgress';
import { HeroEditorial } from '@/components/editorial/HeroEditorial';
import { ProjectsEditorial } from '@/components/editorial/ProjectsEditorial';
import { ProcessSkills } from '@/components/editorial/ProcessSkills';
import { EducationEditorial } from '@/components/editorial/EducationEditorial';
import { ExperienceEditorial } from '@/components/editorial/ExperienceEditorial';
import { SportsCertificatesEditorial } from '@/components/editorial/SportsCertificatesEditorial';
import { TechCertificatesEditorial } from '@/components/editorial/TechCertificatesEditorial';
import { HackathonsEditorial } from '@/components/editorial/HackathonsEditorial';
import { ContactEditorial } from '@/components/editorial/ContactEditorial';
import Archive from '@/pages/Archive';
import { useReveal } from '@/components/editorial/Reveal';

function SectionFallback() {
  return (
    <div className="flex min-h-[30vh] items-center justify-center bg-[var(--bg-light)]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
    </div>
  );
}

function EditorialShell({ theme, onThemeToggle }: { theme: 'dark' | 'light'; onThemeToggle: () => void }) {
  const revealRef = useReveal();
  return (
    <div ref={revealRef} className="min-h-screen bg-[var(--bg-light)]">
      <NavbarEditorial theme={theme} onThemeToggle={onThemeToggle} />
      <main>
        <Suspense fallback={<SectionFallback />}><HeroEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><ProjectsEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><ProcessSkills /></Suspense>
        <Suspense fallback={<SectionFallback />}><EducationEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><ExperienceEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><SportsCertificatesEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><TechCertificatesEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><HackathonsEditorial /></Suspense>
        <Suspense fallback={<SectionFallback />}><ContactEditorial /></Suspense>
      </main>
    </div>
  );
}

export default function App() {
  const [visible, setVisible] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#24212A' : '#F1E9DC');
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('portfolio-theme', nextTheme);
    setTheme(nextTheme);
  };
  useEffect(() => {
    if (typeof history !== 'undefined') history.scrollRestoration = 'manual';
  }, []);

  return (
    <SwarmCursor
      count={800}
      size={2.6}
      color={theme === 'dark' ? '#AD92B5' : '#956D53'}
      accentColor={theme === 'dark' ? '#8D7596' : '#78563F'}
      spread={90}
      swirl={0.6}
      speed={1}
      tail={0.5}
      trail={0.6}
      wander={0.5}
      depth={0.7}
      idle="roam"
      clickEffect="burst"
      hideCursor={false}
      intro
      enabled
      lightMode={theme === 'light'}
      dpr={undefined}
      style={{}}
      className="portfolio-swarm"
    >
      <GrainOverlay />
      <ScrollProgress />
      <LenisProvider enabled onReady={() => setVisible(true)}>
        <div className={visible ? 'opacity-100 transition-opacity duration-300' : 'pointer-events-none opacity-0'} aria-hidden={!visible}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<EditorialShell theme={theme} onThemeToggle={toggleTheme} />} />
              <Route path="/archive" element={<Archive theme={theme} onThemeToggle={toggleTheme} />} />
            </Routes>
          </BrowserRouter>
        </div>
      </LenisProvider>
    </SwarmCursor>
  );
}
