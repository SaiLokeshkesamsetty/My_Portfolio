import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 420, damping: 38, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Subtle Sunset Coral & Soft Orchid ambient cursor glow */}
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: springX,
          y: springY,
          width: 520,
          height: 520,
          background:
            'radial-gradient(circle, rgba(255,128,102,0.095) 0%, rgba(192,132,252,0.055) 38%, transparent 72%)',
        }}
      />
      {/* Delicate coral hairline reticle */}
      <motion.div
        className="absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FF8066]/45 bg-[#FF8066]/[0.03]"
        style={{
          x: springX,
          y: springY,
        }}
      />
    </motion.div>
  );
}
