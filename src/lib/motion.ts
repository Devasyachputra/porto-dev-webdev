import type { Transition, Variants } from 'framer-motion';

export const SECTION_VIEWPORT = { once: true, amount: 0.15 } as const;

export const softSpring: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 24,
  mass: 0.9,
};

export const snappySpring: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 22,
};

export const sectionContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const sectionItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: softSpring,
  },
};
