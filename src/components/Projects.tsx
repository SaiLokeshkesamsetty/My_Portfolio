import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Github,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['-1.5%', '1.5%']);

  const isFeatured = Boolean(project.featured);
  const isWide = Boolean(project.featured || project.fullWidth);
  const slides = project.images && project.images.length > 0 ? project.images : [project.image];
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeImage = slides[slideIdx] ?? project.image;
  const hasMultipleSlides = slides.length > 1;
  const autoSlideMs = 3500 + (index % 3) * 650;

  useEffect(() => {
    if (!hasMultipleSlides || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, autoSlideMs);
    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isPaused, prefersReducedMotion, slides.length, slideIdx, autoSlideMs]);

  const goPrev = () => setSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % slides.length);

  return (
    <motion.article
      ref={cardRef}
      id={`project-${project.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
        delay: prefersReducedMotion ? 0 : (index % 2) * 0.08,
      }}
      className={`glass-card glass-card-hover group scroll-mt-24 overflow-hidden rounded-2xl ${
        isWide ? 'lg:col-span-2 grid lg:grid-cols-12' : 'flex flex-col'
      } ${
        isFeatured
          ? 'border-[#FF8066]/35 shadow-[0_28px_80px_-28px_rgba(192,132,252,0.2)]'
          : ''
      }`}
    >
      {/* Visual Mockup Pane */}
      <div
        className={`relative flex flex-col overflow-hidden border-b border-white/[0.07] bg-[#100D17] ${
          isWide ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''
        }`}
      >
        {/* Minimal Editorial Window Bar — holds PROJECT badge cleanly without covering screenshots */}
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#1B1424] px-4 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF8066]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#C084FC]/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <span className="rounded-md border border-white/[0.1] bg-[#100D17]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F4E4DF]">
              PROJECT {project.number}
            </span>
            <span className="hidden sm:inline truncate font-mono text-[11px] text-[#84718B]">
              project_{project.number}.preview
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {hasMultipleSlides ? (
              <span className="font-mono text-[10px] text-[#B2A0B8]">
                {slideIdx + 1} / {slides.length}
              </span>
            ) : null}
            {isFeatured ? (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#C084FC]/35 bg-[#241B2D] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FF8066]">
                <Sparkles className="h-2.5 w-2.5 text-[#FF8066]" />
                FLAGSHIP
              </span>
            ) : (
              <span className="font-mono text-[10px] tracking-wider text-[#FF8066]">
                {project.liveUrl ? 'LIVE' : 'PREVIEW'}
              </span>
            )}
          </div>
        </div>

        {/* Full-fit Image Container — stretches smoothly with zero cropping or black gap */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`relative flex flex-1 items-center justify-center overflow-hidden bg-[#120D1A] ${
            isWide ? 'min-h-[260px] lg:min-h-full p-2 sm:p-3' : 'aspect-video'
          }`}
        >
          {/* Thin Auto-Slide Progress Bar */}
          {hasMultipleSlides && !prefersReducedMotion ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-white/[0.08]"
            >
              {!isPaused ? (
                <motion.div
                  key={`${slideIdx}-${isPaused}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: autoSlideMs / 1000, ease: 'linear' }}
                  className="h-full origin-left bg-gradient-to-r from-[#FF8066] to-[#C084FC]"
                />
              ) : null}
            </div>
          ) : null}
          {hasMultipleSlides ? (
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={activeImage}
                alt={`${project.title} interface preview ${slideIdx + 1}`}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.25 }}
                className="h-full max-h-[440px] w-full rounded-lg object-contain object-center"
              />
            </AnimatePresence>
          ) : (
            <motion.img
              src={activeImage}
              alt={`${project.title} interface preview`}
              loading="lazy"
              style={
                prefersReducedMotion
                  ? undefined
                  : isWide
                    ? { y: imageParallaxY }
                    : { y: imageParallaxY, scale: 1.03 }
              }
              className={
                isWide
                  ? 'h-full max-h-[440px] w-full rounded-lg object-contain object-center will-change-transform'
                  : 'h-full w-full object-cover object-top transition-transform duration-700 ease-out will-change-transform group-hover:brightness-[1.06]'
              }
            />
          )}

          {hasMultipleSlides ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous project screenshot"
                className="absolute left-4 top-1/2 z-20 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.22] bg-[#100D17]/88 text-[#FFF1EB] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[#FF8066] hover:text-[#FF8066] cursor-pointer"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next project screenshot"
                className="absolute right-4 top-1/2 z-20 -translate-y-1/2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.22] bg-[#100D17]/88 text-[#FFF1EB] shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-[#FF8066] hover:text-[#FF8066] cursor-pointer"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
              <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/[0.16] bg-[#100D17]/88 px-3 py-1.5 shadow-lg backdrop-blur-md">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSlideIdx(i);
                    }}
                    aria-label={`Show screenshot ${i + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === slideIdx
                        ? 'w-6 bg-[#FF8066]'
                        : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* Project Details Pane */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
          isWide ? 'lg:col-span-5' : ''
        }`}
      >
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#FF8066]">
            <Layers className="h-3.5 w-3.5 text-[#FF8066]" />
            <span>{project.category}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#FFF1EB] sm:text-2xl">
            {project.title}
          </h3>

          {project.subtitle ? (
            <p className="mt-1 font-mono text-xs font-medium text-[#DECBD9]">
              {project.subtitle}
            </p>
          ) : null}

          <p className="mt-3 text-sm leading-relaxed text-[#B2A0B8] sm:text-[0.9375rem]">
            {project.description}
          </p>

          {/* Key Features */}
          <div className="mt-5">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#84718B]">
              Key Capabilities
            </p>
            <ul className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs text-[#DECBD9]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8066]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack + Action Links */}
        <div className="mt-6 border-t border-white/[0.07] pt-5">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.07] bg-[#16111F]/85 px-2.5 py-1 font-mono text-[11px] text-[#F4E4DF]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-obsidian inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <Github className="h-4 w-4 text-[#F4E4DF]" />
                <span>GitHub</span>
              </a>
            ) : null}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-platinum inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}

            {!project.githubUrl && !project.liveUrl ? (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.07] bg-[#16111F]/70 px-3.5 py-2 font-mono text-[11px] text-[#84718B]">
                <Lock className="h-3.5 w-3.5 text-[#84718B]" />
                <span>Private Build</span>
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="SELECTED WORK"
          title="FEATURED PROJECTS"
          subtitle="Full-stack engineering platforms, AI-powered parametric security, enterprise ERP & issue tracking, and containerized DevOps deployments."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
