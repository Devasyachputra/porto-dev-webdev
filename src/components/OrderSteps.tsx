import { motion, useReducedMotion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import {
  SECTION_VIEWPORT,
  sectionContainerVariants,
  sectionItemVariants,
  snappySpring,
} from '../lib/motion';

interface OrderStep {
  number: string;
  title: string;
  description: string;
}

const steps: OrderStep[] = [
  {
    number: '01',
    title: 'Kirim Brief',
    description: 'Isi form di bawah atau kirim detail web/tugas via WhatsApp.',
  },
  {
    number: '02',
    title: 'Diskusi & Harga',
    description: 'Sepakati fitur, deadline, dan estimasi biaya.',
  },
  {
    number: '03',
    title: 'Bayar DP 50%',
    description: 'Pengerjaan langsung dimulai setelah konfirmasi DP.',
  },
  {
    number: '04',
    title: 'Preview & Pelunasan',
    description: 'Cek demo hasil, revisi minor (maks 2x), lunas lalu source code/web dikirim.',
  },
];

export default function OrderSteps() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section id="cara-order" className="scroll-mt-16 border-y border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="// Cara Order"
          title="4 Langkah Mudah Mulai Proyek"
          description="Proses jelas dari brief sampai serah terima, tanpa ribet."
        />
        <motion.ol
          variants={prefersReducedMotion ? undefined : sectionContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={SECTION_VIEWPORT}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step, index) => (
            <motion.li
              key={step.number}
              variants={prefersReducedMotion ? undefined : sectionItemVariants}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={snappySpring}
              className="relative rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-bold text-accent">{step.number}</span>
                {index < steps.length - 1 && (
                  <span className="hidden h-px flex-1 bg-line lg:block" aria-hidden="true" />
                )}
              </div>
              <h3 className="mt-4 text-base font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
