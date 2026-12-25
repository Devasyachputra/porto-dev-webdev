import { motion, useReducedMotion } from 'framer-motion';
import { Code2, RefreshCw, ShieldCheck, Wallet, type LucideIcon } from 'lucide-react';
import {
  SECTION_VIEWPORT,
  sectionContainerVariants,
  sectionItemVariants,
  snappySpring,
} from '../lib/motion';

interface TrustFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: TrustFeature[] = [
  {
    icon: Code2,
    title: 'Kode Rapi & Responsif',
    description: 'Tampilan mulus di layar HP maupun laptop.',
  },
  {
    icon: ShieldCheck,
    title: 'Privasi 100% Aman',
    description: 'Data, proyek, dan identitas klien dijaga kerahasiaannya.',
  },
  {
    icon: Wallet,
    title: 'Sistem DP 50% Aman',
    description: 'Pengerjaan dimulai setelah DP, pelunasan setelah cek preview demo.',
  },
  {
    icon: RefreshCw,
    title: 'Gratis Revisi Minor 2x',
    description: 'Termasuk pengecekan akhir sebelum serah terima file.',
  },
];

export default function TrustFeatures() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section aria-labelledby="keunggulan-title" className="border-y border-line bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2 id="keunggulan-title" className="sr-only">
          Keunggulan dev_webdev
        </h2>
        <motion.ul
          variants={prefersReducedMotion ? undefined : sectionContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={SECTION_VIEWPORT}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map(({ icon: Icon, title, description }) => (
            <motion.li
              key={title}
              variants={prefersReducedMotion ? undefined : sectionItemVariants}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={snappySpring}
              className="group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-accent-tint text-accent transition-colors group-hover:border-accent/35">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
