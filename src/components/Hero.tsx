import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Camera, Download, Mail, Sparkles } from 'lucide-react';
import { FLOATING_TECH_BADGES, PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { OrbitalGlobe } from './OrbitalGlobe';

interface HeroProps {
  onDownloadResume: () => void;
}

const TONE_CLASSES: Record<'cyan' | 'blue' | 'purple', string> = {
  cyan: 'border-white/[0.08] bg-[#241B2D]/90 text-[#F4E4DF] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_24px_-12px_rgba(0,0,0,0.8)]',
  blue: 'border-white/[0.08] bg-[#241B2D]/90 text-[#DECBD9] shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_24px_-12px_rgba(0,0,0,0.8)]',
  purple:
    'border-[#C084FC]/25 bg-[#241B2D]/90 text-[#FF8066] shadow-[inset_0_1px_0_rgba(255,128,102,0.08),0_10px_24px_-12px_rgba(0,0,0,0.8)]',
};

export function Hero({ onDownloadResume }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const textFade = useTransform(scrollYProgress, [0, 0.9], [1, 0.4]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  const [imageIndex, setImageIndex] = useState(0);
  const [allImagesFailed, setAllImagesFailed] = useState(false);

  const currentPhotoSrc = PROFILE.profileImages[imageIndex];

  const handleImageError = () => {
    if (imageIndex + 1 < PROFILE.profileImages.length) {
      setImageIndex((prev) => prev + 1);
    } else {
      setAllImagesFailed(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-x-clip pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Subtle Sunset Coral & Soft Orchid radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,128,102,0.16) 0%, rgba(192,132,252,0.10) 45%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Engineering Identity & CTAs (scroll parallax lift) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={prefersReducedMotion ? undefined : { y: textParallaxY, opacity: textFade }}
            className="lg:col-span-7 will-change-transform"
          >
            {/* Availability Indicator */}
            <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#241B2D]/90 px-3.5 py-1.5 text-xs font-medium text-[#F4E4DF]">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-75 ${
                      prefersReducedMotion ? '' : 'animate-ping'
                    }`}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
                </span>
                {PROFILE.availability}
              </span>

              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#241B2D]/80 px-3 py-1.5 font-mono text-[11px] text-[#B2A0B8]">
                <Sparkles className="h-3 w-3 text-[#FF8066]" />
                KL University · B.Tech CSE
              </span>
            </motion.div>

            {/* Small Introductory Text */}
            <motion.p
              variants={itemVariants}
              className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-[#FF8066] sm:text-sm"
            >
              {PROFILE.greeting}
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-[#FFF1EB] sm:text-5xl lg:text-[3.75rem] xl:text-[4.15rem]"
            >
              KESAMSETTY SAI{' '}
              <span className="block sm:inline text-metallic-platinum">
                LOKESH
              </span>
            </motion.h1>

            {/* Professional Title */}
            <motion.p
              variants={itemVariants}
              className="mt-4 font-display text-lg font-medium tracking-tight text-[#DECBD9] sm:text-xl"
            >
              {PROFILE.title}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#B2A0B8] sm:text-[1.0625rem]"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary & Secondary Magnetic CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="btn-platinum group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8066]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="btn-obsidian inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8066] cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#FF8066]" />
                  <span>Download Resume</span>
                </button>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#241B2D]/45 px-4 py-3 text-sm font-medium text-[#DECBD9] transition-colors duration-200 hover:border-[#FF8066]/45 hover:text-[#FFF1EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8066]"
                >
                  <Mail className="h-4 w-4 text-[#FF8066]" />
                  <span>Let&apos;s Connect</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Animated Floating Technology Labels */}
            <motion.div variants={itemVariants} className="mt-10">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#84718B]">
                Core Engineering Stack
              </p>
              <div className="flex flex-wrap gap-2.5">
                {FLOATING_TECH_BADGES.map((badge, idx) => (
                  <motion.span
                    key={badge.label}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: [0, idx % 2 === 0 ? -4 : 4, 0],
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: 3.6 + (idx % 3) * 0.6,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: idx * 0.2,
                          }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.04 }}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium backdrop-blur-md transition-colors ${
                      TONE_CLASSES[badge.tone]
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                    {badge.label}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Cinematic Portrait Showcase (separated scroll & hover layers) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: portraitParallaxY, scale: portraitScale }
            }
            className="lg:col-span-5 flex justify-center lg:justify-end will-change-transform"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[380px] sm:max-w-[410px]"
            >
              {/* Interactive 3D Orbital Sphere behind Portrait Corner */}
              <OrbitalGlobe className="absolute -top-20 -right-24 hidden h-64 w-64 sm:block lg:-top-24 lg:-right-28 lg:h-72 lg:w-72 opacity-90" />

              {/* Subtle Sunset Coral & Soft Orchid Aura Glow behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.25rem] opacity-80 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(255,128,102,0.18), rgba(192,132,252,0.12) 55%, transparent 85%)',
                }}
              />

              {/* Thin Metallic Frame */}
              <div className="relative rounded-[2rem] border border-white/[0.12] bg-gradient-to-b from-[#2E223A] via-[#111115] to-[#100D17] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_80px_-20px_rgba(0,0,0,0.95)]">
                {/* Metallic Corner Reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-6 w-6 rounded-tl-[2rem] border-t border-l border-[#FF8066]/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-6 w-6 rounded-br-[2rem] border-b border-r border-[#F4E4DF]/60"
                />

                {/* Inner Portrait Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-[#100D17]">
                  {!allImagesFailed ? (
                    <>
                      <img
                        src={currentPhotoSrc}
                        alt="Kesamsetty Sai Lokesh — Full-Stack Developer & Cloud Enthusiast"
                        onError={handleImageError}
                        className="h-full w-full object-cover object-top brightness-[0.98] contrast-[1.04]"
                      />
                      {/* Cinematic radial & bottom vignette blending into obsidian */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,transparent_48%,rgba(8,8,10,0.52)_100%)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#100D17]/95 via-[#100D17]/45 to-transparent"
                      />
                    </>
                  ) : (
                    /* Clean fallback plaque */
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-grid-pattern opacity-60"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute h-56 w-56 rounded-full border border-white/[0.08]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute h-72 w-72 rounded-full border border-[#C084FC]/15"
                      />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/[0.12] bg-[#241B2D] shadow-[0_0_40px_-8px_rgba(255,241,235,0.16)]">
                        <span className="font-display text-3xl font-bold tracking-wider text-metallic-platinum">
                          {PROFILE.initials}
                        </span>
                      </div>
                      <p className="relative mt-5 font-display text-base font-semibold text-[#FFF1EB]">
                        {PROFILE.name}
                      </p>
                      <p className="relative mt-1 font-mono text-xs text-[#FF8066]">
                        Full-Stack Developer · Cloud
                      </p>
                      <div className="relative mt-5 inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#241B2D] px-3 py-1.5 text-[11px] text-[#B2A0B8]">
                        <Camera className="h-3.5 w-3.5 text-[#FF8066]" />
                        <span>Add photo at public/images/profile.jpg</span>
                      </div>
                    </div>
                  )}

                  {/* Bottom Identity Tag inside frame */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#16111F]/85 px-3.5 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF8066]">
                        Full-Stack &amp; Cloud Developer
                      </p>
                      <p className="font-display text-xs font-semibold text-[#FFF1EB]">
                        KL University · B.Tech CSE
                      </p>
                    </div>
                    <a
                      href="#contact"
                      aria-label="Connect with Kesamsetty Sai Lokesh"
                      className="btn-platinum inline-flex h-8 w-8 items-center justify-center rounded-lg"
                    >
                      <ArrowDownRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
