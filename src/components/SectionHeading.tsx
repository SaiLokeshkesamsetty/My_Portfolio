import { motion, useReducedMotion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ index, eyebrow, title, subtitle }: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mb-12 md:mb-16">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#241B2D]/90 px-3.5 py-1 text-xs font-medium tracking-[0.18em] text-[#DECBD9] font-mono"
      >
        <span className="text-[#FF8066]">{index}</span>
        <span className="h-3 w-px bg-white/10" />
        <span>{eyebrow}</span>
      </motion.div>

      {/* Editorial Shutter-Mask Title Reveal */}
      <div className="overflow-hidden">
        <motion.h2
          initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl font-bold tracking-[-0.025em] text-[#FFF1EB] sm:text-4xl lg:text-[2.75rem]"
        >
          {title}
        </motion.h2>
      </div>

      {/* Self-Drawing Champagne Accent Rule */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        className="mt-4 h-[2px] w-20 origin-left rounded-full bg-gradient-to-r from-[#FF8066] via-[#C084FC]/70 to-transparent"
      />

      {subtitle ? (
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-[#B2A0B8] sm:text-lg"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
