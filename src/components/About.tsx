import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_STATS } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const STAT_ICONS = [GraduationCap, Award, Code2, Briefcase];

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Subtle aligned vertical parallax keeping the 2x2 grid crisp
  const colOneY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const colTwoY = useTransform(scrollYProgress, [0, 1], [6, -6]);

  return (
    <section ref={sectionRef} id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="PROFILE"
          title="ABOUT ME"
          subtitle="Bridging software engineering, cloud-native architecture, and automated delivery."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio — Crisp Slide-In Reveal */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-5 flex items-center gap-2 font-mono text-xs text-[#FF8066]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF8066]" />
              <span>engineer_overview.md</span>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#B2A0B8]">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : 0.16 + idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* Animated Statistic Cards — Subtle Aligned Depth Drift */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              const driftY = idx % 2 === 0 ? colOneY : colTwoY;
              return (
                <motion.div
                  key={stat.label}
                  style={prefersReducedMotion ? undefined : { y: driftY }}
                  className="will-change-transform"
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.16, 1, 0.3, 1],
                      delay: prefersReducedMotion ? 0 : idx * 0.08,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="glass-card glass-card-hover group h-full rounded-2xl p-5 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#F4E4DF] transition-colors group-hover:border-[#FF8066]/40 group-hover:text-[#FF8066]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] text-[#84718B]">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-5 font-display text-3xl font-bold tracking-tight text-metallic-platinum">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[#FFF1EB]">{stat.label}</p>
                    <p className="mt-1 text-xs text-[#B2A0B8]">{stat.detail}</p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
