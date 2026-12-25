import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { faqItems } from '../data/faq';
import {
  SECTION_VIEWPORT,
  sectionContainerVariants,
  sectionItemVariants,
  snappySpring,
} from '../lib/motion';

export default function FaqSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  const toggle = (index: number) => setOpenIndex((prev) => (prev === index ? null : index));

  return (
    <section id="faq" className="scroll-mt-16 bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionHeading eyebrow="// FAQ & S&K" title="Pertanyaan yang Sering Ditanyakan" />
        <motion.div
          variants={prefersReducedMotion ? undefined : sectionContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={SECTION_VIEWPORT}
          className="space-y-3.5"
        >
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${baseId}-button-${index}`;
            const panelId = `${baseId}-panel-${index}`;
            return (
              <motion.div
                key={item.question}
                variants={prefersReducedMotion ? undefined : sectionItemVariants}
                className={`rounded-2xl border bg-surface transition-colors ${
                  isOpen ? 'border-accent/40' : 'border-line hover:border-line-strong'
                }`}
              >
                <h3>
                  <motion.button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
                    transition={snappySpring}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-sm font-semibold leading-snug text-foreground transition-colors hover:text-white sm:px-6 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent' : ''}`}
                      aria-hidden="true"
                    />
                  </motion.button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">{item.answer}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
