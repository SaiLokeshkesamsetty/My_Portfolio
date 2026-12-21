import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeModal } from './components/ResumeModal';
import { ScrollDivider, ScrollProgressHUD } from './components/ScrollProgressHUD';
import { Skills } from './components/Skills';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [hasPdfAsset, setHasPdfAsset] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(PROFILE.resumePdfPath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') ?? '';
        setHasPdfAsset(res.ok && contentType.includes('application/pdf'));
      })
      .catch(() => {
        if (active) setHasPdfAsset(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDownloadResume = () => {
    if (hasPdfAsset) {
      const link = document.createElement('a');
      link.href = PROFILE.resumePdfPath;
      link.download = 'Kesamsetty_Sai_Lokesh_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setResumeModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#100D17] text-[#FFF1EB]">
        {/* Matte Obsidian Film Grain & Ultra-Subtle Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-obsidian-grain opacity-90 print:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-60 print:hidden"
        />

        {/* Animated Midnight, Sunset Coral & Soft Orchid Ambient Auroras */}
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none fixed -top-44 left-1/2 h-[560px] w-[1080px] -translate-x-1/2 rounded-full opacity-75 blur-[140px] print:hidden"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,128,102,0.16) 0%, rgba(192,132,252,0.11) 44%, transparent 74%)',
          }}
        />
        <div
          aria-hidden="true"
          className="animate-aurora-alt pointer-events-none fixed top-1/3 -left-52 h-[420px] w-[420px] rounded-full bg-[#C084FC]/[0.08] blur-[130px] print:hidden"
        />
        <div
          aria-hidden="true"
          className="animate-aurora pointer-events-none fixed bottom-1/4 -right-52 h-[420px] w-[420px] rounded-full bg-[#FF8066]/[0.085] blur-[130px] print:hidden"
        />

        <CustomCursor />
        <ScrollProgressHUD />

        <div className="relative z-10 print:hidden">
          <Navbar onOpenResume={() => setResumeModalOpen(true)} />
          <main>
            <Hero onDownloadResume={handleDownloadResume} />
            <ScrollDivider />
            <About />
            <ScrollDivider />
            <Skills />
            <ScrollDivider />
            <Experience />
            <ScrollDivider />
            <Projects />
            <ScrollDivider />
            <Education />
            <ScrollDivider />
            <Certifications />
            <ScrollDivider />
            <Contact />
          </main>
          <Footer />
        </div>

        <ResumeModal
          open={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
          hasPdfAsset={hasPdfAsset}
        />
      </div>
    </MotionConfig>
  );
}
