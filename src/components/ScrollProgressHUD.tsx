import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';

interface Chapter {
  id: string;
  index: string;
  label: string;
}

const CHAPTERS: Chapter[] = [
  { id: 'home', index: '00', label: 'Intro' },
  { id: 'about', index: '01', label: 'About' },
  { id: 'skills', index: '02', label: 'Skills' },
  { id: 'experience', index: '03', label: 'Career' },
  { id: 'projects', index: '04', label: 'Work' },
  { id: 'education', index: '05', label: 'Academics' },
  { id: 'certifications', index: '06', label: 'Credentials' },
  { id: 'contact', index: '07', label: 'Contact' },
];

export function ScrollProgressHUD() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const [activeId, setActiveId] = useState('home');
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0, 0.25, 0.5, 0.75] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    /* Floating Right-Edge Editorial Chapter Rail (shown on 2xl+ with full label room) */
    <aside
      aria-label="Section scroll indicator"
      className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 2xl:flex print:hidden"
    >
      <div className="mb-1 rounded-md border border-white/[0.1] bg-[#1B1424]/90 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#FF8066] backdrop-blur-md">
        {String(percent).padStart(2, '0')}%
      </div>

      <nav className="pointer-events-auto flex flex-col items-end gap-2">
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToSection(chapter.id)}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group flex items-center gap-2 py-0.5 text-right cursor-pointer focus:outline-none whitespace-nowrap"
            >
              <span
                className={`whitespace-nowrap rounded-md px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1B1424]/85 text-[#FF8066] opacity-100'
                    : 'text-[#84718B] opacity-0 group-hover:bg-[#1B1424]/85 group-hover:text-[#DECBD9] group-hover:opacity-100'
                }`}
              >
                {chapter.index} {chapter.label}
              </span>
              <span
                className={`block h-[2px] shrink-0 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-7 bg-[#FF8066] shadow-[0_0_10px_rgba(255,128,102,0.75)]'
                    : 'w-2.5 bg-white/25 group-hover:w-5 group-hover:bg-white/60'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export function ScrollDivider() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0.2 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="section-divider origin-center"
      />
    </div>
  );
}
