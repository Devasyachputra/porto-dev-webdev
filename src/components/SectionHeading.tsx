import { motion, useReducedMotion } from 'framer-motion';
import { SECTION_VIEWPORT, softSpring } from '../lib/motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={softSpring}
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
    >
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent sm:text-sm">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-extrabold leading-tight text-foreground sm:text-3xl lg:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
    </motion.div>
  );
}
