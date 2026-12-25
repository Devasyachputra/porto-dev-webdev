import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { snappySpring } from '../lib/motion';

interface MobileStickyBarProps {
  visible: boolean;
}

export default function MobileStickyBar({ visible }: MobileStickyBarProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Aksi cepat"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-canvas/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-[1fr_1.2fr] gap-2.5 px-5 py-2.5">
            <motion.a
              href="#layanan"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-line-strong bg-secondary px-4 text-sm font-medium text-secondary-fg transition-colors hover:text-foreground active:bg-surface"
            >
              Pricelist
            </motion.a>
            <motion.a
              href="#order"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-cta px-4 text-sm font-semibold text-canvas transition-colors hover:bg-cta-hover"
            >
              Order Sekarang
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
