import { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Interactive 3D wireframe orbital sphere inspired by the Midnight & Sunset Coral palette.
 * Tracks pointer movement softly with spring physics for subtle 3D parallax depth.
 */
export function OrbitalGlobe({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 90, damping: 20, mass: 0.8 });
  const y = useSpring(rawY, { stiffness: 90, damping: 20, mass: 0.8 });
  const rotateY = useSpring(rawX, { stiffness: 75, damping: 20 });
  const rotateX = useSpring(rawY, { stiffness: 75, damping: 20 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      rawX.set(nx * 14);
      rawY.set(ny * -10);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <motion.div
      aria-hidden="true"
      style={
        prefersReducedMotion
          ? undefined
          : { x, y, rotateX, rotateY, perspective: 800, transformStyle: 'preserve-3d' }
      }
      className={`pointer-events-none select-none ${className}`}
    >
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_0_55px_rgba(192,132,252,0.28)]"
      >
        <defs>
          <radialGradient id="sunsetSphere" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FF9B7E" stopOpacity="0.95" />
            <stop offset="38%" stopColor="#D978C4" stopOpacity="0.88" />
            <stop offset="72%" stopColor="#9B6EF3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2B183D" stopOpacity="0.92" />
          </radialGradient>
          <linearGradient id="coralOrbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF8066" />
            <stop offset="55%" stopColor="#FFB099" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <radialGradient id="sphereAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#FF8066" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#100D17" stopOpacity="0" />
          </radialGradient>
          <clipPath id="sphereClip">
            <circle cx="180" cy="180" r="108" />
          </clipPath>
        </defs>

        {/* Soft Ambient Radial Glow */}
        <circle cx="180" cy="180" r="176" fill="url(#sphereAura)" />

        {/* Outer Soft Orchid Orbit Ring */}
        <ellipse
          cx="180"
          cy="180"
          rx="154"
          ry="58"
          transform="rotate(-24 180 180)"
          stroke="#FF8066"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />

        {/* Core Sphere Body */}
        <circle cx="180" cy="180" r="108" fill="url(#sunsetSphere)" />

        {/* Wireframe Latitude & Longitude Lines */}
        <g clipPath="url(#sphereClip)" stroke="#FFF1EB" strokeOpacity="0.26" strokeWidth="1">
          <ellipse cx="180" cy="180" rx="108" ry="30" transform="rotate(-18 180 180)" />
          <ellipse cx="180" cy="180" rx="108" ry="64" transform="rotate(-18 180 180)" />
          <ellipse cx="180" cy="142" rx="92" ry="22" transform="rotate(-18 180 180)" />
          <ellipse cx="180" cy="218" rx="92" ry="22" transform="rotate(-18 180 180)" />
          <ellipse cx="180" cy="180" rx="36" ry="108" transform="rotate(-18 180 180)" />
          <ellipse cx="180" cy="180" rx="74" ry="108" transform="rotate(-18 180 180)" />
        </g>

        {/* Primary Sunset Coral Tilted Orbit Ring */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={
            prefersReducedMotion ? undefined : { duration: 28, repeat: Infinity, ease: 'linear' }
          }
          style={{ transformOrigin: '180px 180px' }}
        >
          <ellipse
            cx="180"
            cy="180"
            rx="142"
            ry="44"
            transform="rotate(-22 180 180)"
            stroke="url(#coralOrbit)"
            strokeWidth="2.4"
          />
          {/* Luminous Orbiting Satellite */}
          <circle cx="305" cy="129" r="6" fill="#FFF1EB" />
          <circle cx="305" cy="129" r="12" fill="#FF8066" fillOpacity="0.28" />
        </motion.g>
      </svg>
    </motion.div>
  );
}
