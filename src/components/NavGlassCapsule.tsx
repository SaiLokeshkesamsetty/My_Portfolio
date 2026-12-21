import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface NavGlassCapsuleProps {
  href: string;
  label: string;
  isActive: boolean;
  icon: ReactNode;
  onClick: () => void;
  trailingAction?: ReactNode;
}

/**
 * Independent 3D frosted-glass navigation capsule that tilts toward the cursor,
 * rises above neighboring capsules, reflects dynamic specular light, and
 * reveals a small 3D glossy icon on hover.
 */
export function NavGlassCapsule({
  href,
  label,
  isActive,
  icon,
  onClick,
  trailingAction,
}: NavGlassCapsuleProps) {
  const prefersReducedMotion = useReducedMotion();
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [lightPos, setLightPos] = useState({ x: 50, y: 20 });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 340, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rawRotateY, { stiffness: 340, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !capsuleRef.current) return;
    const rect = capsuleRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, relX));
    const clampedY = Math.max(0, Math.min(1, relY));

    setLightPos({ x: clampedX * 100, y: clampedY * 100 });

    // Tilt capsule toward the cursor
    rawRotateY.set((clampedX - 0.5) * 20);
    rawRotateX.set((0.5 - clampedY) * 16);
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    setLightPos({ x: 50, y: 20 });
  };

  const showIcon = hovered || isActive;

  return (
    <div
      style={{ perspective: 700, zIndex: hovered ? 30 : isActive ? 10 : 1 }}
      className="relative"
    >
      <motion.div
        ref={capsuleRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={
          prefersReducedMotion
            ? undefined
            : hovered
              ? { y: -4, scale: 1.07 }
              : { y: 0, scale: 1 }
        }
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative flex items-center rounded-full border backdrop-blur-2xl transition-colors duration-300 ${
          hovered
            ? 'border-[#FF8066]/45 bg-[#2E223A]/90 shadow-[0_20px_42px_-12px_rgba(0,0,0,0.95),0_0_24px_-8px_rgba(255,128,102,0.28),inset_0_1px_0_rgba(255,255,255,0.22)]'
            : isActive
              ? 'border-white/[0.2] bg-[#241B2D]/85 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)]'
              : 'border-white/[0.09] bg-[#1B1424]/72 shadow-[0_10px_24px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.07)]'
        }`}
      >
        {/* Dynamic Light Reflection Layer following pointer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-200"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle 72px at ${lightPos.x}% ${lightPos.y}%, rgba(255,255,255,0.24) 0%, rgba(255,128,102,0.14) 38%, transparent 72%)`,
          }}
        />

        {/* Top liquid-glass rim sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-px h-px rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <a
          href={href}
          onClick={onClick}
          style={{ transform: 'translateZ(10px)' }}
          className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8066] ${
            trailingAction ? 'pr-1.5' : ''
          } ${isActive || hovered ? 'text-[#FFF1EB]' : 'text-[#B2A0B8]'}`}
        >
          {/* Revealed 3D Glossy Mini-Icon */}
          <motion.span
            initial={false}
            animate={
              showIcon
                ? { width: 'auto', opacity: 1, scale: 1, marginRight: 2 }
                : { width: 0, opacity: 0, scale: 0.55, marginRight: 0 }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center justify-center overflow-hidden"
            style={{ transform: 'translateZ(14px)' }}
          >
            <span
              className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full border shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_10px_-2px_rgba(0,0,0,0.8)] ${
                hovered
                  ? 'border-[#FF8066]/60 bg-gradient-to-b from-[#2A2A32] via-[#18181D] to-[#0A0A0D] text-[#FF8066]'
                  : 'border-white/20 bg-gradient-to-b from-[#26262E] via-[#15151A] to-[#0A0A0D] text-[#F4E4DF]'
              }`}
            >
              {/* Glossy 3D sphere top highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1 top-0.5 h-1.5 rounded-full bg-white/30 blur-[0.5px]"
              />
              <span className="relative z-10 flex items-center justify-center">{icon}</span>
            </span>
          </motion.span>

          <span>{label}</span>
        </a>

        {trailingAction ? (
          <div className="relative z-10 pr-1.5" style={{ transform: 'translateZ(10px)' }}>
            {trailingAction}
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}
