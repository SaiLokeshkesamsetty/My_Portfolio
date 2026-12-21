import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 55%'],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative overflow-x-clip py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="CAREER"
          title="EXPERIENCE"
          subtitle="Hands-on full-stack backend engineering, enterprise IT systems, and AWS cloud data pipelines."
        />

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Base Muted Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 sm:left-4 w-px bg-white/[0.1]"
          />
          {/* Scroll-Drawn Champagne Laser Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? 1 : spineScaleY }}
            className="absolute top-2 bottom-2 left-2 sm:left-4 w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-gradient-to-b from-[#FF8066] via-[#C084FC] to-[#F4E4DF]/60 shadow-[0_0_12px_rgba(255,128,102,0.55)]"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: idx % 2 === 0 ? -24 : 24, y: 12 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] sm:-left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[#FF8066]/70 bg-[#100D17] shadow-[0_0_16px_rgba(192,132,252,0.35)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF8066]" />
                </span>

                <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-[#FF8066]">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#FFF1EB]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#DECBD9]">{exp.company}</p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1.5 font-mono text-xs text-[#B2A0B8]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#16111F]/85 px-3 py-1.5 text-[#F4E4DF]">
                        <Calendar className="h-3.5 w-3.5 text-[#FF8066]" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-1">
                        <MapPin className="h-3.5 w-3.5 text-[#B2A0B8]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#B2A0B8]">
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#FF8066]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.07] bg-[#16111F]/85 px-3 py-1 font-mono text-xs text-[#DECBD9]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
