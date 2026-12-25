import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { navLinks } from '../data/contact';
import { snappySpring } from '../lib/motion';

export default function Navbar() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-white/[0.06] bg-canvas/80 backdrop-blur-md"
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6"
        aria-label="Navigasi utama"
      >
        <a
          href="#top"
          onClick={closeMenu}
          className="inline-flex min-h-[48px] items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label="dev_webdev — kembali ke atas"
        >
          <BrandLogo />
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="py-1.5 text-sm text-muted transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <motion.a
            href="#order"
            onClick={closeMenu}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={snappySpring}
            className="hidden items-center justify-center rounded-full bg-cta px-4 py-1.5 text-sm font-medium text-canvas transition-colors hover:bg-cta-hover sm:inline-flex"
          >
            Mulai Order
          </motion.a>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-12 w-12 min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-line-strong hover:text-foreground active:bg-surface md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-white/[0.08] bg-canvas/96 shadow-[0_24px_48px_rgba(0,0,0,0.65)] backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1.5 px-5 pb-5 pt-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-[48px] items-center rounded-xl px-3.5 text-[15px] font-medium text-muted transition-colors hover:bg-surface hover:text-foreground active:bg-surface"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <motion.a
                  href="#order"
                  onClick={closeMenu}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={snappySpring}
                  className="flex min-h-[48px] items-center justify-center rounded-full bg-cta px-4 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-cta-hover"
                >
                  Mulai Order
                </motion.a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
