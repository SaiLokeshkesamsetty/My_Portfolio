import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const beaconScale = useTransform(scrollYProgress, [0.15, 0.6], [0.2, 1]);

  return (
    <section ref={sectionRef} id="education" className="relative overflow-x-clip py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="ACADEMICS"
          title="EDUCATION"
          subtitle="Strong computer science fundamentals and hands-on software engineering training."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 sm:left-4 w-px bg-white/[0.1]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? 1 : beaconScale }}
            className="absolute top-3 bottom-3 left-2 sm:left-4 w-[2px] -translate-x-[0.5px] origin-top rounded-full bg-gradient-to-b from-[#FF8066] via-[#F4E4DF]/60 to-transparent"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: idx % 2 === 0 ? -24 : 24, scale: 0.97 }
                }
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1], delay: prefersReducedMotion ? 0 : idx * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="glass-card glass-card-hover relative rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-[#F4E4DF]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#16111F]/85 px-3 py-1 font-mono text-xs text-[#B2A0B8]">
                    <Calendar className="h-3.5 w-3.5 text-[#FF8066]" />
                    {edu.period}
                  </span>
                </div>

                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-[#FF8066]">
                  {edu.status}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#FFF1EB]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#DECBD9]">{edu.specialization}</p>
                <p className="mt-2 text-sm text-[#B2A0B8]">{edu.institution}</p>

                {edu.cgpa ? (
                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                    <span className="font-mono text-xs text-[#B2A0B8]">Academic Performance</span>
                    <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-sm font-semibold text-[#FF8066]">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                ) : null}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
