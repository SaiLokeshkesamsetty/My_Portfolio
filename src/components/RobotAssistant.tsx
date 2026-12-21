import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Code2,
  Compass,
  FileText,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

interface RobotAssistantProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

interface AssistantNavItem {
  id: string;
  label: string;
  href: string;
  prompt: string;
}

const EXTRA_NAV_ITEMS: AssistantNavItem[] = [
  { id: 'home', label: 'Home', href: '#home', prompt: 'Back to the top showcase' },
  { id: 'about', label: 'About', href: '#about', prompt: 'Learn about Sai Lokesh' },
  { id: 'skills', label: 'Skills', href: '#skills', prompt: 'Inspect technical stack' },
  { id: 'experience', label: 'Experience', href: '#experience', prompt: 'View industry internships' },
  { id: 'projects', label: 'Projects', href: '#projects', prompt: 'Explore featured builds' },
  { id: 'education', label: 'Education', href: '#education', prompt: 'Academic background' },
  {
    id: 'certifications',
    label: 'Certifications',
    href: '#certifications',
    prompt: 'Credentials & achievements',
  },
  { id: 'contact', label: 'Contact', href: '#contact', prompt: 'Get in touch directly' },
];

const SECTION_ICONS: Record<string, typeof Home> = {
  home: Home,
  about: User,
  skills: Code2,
  experience: Briefcase,
  projects: FolderGit2,
  education: GraduationCap,
  certifications: Award,
  contact: Mail,
};

const AMBIENT_MESSAGES = [
  { text: 'Want to explore my projects?', targetId: 'projects' },
  { text: 'Check out my Java & AWS experience!', targetId: 'experience' },
  { text: 'Click me for quick navigation.', targetId: '' },
];

const INACTIVITY_MS = 18000;

export function RobotAssistant({
  activeSection,
  onNavigate,
  onOpenResume,
}: RobotAssistantProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const robotButtonRef = useRef<HTMLButtonElement | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [isWaving, setIsWaving] = useState(true);
  const [isAsleep, setIsAsleep] = useState(false);
  const [pointingTo, setPointingTo] = useState<string | null>(null);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState({ rotateX: 0, rotateY: 0 });

  const inactivityTimerRef = useRef<number | null>(null);
  const pointTimerRef = useRef<number | null>(null);

  const navItems = useMemo(() => {
    const known = new Set(EXTRA_NAV_ITEMS.map((item) => item.id));
    const missingFromData = NAV_LINKS.filter((link) => !known.has(link.id)).map((link) => ({
      id: link.id,
      label: link.label,
      href: link.href,
      prompt: `Jump to ${link.label}`,
    }));
    return [...EXTRA_NAV_ITEMS, ...missingFromData];
  }, []);

  // Friendly wave on first visit
  useEffect(() => {
    const waveTimer = window.setTimeout(() => {
      setIsWaving(false);
    }, 2800);
    return () => window.clearTimeout(waveTimer);
  }, []);

  // Rotate helpful prompts gently while awake and idle-reading
  useEffect(() => {
    if (isAsleep || menuOpen || pointingTo || bubbleDismissed) return;
    const interval = window.setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % AMBIENT_MESSAGES.length);
    }, 7500);
    return () => window.clearInterval(interval);
  }, [isAsleep, menuOpen, pointingTo, bubbleDismissed]);

  // Reset inactivity sleep timer on any visitor interaction
  const resetActivity = useCallback(() => {
    setIsAsleep(false);
    if (inactivityTimerRef.current !== null) {
      window.clearTimeout(inactivityTimerRef.current);
    }
    inactivityTimerRef.current = window.setTimeout(() => {
      setIsAsleep(true);
      setMenuOpen(false);
    }, INACTIVITY_MS);
  }, []);

  useEffect(() => {
    resetActivity();
    const events: (keyof WindowEventMap)[] = [
      'mousemove',
      'mousedown',
      'keydown',
      'scroll',
      'touchstart',
    ];
    const handleActivity = () => resetActivity();

    events.forEach((evt) => window.addEventListener(evt, handleActivity, { passive: true }));
    return () => {
      events.forEach((evt) => window.removeEventListener(evt, handleActivity));
      if (inactivityTimerRef.current !== null) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      if (pointTimerRef.current !== null) {
        window.clearTimeout(pointTimerRef.current);
      }
    };
  }, [resetActivity]);

  // Cursor-following eyes & subtle 3D head tilt
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const btn = robotButtonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      if (distance < 1) return;

      const clampedMag = Math.min(distance / 220, 1);
      const angle = Math.atan2(dy, dx);
      const maxEyeMove = 3.2;

      setEyeOffset({
        x: Math.cos(angle) * clampedMag * maxEyeMove,
        y: Math.sin(angle) * clampedMag * maxEyeMove,
      });

      setHeadTilt({
        rotateY: Math.max(-10, Math.min(10, (dx / 300) * 10)),
        rotateX: Math.max(-8, Math.min(8, -(dy / 300) * 8)),
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  // Close menu on outside click or Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  const handleSelectSection = (item: AssistantNavItem) => {
    setMenuOpen(false);
    setBubbleDismissed(false);
    setIsAsleep(false);
    setPointingTo(item.label);
    onNavigate(item.id);

    const targetEl = document.getElementById(item.id);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      window.location.hash = item.href;
    }

    if (pointTimerRef.current !== null) {
      window.clearTimeout(pointTimerRef.current);
    }
    pointTimerRef.current = window.setTimeout(() => {
      setPointingTo(null);
    }, 2600);
  };

  const handleRobotClick = () => {
    resetActivity();
    setBubbleDismissed(false);
    setMenuOpen((prev) => !prev);
  };

  const currentMessage = useMemo(() => {
    if (isAsleep) {
      return { text: 'Zzz... move or click to wake me', targetId: '' };
    }
    if (pointingTo) {
      return { text: `Pointing you to ${pointingTo} ↓`, targetId: '' };
    }
    if (isWaving) {
      return { text: 'Hi! Want to explore my projects?', targetId: 'projects' };
    }
    return AMBIENT_MESSAGES[messageIndex];
  }, [isAsleep, pointingTo, isWaving, messageIndex]);

  const showBubble = !menuOpen && (!bubbleDismissed || Boolean(pointingTo) || isWaving);

  return (
    <div ref={containerRef} className="relative flex shrink-0 items-center">
      {/* Compact Speech Prompt beside / below robot */}
      <AnimatePresence>
        {showBubble ? (
          <motion.div
            key={currentMessage.text}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex absolute right-0 top-full mt-3 z-40 items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.1] bg-[#111115]/92 px-3 py-1.5 text-xs text-[#F4E4DF] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
          >
            {/* Pointer notch up to robot */}
            <span
              aria-hidden="true"
              className="absolute -top-1.5 right-6 h-2.5 w-2.5 rotate-45 border-t border-l border-white/[0.1] bg-[#111115]"
            />
            <Sparkles className="h-3 w-3 shrink-0 text-[#FF8066]" />
            {currentMessage.targetId ? (
              <button
                type="button"
                onClick={() => {
                  const found = navItems.find((n) => n.id === currentMessage.targetId);
                  if (found) handleSelectSection(found);
                }}
                className="font-medium text-[#FFF1EB] hover:text-[#FF8066] transition-colors cursor-pointer"
              >
                {currentMessage.text}
              </button>
            ) : (
              <span className="font-medium text-[#DECBD9]">{currentMessage.text}</span>
            )}
            <button
              type="button"
              onClick={() => setBubbleDismissed(true)}
              aria-label="Dismiss assistant message"
              className="ml-0.5 rounded p-0.5 text-[#84718B] hover:text-[#FFF1EB] cursor-pointer"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* 3D Metallic Mini-Robot Trigger Button */}
      <motion.button
        ref={robotButtonRef}
        type="button"
        onClick={handleRobotClick}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={
          isAsleep
            ? 'Assistant is sleeping — click to wake and open navigation menu'
            : 'Open interactive robot navigation menu'
        }
        whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        className={`group relative flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-2xl border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8066] cursor-pointer ${
          menuOpen
            ? 'border-[#FF8066]/55 bg-[#241B2D]/95 shadow-[0_0_28px_-8px_rgba(192,132,252,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]'
            : 'border-white/[0.1] bg-[#1B1424]/82 hover:border-[#FF8066]/40 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.07)]'
        } backdrop-blur-2xl`}
        style={{ perspective: 420 }}
      >
        {/* Subtle Champagne Rim Glow when awake or pointing */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-1 rounded-xl transition-opacity duration-500 ${
            isAsleep ? 'opacity-10' : 'opacity-65 group-hover:opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 35%, rgba(255,241,235,0.12), rgba(192,132,252,0.08) 55%, transparent 80%)',
          }}
        />

        {/* Floating Zzz particles when asleep */}
        <AnimatePresence>
          {isAsleep && !prefersReducedMotion ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 right-1.5 flex flex-col items-end font-mono font-bold text-[#FF8066]"
            >
              <motion.span
                animate={{ y: [-2, -10], opacity: [0, 0.9, 0], x: [0, 3] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                className="text-[10px] leading-none"
              >
                Z
              </motion.span>
              <motion.span
                animate={{ y: [0, -7], opacity: [0, 0.75, 0], x: [0, 2] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay: 0.7 }}
                className="text-[8px] leading-none"
              >
                z
              </motion.span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* 3D Articulated Robot SVG */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : isAsleep
                ? { y: 2.5, rotate: 6 }
                : pointingTo
                  ? { y: [0, -2, 0], rotate: -4 }
                  : { y: [0, -2.5, 0] }
          }
          transition={
            isAsleep || pointingTo
              ? { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{
            rotateX: isAsleep ? -8 : headTilt.rotateX,
            rotateY: isAsleep ? 0 : headTilt.rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative h-10 w-10"
        >
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.8)]"
          >
            <defs>
              {/* 3D Platinum Shell Gradient */}
              <linearGradient id="botShell" x1="16" y1="12" x2="48" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#DECBD9" />
                <stop offset="100%" stopColor="#52525B" />
              </linearGradient>
              {/* Dark Obsidian Visor Gradient */}
              <linearGradient id="botVisor" x1="20" y1="20" x2="44" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#18181B" />
                <stop offset="100%" stopColor="#050507" />
              </linearGradient>
              {/* 3D Metallic Torso Gradient */}
              <linearGradient id="botTorso" x1="20" y1="40" x2="44" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E4E4E7" />
                <stop offset="60%" stopColor="#A1A1AA" />
                <stop offset="100%" stopColor="#3F3F46" />
              </linearGradient>
              {/* Sunset Coral → Orchid Accent Glow */}
              <linearGradient id="botGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FF8066" />
                <stop offset="100%" stopColor="#C084FC" />
              </linearGradient>
            </defs>

            {/* Antenna */}
            <path d="M32 14V8" stroke="#A1A1AA" strokeWidth="2.2" strokeLinecap="round" />
            <circle
              cx="32"
              cy="6.5"
              r="2.8"
              fill={isAsleep ? '#52525B' : 'url(#botGold)'}
            />

            {/* Left Ear / Side Pod */}
            <rect x="11" y="23" width="4.5" height="10" rx="2.25" fill="#84718B" />
            {/* Right Ear / Side Pod */}
            <rect x="48.5" y="23" width="4.5" height="10" rx="2.25" fill="#84718B" />

            {/* Left Arm (Idle) */}
            <rect
              x="12"
              y="41"
              width="6"
              height="12"
              rx="3"
              fill="url(#botTorso)"
              stroke="#27272A"
              strokeWidth="0.8"
            />

            {/* Right Articulated Arm (Waves on entry / Points when section selected) */}
            <motion.g
              style={{ transformOrigin: '49px 43px' }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : isWaving
                    ? { rotate: [0, -125, -90, -128, -95, 0] }
                    : pointingTo
                      ? { rotate: [0, 38, 28, 36] }
                      : { rotate: [0, 4, 0] }
              }
              transition={
                isWaving
                  ? { duration: 2.2, ease: 'easeInOut' }
                  : pointingTo
                    ? { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                    : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
              }
            >
              <rect
                x="46"
                y="41"
                width="6"
                height="13"
                rx="3"
                fill={pointingTo ? 'url(#botGold)' : 'url(#botTorso)'}
                stroke="#27272A"
                strokeWidth="0.8"
              />
            </motion.g>

            {/* 3D Body / Torso */}
            <rect
              x="20"
              y="40"
              width="24"
              height="16"
              rx="6.5"
              fill="url(#botTorso)"
              stroke="#27272A"
              strokeWidth="0.8"
            />
            {/* Chest Core Micro-Indicator */}
            <circle
              cx="32"
              cy="48"
              r="2.4"
              fill={isAsleep ? '#3F3F46' : 'url(#botGold)'}
            />

            {/* 3D Head Shell */}
            <rect
              x="14"
              y="14"
              width="36"
              height="25"
              rx="10.5"
              fill="url(#botShell)"
              stroke="#27272A"
              strokeWidth="0.9"
            />
            {/* Top Specular Gloss on Head */}
            <path
              d="M22 16.5H42"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Recessed Obsidian Visor */}
            <rect
              x="18.5"
              y="19"
              width="27"
              height="15.5"
              rx="6.5"
              fill="url(#botVisor)"
              stroke="#3F3F46"
              strokeWidth="0.8"
            />

            {/* Cursor-Following Eyes or Sleeping Eyelids */}
            {isAsleep ? (
              <g stroke="#B2A0B8" strokeWidth="1.8" strokeLinecap="round">
                <path d="M23.5 26.8C24.8 28.4 27.2 28.4 28.5 26.8" />
                <path d="M35.5 26.8C36.8 28.4 39.2 28.4 40.5 26.8" />
              </g>
            ) : (
              <g
                style={{
                  transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
                  transition: 'transform 70ms linear',
                }}
              >
                {/* Left Eye */}
                <circle cx="26" cy="26.5" r="3" fill="#FFF1EB" />
                <circle cx="26.7" cy="25.8" r="1" fill="#FF8066" />
                {/* Right Eye */}
                <circle cx="38" cy="26.5" r="3" fill="#FFF1EB" />
                <circle cx="38.7" cy="25.8" r="1" fill="#FF8066" />
              </g>
            )}
          </svg>
        </motion.div>

        {/* Subtle status dot on corner */}
        <span
          aria-hidden="true"
          className={`absolute bottom-1.5 right-1.5 h-2 w-2 rounded-full ring-2 ring-[#1B1424] ${
            isAsleep ? 'bg-[#84718B]' : pointingTo ? 'bg-[#FF8066]' : 'bg-[#34D399]'
          }`}
        />
      </motion.button>

      {/* Click-to-open Assistant Navigation Menu */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="menu"
            aria-label="Robot assistant quick navigation"
            className="absolute right-0 top-full mt-3 z-50 w-72 overflow-hidden rounded-2xl border border-white/[0.11] bg-[#1B1424]/95 p-2 shadow-[0_28px_72px_-16px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.07)] backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
              <div className="flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-[#FF8066]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8066]">
                  KSL Navigator
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#84718B]">
                {activeSection.toUpperCase()}
              </span>
            </div>

            <div className="mt-1.5 max-h-[60vh] space-y-0.5 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = SECTION_ICONS[item.id] ?? Compass;
                const isCurrent = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => handleSelectSection(item)}
                    className={`group flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'border border-white/[0.1] bg-white/[0.07] text-[#FFF1EB]'
                        : 'border border-transparent text-[#B2A0B8] hover:bg-white/[0.04] hover:text-[#FFF1EB]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isCurrent
                            ? 'text-[#FF8066]'
                            : 'text-[#84718B] group-hover:text-[#F4E4DF]'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-tight">{item.label}</p>
                        <p className="truncate text-[10px] text-[#84718B]">{item.prompt}</p>
                      </div>
                    </div>
                    {isCurrent ? (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8066]" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 border-t border-white/[0.07] pt-2">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="btn-platinum flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View &amp; Download Resume</span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
