import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export interface ToastData {
  id: number;
  message: string;
}

interface ActionToastProps {
  toast: ToastData | null;
  onDismiss: () => void;
}

export default function ActionToast({ toast, onDismiss }: ActionToastProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed inset-x-0 top-[4.5rem] z-50 flex justify-center px-4"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            className="pointer-events-auto flex max-w-full items-center gap-2.5 rounded-xl border border-line-strong bg-surface px-3.5 py-2.5 text-xs font-medium text-foreground shadow-[0_16px_38px_rgba(0,0,0,0.7)] sm:px-4 sm:text-sm"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent-tint text-accent">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Tutup notifikasi"
              className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-canvas hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
