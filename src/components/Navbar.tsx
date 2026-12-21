import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronDown,
  Code2,
  Download,
  FolderGit2,
  Home,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { NavGlassCapsule } from './NavGlassCapsule';
import { RobotAssistant } from './RobotAssistant';

interface NavbarProps {
  onOpenResume: () => void;
}

const CAPSULE_ICONS: Record<string, ReactNode> = {
  home: <Home className="h-2.5 w-2.5" />,
  about: <User className="h-2.5 w-2.5" />,
  skills: <Code2 className="h-2.5 w-2.5" />,
  experience: <Briefcase className="h-2.5 w-2.5" />,
  projects: <FolderGit2 className="h-2.5 w-2.5" />,
  certifications: <Award className="h-2.5 w-2.5" />,
  contact: <Mail className="h-2.5 w-2.5" />,
};

export function Navbar({ onOpenResume }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsMenuOpen, setProjectsMenuOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = Array.from(new Set([...NAV_LINKS.map((item) => item.id), 'education']));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProjectsMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProjectsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3.5 sm:px-6 lg:px-8">
      {/* Sunset Coral → Soft Orchid reading progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#FF8066] via-[#C084FC] to-[#FF8066]"
        style={{
          scaleX: prefersReducedMotion ? scrollYProgress : scaleX,
          boxShadow: '0 0 12px rgba(255, 128, 102, 0.55)',
        }}
      />

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 sm:gap-3.5"
      >
        {/* Independent Floating Brand Glass Capsule */}
        <motion.a
          href="#home"
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
          className={`group inline-flex shrink-0 items-center gap-2.5 rounded-full border px-3 py-1.5 backdrop-blur-2xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C77B] ${scrolled
            ? 'border-white/[0.12] bg-[#0E0E13]/85 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.1)]'
            : 'border-white/[0.09] bg-[#0E0E13]/70 shadow-[0_10px_26px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]'
            } hover:border-[#E5C77B]/45`}
          aria-label="KSL — Back to Home"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-gradient-to-b from-[#23232A] to-[#111115] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#E5C77B]/50">
            <span className="font-display text-[11px] font-bold tracking-wider text-[#F4F4F5]">
              {PROFILE.initials}
            </span>
          </span>
          <span className="hidden sm:flex flex-col pr-1.5">
            <span className="font-display text-xs font-semibold tracking-tight text-[#F4F4F5]">
              Sai Lokesh
            </span>
            <span className="font-mono text-[9.5px] tracking-wider text-[#9CA3AF]">
              FULL-STACK · CLOUD
            </span>
          </span>
        </motion.a>

        {/* Independent Floating 3D Glass Navigation Capsules (Desktop) */}
        <ul className="hidden lg:flex items-center justify-center gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            const icon = CAPSULE_ICONS[item.id] ?? <Home className="h-2.5 w-2.5" />;

            if (item.id === 'projects') {
              return (
                <li
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setProjectsMenuOpen(true)}
                  onMouseLeave={() => setProjectsMenuOpen(false)}
                >
                  <NavGlassCapsule
                    href={item.href}
                    label={item.label}
                    isActive={isActive}
                    icon={icon}
                    onClick={() => {
                      setActiveId(item.id);
                      setProjectsMenuOpen(false);
                    }}
                    trailingAction={
                      <button
                        type="button"
                        onClick={() => setProjectsMenuOpen((prev) => !prev)}
                        aria-expanded={projectsMenuOpen}
                        aria-haspopup="menu"
                        aria-label="Toggle individual projects menu"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[#9CA3AF] transition-colors hover:bg-white/[0.08] hover:text-[#F4F4F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C77B] cursor-pointer"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${projectsMenuOpen ? 'rotate-180 text-[#E5C77B]' : ''
                            }`}
                        />
                      </button>
                    }
                  />

                  <AnimatePresence>
                    {projectsMenuOpen ? (
                      <motion.div
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        role="menu"
                        aria-label="Projects submenu"
                        className="absolute left-1/2 top-full z-40 mt-3 w-80 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/[0.11] bg-[#101014]/95 p-2 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl"
                      >
                        <div className="mb-1 flex items-center justify-between px-3 py-1.5">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-[#E5C77B]">
                            Featured Projects
                          </span>
                          <a
                            href="#projects"
                            onClick={() => {
                              setActiveId('projects');
                              setProjectsMenuOpen(false);
                            }}
                            className="font-mono text-[10px] text-[#9CA3AF] hover:text-[#F4F4F5]"
                          >
                            View All
                          </a>
                        </div>
                        <div className="space-y-1">
                          {PROJECTS.map((proj) => (
                            <a
                              key={proj.id}
                              role="menuitem"
                              href={`#project-${proj.id}`}
                              onClick={() => {
                                setActiveId('projects');
                                setProjectsMenuOpen(false);
                              }}
                              className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/[0.05]"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] text-[#E5C77B]">
                                    {proj.number}
                                  </span>
                                  <span className="truncate text-xs font-semibold text-[#F4F4F5] group-hover:text-white">
                                    {proj.shortTitle}
                                  </span>
                                </div>
                                <p className="truncate pl-5 text-[11px] text-[#9CA3AF]">
                                  {proj.subtitle ?? proj.category}
                                </p>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#71717A] transition-colors group-hover:text-[#E5C77B]" />
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={item.id}>
                <NavGlassCapsule
                  href={item.href}
                  label={item.label}
                  isActive={isActive}
                  icon={icon}
                  onClick={() => setActiveId(item.id)}
                />
              </li>
            );
          })}
        </ul>

        {/* Right Floating Capsules: Resume + Mobile Menu + Interactive 3D Robot */}
        <div className="flex items-center gap-2.5">
          <MagneticButton className="hidden sm:inline-flex" strength={0.2}>
            <motion.button
              type="button"
              onClick={onOpenResume}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              className="btn-platinum inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8066] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </motion.button>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#0E0E13]/80 text-[#F4F4F5] backdrop-blur-xl transition-colors hover:border-[#E5C77B]/50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>

          {/* Interactive 3D Robot Assistant beside the navigation capsules */}
          <RobotAssistant
            activeSection={activeId}
            onNavigate={(id) => setActiveId(id)}
            onOpenResume={onOpenResume}
          />
        </div>
      </nav>

      {/* Mobile Floating Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mx-auto mt-3 max-w-7xl max-h-[80vh] overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#0E0E13]/95 backdrop-blur-2xl p-4 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.95)]"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;

                if (item.id === 'projects') {
                  return (
                    <li key={item.id}>
                      <div className="flex items-center justify-between gap-2">
                        <a
                          href={item.href}
                          onClick={() => {
                            setActiveId(item.id);
                            setMobileOpen(false);
                          }}
                          className={`flex-1 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                            ? 'bg-white/[0.08] text-[#F4F4F5] border border-white/[0.14]'
                            : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-[#F4F4F5]'
                            }`}
                        >
                          {item.label}
                        </a>
                        <button
                          type="button"
                          onClick={() => setMobileProjectsOpen((prev) => !prev)}
                          aria-expanded={mobileProjectsOpen}
                          aria-label="Expand project shortcuts"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-[#9CA3AF] hover:text-[#F4F4F5] cursor-pointer"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${mobileProjectsOpen ? 'rotate-180 text-[#E5C77B]' : ''
                              }`}
                          />
                        </button>
                      </div>
                      {mobileProjectsOpen ? (
                        <ul className="mt-1.5 ml-3 space-y-1 border-l border-white/[0.08] pl-3">
                          {PROJECTS.map((proj) => (
                            <li key={proj.id}>
                              <a
                                href={`#project-${proj.id}`}
                                onClick={() => {
                                  setActiveId('projects');
                                  setMobileOpen(false);
                                }}
                                className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-[#9CA3AF] hover:bg-white/[0.04] hover:text-[#F4F4F5]"
                              >
                                <span>
                                  <span className="mr-2 font-mono text-[#E5C77B]">{proj.number}</span>
                                  {proj.shortTitle}
                                </span>
                                <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                        ? 'bg-white/[0.08] text-[#F4F4F5] border border-white/[0.14]'
                        : 'text-[#9CA3AF] hover:bg-white/[0.04] hover:text-[#F4F4F5]'
                        }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E5C77B]" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="btn-platinum mt-3 flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
