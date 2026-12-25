import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { snappySpring } from '../lib/motion';

const techStack = ['React', 'Node.js', 'MySQL', 'TypeScript', 'HTML/CSS'] as const;

type ScenarioId = 'deadline' | 'umkm';
type ChatSender = 'client' | 'dev';

interface ChatMessage {
  id: string;
  sender: ChatSender;
  text: string;
}

interface QuickReplyOption {
  id: string;
  question: string;
  answer: string;
}

interface ChatScenario {
  id: ScenarioId;
  tabLabel: string;
  initialMessages: readonly [ChatMessage, ChatMessage, ChatMessage, ChatMessage];
  quickReplies: readonly QuickReplyOption[];
}

const chatScenarios: Record<ScenarioId, ChatScenario> = {
  deadline: {
    id: 'deadline',
    tabLabel: 'Tugas & Bug',
    initialMessages: [
      {
        id: 'dl-1',
        sender: 'client',
        text: 'Kak, besok siang demo tugas web CRUD tapi query-nya masih error terus. Bisa dibantu malam ini?',
      },
      {
        id: 'dl-2',
        sender: 'dev',
        text: 'Aman, kirim aja ZIP project-nya. Malam ini kita beresin bug-nya sekalian kubuatkan ringkasan alur kode buat presentasi.',
      },
      {
        id: 'dl-3',
        sender: 'client',
        text: 'Oke siap. Kalau mulai sekarang sistem pembayarannya gimana?',
      },
      {
        id: 'dl-4',
        sender: 'dev',
        text: 'Mulai cukup DP 50%. Nanti kamu cek live preview-nya dulu sampai beres, baru pelunasan.',
      },
    ],
    quickReplies: [
      {
        id: 'dl-q1',
        question: 'Privasi data aman?',
        answer: '100% rahasia. Identitas maupun source code kamu tidak akan dipublikasikan ke mana pun.',
      },
      {
        id: 'dl-q2',
        question: 'Termasuk revisi?',
        answer: 'Sudah termasuk gratis revisi minor 2x sampai tampilannya sesuai brief awal.',
      },
    ],
  },
  umkm: {
    id: 'umkm',
    tabLabel: 'Web UMKM',
    initialMessages: [
      {
        id: 'um-1',
        sender: 'client',
        text: 'Halo, usaha saya butuh landing page katalog yang langsung nyambung ke WhatsApp, tapi belum punya konsep teknis.',
      },
      {
        id: 'um-2',
        sender: 'dev',
        text: 'Tenang, cukup kirim foto produk dan daftar harga. Struktur halaman, tampilan rapi di HP, sampai tombol order WA kami yang siapkan.',
      },
      {
        id: 'um-3',
        sender: 'client',
        text: 'Kalau dibuka dari link bio Instagram di HP pelanggan ringan tidak?',
      },
      {
        id: 'um-4',
        sender: 'dev',
        text: 'Dijamin ringan dan responsif di semua ukuran layar HP. Paket mulai Rp450.000 sudah termasuk revisi minor 2x.',
      },
    ],
    quickReplies: [
      {
        id: 'um-q1',
        question: 'Bisa bantu domain?',
        answer: 'Bisa, nanti kami bantu setup domain .com / .id sekaligus deploy sampai siap dipakai.',
      },
      {
        id: 'um-q2',
        question: 'Sistem bayarnya?',
        answer: 'DP 50% di awal pengerjaan, pelunasan setelah kamu cek langsung live preview website-nya.',
      },
    ],
  },
};

const marqueeItems = [
  'Kode bersih & terstruktur, bukan hasil generate asal jadi',
  'Landing page bisnis siap pasang di bio Instagram',
  'Fixing bug & tugas web kuliah tepat waktu',
  'Sistem DP 50% — cek live preview dulu baru pelunasan',
  'Responsif mulus dari layar mobile 360px hingga desktop',
  'Opsional ringkasan alur kode untuk persiapan demo dosen',
] as const;

function HandDrawnUnderline({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 220 10"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-0.5 left-0 h-2 w-full overflow-visible sm:h-2.5"
    >
      <motion.path
        d="M2 7.2C64 2.4 148 1.9 218 5.8"
        stroke="#7B96B2"
        strokeWidth="2"
        strokeLinecap="round"
        initial={reducedMotion ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function HeroMarquee({ reducedMotion }: { reducedMotion: boolean }) {
  const isPausedRef = useRef(false);
  const progress = useMotionValue(0);
  const x = useTransform(progress, (value) => `-${value}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || isPausedRef.current) return;
    const safeDelta = Math.min(delta, 64);
    const next = progress.get() + (safeDelta / 36000) * 50;
    progress.set(next >= 50 ? next - 50 : next);
  });

  const handleMouseEnter = () => {
    isPausedRef.current = true;
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={handleMouseEnter}
      onBlurCapture={handleMouseLeave}
      className="group relative w-full overflow-hidden border-y border-line bg-surface/45 py-3"
      aria-label="Highlight layanan dev_webdev"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-canvas to-transparent sm:w-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-canvas to-transparent sm:w-20"
        aria-hidden="true"
      />

      <motion.div style={reducedMotion ? undefined : { x }} className="flex w-max items-center will-change-transform">
        {[0, 1].map((copyIndex) => (
          <ul
            key={copyIndex}
            aria-hidden={copyIndex === 1 ? 'true' : undefined}
            className={`flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9 ${
              reducedMotion && copyIndex === 1 ? 'hidden' : ''
            }`}
          >
            {marqueeItems.map((item) => (
              <li
                key={`${copyIndex}-${item}`}
                className="flex items-center gap-3.5 font-mono text-xs text-muted transition-colors group-hover:text-foreground"
              >
                <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeScenarioId, setActiveScenarioId] = useState<ScenarioId>('deadline');
  const [runKey, setRunKey] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [usedReplyIds, setUsedReplyIds] = useState<string[]>([]);

  const timeoutsRef = useRef<number[]>([]);
  const chatViewportRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = useCallback(() => {
    timeoutsRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timeoutsRef.current = [];
  }, []);

  const schedule = useCallback((callback: () => void, delayMs: number) => {
    const id = window.setTimeout(callback, delayMs);
    timeoutsRef.current.push(id);
  }, []);

  const activeScenario = chatScenarios[activeScenarioId];

  useEffect(() => {
    clearTimers();
    const scenario = chatScenarios[activeScenarioId];
    const [m1, m2, m3, m4] = scenario.initialMessages;

    setUsedReplyIds([]);

    if (prefersReducedMotion) {
      setMessages([m1, m2, m3, m4]);
      setIsTyping(false);
      return clearTimers;
    }

    setMessages([]);
    setIsTyping(false);

    schedule(() => {
      setMessages([m1]);
    }, 180);

    schedule(() => {
      setIsTyping(true);
    }, 760);

    schedule(() => {
      setIsTyping(false);
      setMessages([m1, m2]);
    }, 1950);

    schedule(() => {
      setMessages([m1, m2, m3]);
    }, 2800);

    schedule(() => {
      setIsTyping(true);
    }, 3350);

    schedule(() => {
      setIsTyping(false);
      setMessages([m1, m2, m3, m4]);
    }, 4500);

    return clearTimers;
  }, [activeScenarioId, runKey, prefersReducedMotion, clearTimers, schedule]);

  useEffect(() => {
    const viewport = chatViewportRef.current;
    if (!viewport || window.innerWidth < 640) return;
    viewport.scrollTo({
      top: viewport.scrollHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [messages.length, isTyping, prefersReducedMotion]);

  const handleSelectScenario = (nextId: ScenarioId) => {
    if (nextId === activeScenarioId) {
      setRunKey((prev) => prev + 1);
      return;
    }
    setActiveScenarioId(nextId);
  };

  const handleReplay = () => {
    setRunKey((prev) => prev + 1);
  };

  const handleQuickReply = (option: QuickReplyOption) => {
    if (usedReplyIds.includes(option.id)) return;

    clearTimers();
    setUsedReplyIds((prev) => [...prev, option.id]);

    const clientFollowUp: ChatMessage = {
      id: `${option.id}-q`,
      sender: 'client',
      text: option.question,
    };

    const devAnswer: ChatMessage = {
      id: `${option.id}-a`,
      sender: 'dev',
      text: option.answer,
    };

    setMessages((prev) => {
      const base =
        prev.length < activeScenario.initialMessages.length ? [...activeScenario.initialMessages] : [...prev];
      return [...base, clientFollowUp];
    });

    if (prefersReducedMotion) {
      setIsTyping(false);
      setMessages((prev) => [...prev, devAnswer]);
      return;
    }

    setIsTyping(true);
    schedule(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, devAnswer]);
    }, 950);
  };

  const availableReplies = activeScenario.quickReplies.filter((item) => !usedReplyIds.includes(item.id));

  return (
    <section id="top" className="relative overflow-x-clip bg-canvas">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-9 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 text-left"
        >
          <h1 className="text-[1.875rem] font-extrabold leading-[1.08] tracking-tight text-foreground min-[400px]:text-[2.1rem] sm:text-5xl sm:leading-[1.08] lg:text-[3.35rem]">
            Website{' '}
            <span className="relative inline-block whitespace-nowrap pb-1">
              <span className="relative z-10">Siap Jualan</span>
              <HandDrawnUnderline reducedMotion={prefersReducedMotion} />
            </span>{' '}
            &amp; Solusi Tugas Web Kuliah
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-lg">
            Bangun website bisnis yang rapi, ringan di HP, dan langsung terhubung ke WhatsApp — atau selesaikan tugas
            web kuliah tepat waktu bersama <span className="font-mono font-medium text-foreground">dev_webdev</span>.
          </p>

          <ul
            className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted sm:text-[13px]"
            aria-label="Tech stack"
          >
            {techStack.map((tech, index) => (
              <li key={tech} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span className="select-none text-muted/45" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <motion.a
              href="#order"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-cta-hover sm:w-auto sm:text-base"
            >
              Order via Form
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </motion.a>
            <motion.a
              href="#layanan"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-line-strong bg-secondary px-6 py-3.5 text-sm font-medium text-secondary-fg transition-colors hover:border-white/20 hover:text-foreground sm:w-auto sm:text-base"
            >
              Lihat Pricelist
            </motion.a>
          </div>
        </motion.div>

        <div className="min-w-0">
          <div className="w-full sm:mx-auto sm:max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              {/* Mobile: 2-row header (Row 1: profile + replay, Row 2: full-width tab switcher). Desktop (sm+): single clean row */}
              <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-line px-4 py-3.5 sm:flex sm:items-center sm:justify-between sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-status" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-semibold sm:text-[13px]">
                      <span className="text-muted">dev_</span>
                      <span className="text-foreground">webdev</span>
                    </p>
                    <p className="truncate text-[11px]">
                      {isTyping ? (
                        <span className="text-accent">sedang mengetik...</span>
                      ) : (
                        <span className="text-muted">Online via WhatsApp</span>
                      )}
                    </p>
                  </div>
                </div>

                <div
                  className="order-3 col-span-2 grid w-full grid-cols-2 gap-1.5 rounded-xl border border-line bg-canvas p-1 sm:order-2 sm:ml-auto sm:inline-flex sm:w-auto sm:gap-1 sm:rounded-lg sm:p-0.5"
                  role="tablist"
                  aria-label="Pilih topik chat"
                >
                  {(['deadline', 'umkm'] as const).map((id) => {
                    const scenario = chatScenarios[id];
                    const isActive = activeScenarioId === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => handleSelectScenario(id)}
                        className={`inline-flex min-h-[48px] items-center justify-center rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:rounded-md sm:px-2.5 sm:py-1 ${
                          isActive
                            ? 'border border-accent/30 bg-accent-tint text-foreground'
                            : 'border border-transparent text-muted hover:text-foreground'
                        }`}
                      >
                        {scenario.tabLabel}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleReplay}
                  className="order-2 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-muted transition-colors hover:border-line-strong hover:text-foreground sm:order-3 sm:h-8 sm:w-8 sm:rounded-lg"
                  aria-label="Putar ulang percakapan"
                  title="Putar ulang percakapan"
                >
                  <RotateCcw className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Mobile: natural content height (no scroll-in-scroll trap). Desktop (sm+): fixed height with thin dark scrollbar */}
              <div
                ref={chatViewportRef}
                aria-live="polite"
                className="min-h-[268px] space-y-3 bg-canvas/65 px-4 py-4 sm:thin-scrollbar sm:h-[300px] sm:min-h-0 sm:overflow-y-auto sm:px-5"
              >
                <AnimatePresence initial={false}>
                  {messages.map((msg) => {
                    const isClient = msg.sender === 'client';
                    return (
                      <motion.div
                        key={msg.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className={`flex ${isClient ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                            isClient
                              ? 'rounded-br-sm border border-accent/25 bg-accent-tint text-foreground'
                              : 'rounded-bl-sm border border-line bg-surface text-foreground'
                          }`}
                        >
                          <p className="break-words">{msg.text}</p>
                        </div>
                      </motion.div>
                    );
                  })}

                  {isTyping && (
                    <motion.div
                      key="typing-indicator"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.12 } }}
                      transition={{ duration: 0.18 }}
                      className="flex justify-start"
                    >
                      <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-line bg-surface px-3.5 py-2.5">
                        <span className="flex items-center gap-1" aria-hidden="true">
                          {[0, 1, 2].map((dot) => (
                            <motion.span
                              key={dot}
                              className="h-1.5 w-1.5 rounded-full bg-accent"
                              animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                              transition={{
                                duration: 0.75,
                                repeat: Infinity,
                                delay: dot * 0.15,
                                ease: 'easeInOut',
                              }}
                            />
                          ))}
                        </span>
                        <span className="font-mono text-[11px] text-muted">sedang mengetik...</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-t border-line bg-surface px-4 py-3 sm:px-5">
                {availableReplies.length > 0 ? (
                  <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center">
                    {availableReplies.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleQuickReply(option)}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-line-strong bg-secondary px-3.5 py-2 text-center text-xs font-medium text-secondary-fg transition-colors hover:border-accent/50 hover:text-foreground sm:min-h-0 sm:rounded-full sm:py-1.5"
                      >
                        {option.question}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex min-h-[48px] items-center justify-between gap-2 sm:min-h-0">
                    <span className="text-xs text-muted">Siap mulai diskusi proyekmu?</span>
                    <a
                      href="#order"
                      className="inline-flex min-h-[48px] items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover sm:min-h-0"
                    >
                      Isi form brief
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <HeroMarquee reducedMotion={prefersReducedMotion} />
    </section>
  );
}
