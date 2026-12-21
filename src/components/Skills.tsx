import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Cloud, Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  layout: Layout,
  server: Server,
  cloud: Cloud,
  database: Database,
  wrench: Wrench,
};

const ACCENT_STYLES: Record<
  SkillCategory['accent'],
  { badge: string; iconBox: string; chipHover: string }
> = {
  cyan: {
    badge: 'text-[#DECBD9] border-white/[0.08] bg-white/[0.03]',
    iconBox: 'border-white/[0.09] bg-white/[0.03] text-[#F4E4DF]',
    chipHover: 'hover:border-[#FF8066]/40 hover:bg-white/[0.05] hover:text-[#FFF1EB]',
  },
  blue: {
    badge: 'text-[#DECBD9] border-white/[0.08] bg-white/[0.03]',
    iconBox: 'border-white/[0.09] bg-white/[0.03] text-[#F4E4DF]',
    chipHover: 'hover:border-white/25 hover:bg-white/[0.05] hover:text-[#FFF1EB]',
  },
  purple: {
    badge: 'text-[#FF8066] border-[#C084FC]/25 bg-[#C084FC]/[0.06]',
    iconBox: 'border-[#C084FC]/25 bg-[#C084FC]/[0.06] text-[#FF8066]',
    chipHover: 'hover:border-[#FF8066]/40 hover:bg-white/[0.05] hover:text-[#FFF1EB]',
  },
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const tickerLeftX = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);
  const tickerRightX = useTransform(scrollYProgress, [0, 1], ['-14%', '4%']);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const allSkillNames = SKILL_CATEGORIES.flatMap((c) => c.skills.map((s) => s.name));
  const rowA = [...allSkillNames, ...allSkillNames];
  const rowB = [...allSkillNames].reverse().concat([...allSkillNames].reverse());

  return (
    <section ref={sectionRef} id="skills" className="relative overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="CAPABILITIES"
          title="TECHNICAL SKILLS"
          subtitle="Categorized full-stack, cloud, and DevOps engineering toolkit built through academic rigor and hands-on systems work."
        />

        {/* Scroll-Driven Kinetic Tech Ticker */}
        <div
          aria-hidden="true"
          className="mb-10 space-y-2.5 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#16111F]/65 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { x: tickerLeftX }}
            className="flex w-max gap-3 whitespace-nowrap will-change-transform"
          >
            {rowA.map((skill, idx) => (
              <span
                key={`a-${skill}-${idx}`}
                className="rounded-full border border-white/[0.07] bg-white/[0.025] px-3.5 py-1 font-mono text-[11px] tracking-wider text-[#DECBD9]"
              >
                {skill}
              </span>
            ))}
          </motion.div>
          <motion.div
            style={prefersReducedMotion ? undefined : { x: tickerRightX }}
            className="flex w-max gap-3 whitespace-nowrap will-change-transform"
          >
            {rowB.map((skill, idx) => (
              <span
                key={`b-${skill}-${idx}`}
                className="rounded-full border border-[#C084FC]/20 bg-[#C084FC]/[0.04] px-3.5 py-1 font-mono text-[11px] tracking-wider text-[#FF8066]"
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'btn-platinum'
                : 'border-white/[0.08] bg-[#241B2D]/90 text-[#B2A0B8] hover:border-[#FF8066]/40 hover:text-[#FFF1EB]'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all cursor-pointer ${
                selectedCategory === category.id
                  ? 'btn-platinum'
                  : 'border-white/[0.08] bg-[#241B2D]/90 text-[#B2A0B8] hover:border-[#FF8066]/40 hover:text-[#FFF1EB]'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Categorized Cards Grid — Crisp Staggered Depth Reveal */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            const accent = ACCENT_STYLES[category.accent];
            const isWide = category.id === 'cloud-devops' && selectedCategory === 'all';

            return (
              <motion.div
                key={category.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                }}
                className={`glass-card glass-card-hover rounded-2xl p-6 ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#FFF1EB]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#B2A0B8]">{category.subtitle}</p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${accent.badge}`}
                  >
                    {category.skills.length}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      className={`group inline-flex items-center gap-2 rounded-xl border border-white/[0.07] bg-[#16111F]/85 px-3.5 py-2 text-sm font-medium text-[#F4E4DF] transition-colors duration-200 ${accent.chipHover}`}
                    >
                      <span>{skill.name}</span>
                      {skill.tag ? (
                        <span className="font-mono text-[10px] text-[#84718B] group-hover:text-[#FF8066]">
                          · {skill.tag}
                        </span>
                      ) : null}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
