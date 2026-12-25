import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface MicroConfettiProps {
  triggerKey: number;
}

interface ParticleSpec {
  id: number;
  dx: number;
  dy: number;
  rotate: number;
  color: string;
  shape: 'circle' | 'pill' | 'diamond';
}

const PARTICLE_COLORS = ['#7B96B2', '#ECEEF2', '#96AEC7', '#8B92A0', '#F1F3F5'] as const;
const PARTICLE_SHAPES = ['circle', 'pill', 'diamond'] as const;
const PARTICLE_COUNT = 14;

function createParticles(seed: number): ParticleSpec[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const baseAngle = (index / PARTICLE_COUNT) * Math.PI * 2;
    const angleOffset = (((index + seed) % 3) - 1) * 0.14;
    const angle = baseAngle + angleOffset;
    const distance = 30 + ((index * 11 + seed * 7) % 28);

    return {
      id: index,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance - 6,
      rotate: ((index % 2 === 0 ? 1 : -1) * (65 + ((index * 29) % 110))),
      color: PARTICLE_COLORS[(index + seed) % PARTICLE_COLORS.length],
      shape: PARTICLE_SHAPES[(index + seed) % PARTICLE_SHAPES.length],
    };
  });
}

export default function MicroConfetti({ triggerKey }: MicroConfettiProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeBurst, setActiveBurst] = useState<number | null>(null);

  useEffect(() => {
    if (triggerKey <= 0 || prefersReducedMotion) return;
    setActiveBurst(triggerKey);
    const timer = window.setTimeout(() => {
      setActiveBurst((current) => (current === triggerKey ? null : current));
    }, 680);
    return () => window.clearTimeout(timer);
  }, [triggerKey, prefersReducedMotion]);

  const particles = activeBurst !== null ? createParticles(activeBurst) : [];

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-0 w-0 -translate-x-1/2 -translate-y-1/2 overflow-visible"
    >
      <AnimatePresence>
        {activeBurst !== null && (
          <svg
            key={activeBurst}
            viewBox="-75 -75 150 150"
            className="h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          >
            {particles.map((particle) => (
              <motion.g
                key={particle.id}
                initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                animate={{
                  x: particle.dx,
                  y: particle.dy,
                  scale: [0.3, 1.1, 0],
                  opacity: [1, 1, 0],
                  rotate: particle.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
              >
                {particle.shape === 'circle' && <circle cx={0} cy={0} r={3} fill={particle.color} />}
                {particle.shape === 'pill' && (
                  <rect x={-4} y={-1.8} width={8} height={3.6} rx={1.8} fill={particle.color} />
                )}
                {particle.shape === 'diamond' && (
                  <polygon points="0,-4 4,0 0,4 -4,0" fill={particle.color} />
                )}
              </motion.g>
            ))}
          </svg>
        )}
      </AnimatePresence>
    </span>
  );
}
