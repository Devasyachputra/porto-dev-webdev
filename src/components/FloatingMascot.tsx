import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion';
import { X } from 'lucide-react';

const MASCOT_MESSAGE = 'Lagi pusing error atau mau bikin web? Chat yuk!';

interface FloatingMascotProps {
  elevatedOnMobile?: boolean;
}

export default function FloatingMascot({ elevatedOnMobile = false }: FloatingMascotProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const [isBlinking, setIsBlinking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoBubbleOpen, setIsAutoBubbleOpen] = useState(false);
  const [isOrderInView, setIsOrderInView] = useState(false);

  const pupilX = useSpring(0, { stiffness: 280, damping: 24, mass: 0.6 });
  const pupilY = useSpring(0, { stiffness: 280, damping: 24, mass: 0.6 });

  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setIsAutoBubbleOpen(true);
    }, 4000);

    const hideTimer = window.setTimeout(() => {
      setIsAutoBubbleOpen(false);
    }, 9500);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkCycle = 0;
    let nextTimer: number | undefined;
    let openTimer: number | undefined;
    let secondBlinkTimer: number | undefined;
    let secondOpenTimer: number | undefined;

    const scheduleBlink = () => {
      const delay = 3100 + ((blinkCycle * 850) % 2200);
      nextTimer = window.setTimeout(() => {
        blinkCycle += 1;
        setIsBlinking(true);

        openTimer = window.setTimeout(() => {
          setIsBlinking(false);

          if (blinkCycle % 4 === 0) {
            secondBlinkTimer = window.setTimeout(() => {
              setIsBlinking(true);
              secondOpenTimer = window.setTimeout(() => {
                setIsBlinking(false);
                scheduleBlink();
              }, 120);
            }, 110);
          } else {
            scheduleBlink();
          }
        }, 135);
      }, delay);
    };

    scheduleBlink();

    return () => {
      if (nextTimer !== undefined) window.clearTimeout(nextTimer);
      if (openTimer !== undefined) window.clearTimeout(openTimer);
      if (secondBlinkTimer !== undefined) window.clearTimeout(secondBlinkTimer);
      if (secondOpenTimer !== undefined) window.clearTimeout(secondOpenTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mediaQuery.matches) return;

    const handleMouseMove = (event: MouseEvent) => {
      const el = buttonRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const distance = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.5;
      const factor = Math.min(distance / 220, 1) * maxOffset;

      pupilX.set((dx / distance) * factor);
      pupilY.set((dy / distance) * factor);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion, pupilX, pupilY]);

  useEffect(() => {
    const orderSection = document.getElementById('order');
    if (!orderSection || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setIsOrderInView(entry.isIntersecting);
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    observer.observe(orderSection);
    return () => observer.disconnect();
  }, []);

  const scrollToOrder = () => {
    setIsAutoBubbleOpen(false);
    setIsHovered(false);
    document.getElementById('order')?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleCloseBubble = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsAutoBubbleOpen(false);
    setIsHovered(false);
  };

  const showBubble = !isOrderInView && (isHovered || isAutoBubbleOpen);
  const mobileBottomClass = elevatedOnMobile
    ? 'bottom-[calc(5.25rem+env(safe-area-inset-bottom))]'
    : 'bottom-[calc(1.125rem+env(safe-area-inset-bottom))]';

  return (
    <AnimatePresence>
      {!isOrderInView && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 16 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`fixed right-5 z-40 transition-[bottom] duration-300 ease-out md:bottom-6 md:right-6 ${mobileBottomClass}`}
        >
          <AnimatePresence>
            {showBubble && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 380, damping: 25 }}
                style={{ transformOrigin: 'bottom right' }}
                className="absolute bottom-full right-1.5 pb-2.5 sm:right-4 sm:pb-3"
              >
                <div className="relative w-[204px] rounded-2xl border border-line-strong bg-surface p-3 pr-8 text-left shadow-[0_14px_34px_rgba(0,0,0,0.65)] sm:w-[236px]">
                  <button
                    type="button"
                    onClick={scrollToOrder}
                    className="block text-left text-xs font-medium leading-relaxed text-foreground transition-colors hover:text-accent-hover"
                  >
                    {MASCOT_MESSAGE}
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseBubble}
                    aria-label="Tutup pesan maskot"
                    className="absolute right-1 top-1 inline-flex h-7 w-7 items-center justify-center rounded-lg text-muted transition-colors hover:bg-canvas hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[5px] right-3.5 h-2.5 w-2.5 rotate-45 border-b border-r border-line-strong bg-surface"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            ref={buttonRef}
            type="button"
            onClick={scrollToOrder}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            aria-label="Butuh bantuan web atau tugas? Lompat ke form order"
            animate={
              prefersReducedMotion
                ? { y: 0 }
                : {
                    y: [0, -3, 0],
                  }
            }
            whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
            transition={{
              y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              scale: { type: 'spring', stiffness: 420, damping: 22 },
            }}
            className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-line-strong bg-surface shadow-[0_10px_28px_rgba(0,0,0,0.6)] transition-colors hover:border-accent/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:h-14 md:w-14"
          >
            <svg viewBox="0 0 64 64" className="h-9 w-9 md:h-12 md:w-12" aria-hidden="true">
              {/* Top antenna */}
              <line x1="32" y1="11" x2="32" y2="5.5" stroke="#5A718A" strokeWidth="2.1" strokeLinecap="round" />
              <circle cx="32" cy="4.2" r="2.2" fill="#7B96B2" />

              {/* Side ears / ports */}
              <rect x="4" y="25.5" width="3.5" height="10" rx="1.75" fill="#262A34" />
              <rect x="56.5" y="25.5" width="3.5" height="10" rx="1.75" fill="#262A34" />

              {/* Rounded box mascot body */}
              <rect
                x="7"
                y="11"
                width="50"
                height="46"
                rx="14"
                fill="#14161B"
                stroke="#7B96B2"
                strokeOpacity="0.65"
                strokeWidth="1.8"
              />
              {/* Inner dark screen face */}
              <rect x="11.5" y="15.5" width="41" height="37" rx="10" fill="#0C0D10" />

              {/* Left Eye centered at (22.5, 26.5) */}
              <g transform="translate(22.5, 26.5)">
                <motion.g
                  animate={{ scaleY: isBlinking ? 0.1 : 1 }}
                  transition={{ duration: 0.08 }}
                >
                  <ellipse cx="0" cy="0" rx="5.3" ry="5.7" fill="#F1F3F5" />
                  <motion.g style={{ x: pupilX, y: pupilY }}>
                    <circle cx="0" cy="0" r="3" fill="#7B96B2" />
                    <circle cx="0" cy="0" r="1.9" fill="#0C0D10" />
                    <circle cx="-1" cy="-1.2" r="0.95" fill="#FFFFFF" />
                  </motion.g>
                </motion.g>
              </g>

              {/* Right Eye centered at (41.5, 26.5) */}
              <g transform="translate(41.5, 26.5)">
                <motion.g
                  animate={{ scaleY: isBlinking ? 0.1 : 1 }}
                  transition={{ duration: 0.08 }}
                >
                  <ellipse cx="0" cy="0" rx="5.3" ry="5.7" fill="#F1F3F5" />
                  <motion.g style={{ x: pupilX, y: pupilY }}>
                    <circle cx="0" cy="0" r="3" fill="#7B96B2" />
                    <circle cx="0" cy="0" r="1.9" fill="#0C0D10" />
                    <circle cx="-1" cy="-1.2" r="0.95" fill="#FFFFFF" />
                  </motion.g>
                </motion.g>
              </g>

              {/* Calm steel-blue blush & smile */}
              <ellipse cx="15.5" cy="32.5" rx="2.2" ry="1.2" fill="#7B96B2" fillOpacity="0.22" />
              <ellipse cx="48.5" cy="32.5" rx="2.2" ry="1.2" fill="#7B96B2" fillOpacity="0.22" />
              <path
                d="M29.5 32.8 Q32 35.1 34.5 32.8"
                fill="none"
                stroke="#7B96B2"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

              {/* Crisp </> code emblem */}
              <g
                fill="none"
                stroke="#7B96B2"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22.5 40.5 L18 44 L22.5 47.5" />
                <path d="M34 39.5 L30 48.5" stroke="#8B92A0" />
                <path d="M41.5 40.5 L46 44 L41.5 47.5" />
              </g>
            </svg>

            {/* Calm online dot */}
            <span
              className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full border-2 border-surface bg-status"
              aria-hidden="true"
            />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
