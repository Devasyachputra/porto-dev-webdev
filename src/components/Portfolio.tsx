import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioItems, type PortfolioItem } from '../data/portfolio';
import {
  SECTION_VIEWPORT,
  sectionContainerVariants,
  sectionItemVariants,
  snappySpring,
} from '../lib/motion';

function formatDisplayHost(url?: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

function BrowserPlaceholder({ title, demoUrl }: { title: string; demoUrl?: string }) {
  const host = formatDisplayHost(demoUrl);

  return (
    <div
      className="flex w-full flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-canvas"
      role="img"
      aria-label={`Pratinjau ${title}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <div className="ml-2 flex h-5 min-w-0 flex-1 items-center rounded-md border border-line bg-surface px-2.5">
          {host && <span className="truncate font-mono text-[10px] text-muted">{host}</span>}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] font-medium text-foreground/80">{title}</span>
          <span className="h-2 w-14 rounded-full bg-accent/35" />
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <span className="block h-2 w-10 rounded bg-muted/35" />
            <span className="mt-2 block h-3.5 w-12 rounded bg-accent/45" />
          </div>
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <span className="block h-2 w-8 rounded bg-muted/35" />
            <span className="mt-2 block h-3.5 w-11 rounded bg-foreground/25" />
          </div>
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <span className="block h-2 w-9 rounded bg-muted/35" />
            <span className="mt-2 block h-3.5 w-10 rounded bg-foreground/25" />
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-line bg-surface/75 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="h-2.5 w-2/5 rounded bg-foreground/25" />
            <span className="h-2.5 w-12 rounded bg-accent-tint" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="h-2.5 w-1/2 rounded bg-muted/25" />
            <span className="h-2.5 w-10 rounded bg-accent-tint" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioCard({
  item,
  featuredLayout,
  reducedMotion,
}: {
  item: PortfolioItem;
  featuredLayout: boolean;
  reducedMotion: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageFailed = !item.image || failedSrc === item.image;

  return (
    <motion.article
      variants={reducedMotion ? undefined : sectionItemVariants}
      whileHover={reducedMotion ? undefined : { y: -3 }}
      transition={snappySpring}
      className={`group overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong ${
        featuredLayout ? 'flex flex-col lg:grid lg:grid-cols-12' : 'flex flex-col'
      }`}
    >
      <div
        className={`flex min-w-0 items-center justify-center border-b border-line bg-[#0F1115] p-4 sm:p-6 ${
          featuredLayout ? 'lg:col-span-7 lg:border-b-0 lg:border-r' : ''
        }`}
      >
        {imageFailed ? (
          <BrowserPlaceholder title={item.title} demoUrl={item.demoUrl} />
        ) : (
          <img
            src={item.image}
            alt={`Tampilan ${item.title}`}
            loading="lazy"
            onError={() => setFailedSrc(item.image)}
            className="block h-auto w-full max-w-full rounded-lg border border-white/[0.08] object-contain shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-[1.01]"
          />
        )}
      </div>

      <div
        className={`flex min-w-0 flex-1 flex-col ${
          featuredLayout ? 'justify-center p-6 sm:p-8 lg:col-span-5' : 'p-6'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">{item.category}</span>
          {featuredLayout && (
            <>
              <span className="text-muted/40" aria-hidden="true">
                ·
              </span>
              <span className="rounded-md border border-accent/30 bg-accent-tint px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                Featured Project
              </span>
            </>
          )}
        </div>

        <h3
          className={`mt-2.5 font-bold leading-snug text-foreground ${
            featuredLayout ? 'text-xl sm:text-2xl' : 'text-lg'
          }`}
        >
          {item.title}
        </h3>

        <p className={`mt-2.5 text-sm leading-relaxed text-muted ${featuredLayout ? 'sm:text-[15px]' : 'flex-1'}`}>
          {item.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {item.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        {item.demoUrl && (
          <div className={featuredLayout ? 'mt-7' : 'mt-5'}>
            <motion.a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reducedMotion ? undefined : { scale: 1.02 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm transition-colors sm:min-h-[42px] ${
                featuredLayout
                  ? 'w-full bg-cta font-semibold text-canvas hover:bg-cta-hover sm:w-fit'
                  : 'w-fit border border-line-strong bg-secondary font-medium text-secondary-fg hover:border-white/20 hover:text-foreground'
              }`}
            >
              Lihat Demo
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Portfolio() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const itemCount = portfolioItems.length;
  const isSingleFeatured = itemCount === 1;

  const containerLayoutClass = isSingleFeatured
    ? 'w-full'
    : itemCount === 2
      ? 'mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2'
      : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="portofolio" className="scroll-mt-16 overflow-x-clip bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="// Portofolio"
          title="Hasil Kerja Terbaru"
          description="Proyek aplikasi web dan website yang dibangun dengan tampilan bersih serta responsif di semua perangkat."
        />
        <motion.div
          variants={prefersReducedMotion ? undefined : sectionContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={SECTION_VIEWPORT}
          className={containerLayoutClass}
        >
          {portfolioItems.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              featuredLayout={isSingleFeatured}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
