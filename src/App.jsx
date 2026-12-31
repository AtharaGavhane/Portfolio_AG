import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { THEMES, PROFILE, RESEARCH_AND_COPYRIGHT } from './data/portfolio';
import { checkAssetExists } from './utils/assetProbe';
import PreloaderDoor from './components/PreloaderDoor';
import Navbar from './components/Navbar';
import CursorAura from './components/CursorAura';
import ThemeSwitcher from './components/ThemeSwitcher';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FeaturedProjects from './components/FeaturedProjects';
import MoreProjectsSection from './components/MoreProjectsSection';
import SkillsSection from './components/SkillsSection';
import ResearchSection from './components/ResearchSection';
import TimelineSection from './components/TimelineSection';
import AchievementsSection from './components/AchievementsSection';
import ContactSection from './components/ContactSection';
import QuickViewModal from './components/QuickViewModal';
import PdfViewerModal from './components/PdfViewerModal';
import ImageLightboxModal from './components/ImageLightboxModal';
import MockupModal from './components/MockupModal';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load heavy Three.js 3D office for fast initial load
const OfficeScene3D = lazy(() => import('./components/OfficeScene3D'));

export default function App() {
  const [themeId, setThemeId] = useState('electric');
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [certOpen, setCertOpen] = useState(false);
  const [paperOpen, setPaperOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mockupProject, setMockupProject] = useState(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  // Apply theme CSS custom properties globally
  useEffect(() => {
    const root = document.documentElement;
    if (themeId === 'electric') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', themeId);
    }
  }, [themeId]);

  // Subtle GSAP ScrollTrigger depth-reveal on section headings
  useEffect(() => {
    if (!preloaderDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('section > div > div:first-child h2').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [preloaderDone]);

  // Open Resume preview popup AND trigger download if the PDF exists
  const handleOpenResume = async () => {
    setResumeOpen(true);
    const exists = await checkAssetExists(PROFILE.resumePath);
    if (exists) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePath;
      link.download = 'Atharav_Gavhane_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  // Escape key closes active modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setQuickViewOpen(false);
        setCertOpen(false);
        setPaperOpen(false);
        setResumeOpen(false);
        setMockupProject(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--text-main)]">
        {/* Subtle film-grain overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Ambient particles, cursor aura & blurred code snippets */}
        <CursorAura accent={activeTheme.tertiary} />

        {/* Loader + Opening Studio Doors */}
        <PreloaderDoor onComplete={() => setPreloaderDone(true)} />

        {/* Blurred Solid Top Navbar */}
        <Navbar
          onOpenQuickView={() => setQuickViewOpen(true)}
          onOpenResume={handleOpenResume}
        />

        {/* Main Content */}
        <main className="relative z-10">
          <HeroSection
            onOpenQuickView={() => setQuickViewOpen(true)}
            onOpenResume={handleOpenResume}
          />

          <AboutSection />

          <Suspense
            fallback={
              <section id="office" className="py-24 text-center text-sm text-[#9AA8CC]">
                Preparing Interactive 3D Studio...
              </section>
            }
          >
            <OfficeScene3D
              theme={activeTheme}
              onOpenCertificate={() => setCertOpen(true)}
              onOpenPaper={() => setPaperOpen(true)}
            />
          </Suspense>

          <FeaturedProjects onOpenMockup={(p) => setMockupProject(p)} />

          <MoreProjectsSection />

          <SkillsSection />

          <ResearchSection
            onOpenCertificate={() => setCertOpen(true)}
            onOpenPaper={() => setPaperOpen(true)}
          />

          <TimelineSection />

          <AchievementsSection />

          <ContactSection onOpenResume={handleOpenResume} />
        </main>

        {/* Live Color Theme Switcher */}
        <ThemeSwitcher themeId={themeId} onChange={setThemeId} />

        {/* 30-Second HR Quick View Modal */}
        <QuickViewModal
          open={quickViewOpen}
          onClose={() => setQuickViewOpen(false)}
          onOpenCertificate={() => {
            setQuickViewOpen(false);
            setCertOpen(true);
          }}
        />

        {/* IEEE Research Paper Lightbox Preview */}
        <ImageLightboxModal
          open={paperOpen}
          onClose={() => setPaperOpen(false)}
          title={RESEARCH_AND_COPYRIGHT.paper.title}
          subtitle={RESEARCH_AND_COPYRIGHT.paper.venue}
          imageUrl={RESEARCH_AND_COPYRIGHT.paper.image}
          primaryHref={RESEARCH_AND_COPYRIGHT.paper.url}
          primaryLabel={RESEARCH_AND_COPYRIGHT.paper.buttonLabel}
        />

        {/* Public Copyright Certificate Popup Viewer */}
        <PdfViewerModal
          open={certOpen}
          onClose={() => setCertOpen(false)}
          title="Copyright Certificate (Public Copy)"
          subtitle={`${RESEARCH_AND_COPYRIGHT.copyright.authority} · Certificate No. ${RESEARCH_AND_COPYRIGHT.copyright.certNumber}`}
          fileUrl={RESEARCH_AND_COPYRIGHT.copyright.pdfUrl}
          downloadName="copyright_certificate_public.pdf"
          expectedPath="public/assets/copyright_certificate_public.pdf"
        />

        {/* Resume Popup Viewer */}
        <PdfViewerModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          title={`${PROFILE.fullName} — Resume`}
          subtitle={PROFILE.role}
          fileUrl={PROFILE.resumePath}
          downloadName="Atharav_Gavhane_Resume.pdf"
          downloadLabel="Download Resume"
          expectedPath="public/assets/resume.pdf"
        />

        {/* 3D Laptop & Phone Mockup Preview Modal */}
        <MockupModal project={mockupProject} onClose={() => setMockupProject(null)} />
      </div>
    </MotionConfig>
  );
}
