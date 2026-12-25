import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BadgeCheck, Briefcase, Check, GraduationCap, Plus, type LucideIcon } from 'lucide-react';
import MicroConfetti from './MicroConfetti';
import SectionHeading from './SectionHeading';
import {
  PRICE_NOTE,
  serviceCategories,
  type ServiceCategoryId,
  type ServicePackage,
} from '../data/services';
import {
  SECTION_VIEWPORT,
  sectionContainerVariants,
  sectionItemVariants,
  snappySpring,
  softSpring,
} from '../lib/motion';

interface ServicesPricingProps {
  selectedCategory: ServiceCategoryId | '';
  selectedPackageId: string;
  addonSelected: boolean;
  onSelectPackage: (categoryId: ServiceCategoryId, pkg: ServicePackage) => void;
}

const categoryIcons: Record<ServiceCategoryId, LucideIcon> = {
  bisnis: Briefcase,
  mahasiswa: GraduationCap,
};

const gridColumns: Record<ServiceCategoryId, string> = {
  bisnis: 'sm:grid-cols-2 lg:grid-cols-3',
  mahasiswa: 'sm:grid-cols-2 xl:grid-cols-4',
};

export default function ServicesPricing({
  selectedCategory,
  selectedPackageId,
  addonSelected,
  onSelectPackage,
}: ServicesPricingProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] = useState<ServiceCategoryId>('bisnis');
  const [burstKeys, setBurstKeys] = useState<Record<string, number>>({});

  const activeCategory = serviceCategories.find((category) => category.id === activeTab) ?? serviceCategories[0];

  const isSelected = (pkg: ServicePackage) => {
    if (selectedCategory !== activeCategory.id) return false;
    return pkg.isAddon ? addonSelected : selectedPackageId === pkg.id;
  };

  const handleChoosePackage = (pkg: ServicePackage) => {
    setBurstKeys((prev) => ({
      ...prev,
      [pkg.id]: (prev[pkg.id] ?? 0) + 1,
    }));
    onSelectPackage(activeCategory.id, pkg);
  };

  return (
    <section id="layanan" className="scroll-mt-16 overflow-x-clip bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="// Layanan & Pricelist"
          title="Pilih Paket Sesuai Kebutuhanmu"
          description="Harga transparan untuk bisnis maupun tugas kuliah. Klik “Pilih Paket Ini” dan form order akan terisi otomatis."
        />

        <motion.div
          role="tablist"
          aria-label="Kategori layanan"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={softSpring}
          className="mx-auto mb-10 grid max-w-xl grid-cols-2 gap-1.5 rounded-xl border border-line bg-surface p-1.5"
        >
          {serviceCategories.map((category) => {
            const Icon = categoryIcons[category.id];
            const isActive = category.id === activeTab;
            return (
              <motion.button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveTab(category.id)}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.01 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                transition={snappySpring}
                className={`flex min-h-[48px] items-center justify-center gap-2 rounded-lg border px-2.5 py-2.5 text-center text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                  isActive
                    ? 'border-accent/35 bg-accent-tint text-foreground'
                    : 'border-transparent text-muted hover:text-foreground'
                }`}
              >
                <Icon
                  className={`hidden h-4 w-4 shrink-0 min-[410px]:block ${isActive ? 'text-accent' : ''}`}
                  aria-hidden="true"
                />
                <span className="leading-snug">{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        <motion.div
          key={activeCategory.id}
          role="tabpanel"
          id={`panel-${activeCategory.id}`}
          aria-labelledby={`tab-${activeCategory.id}`}
          variants={prefersReducedMotion ? undefined : sectionContainerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView={prefersReducedMotion ? undefined : 'visible'}
          viewport={SECTION_VIEWPORT}
          className={`grid grid-cols-1 gap-5 ${gridColumns[activeCategory.id]}`}
        >
          {activeCategory.packages.map((pkg) => {
            const selected = isSelected(pkg);
            return (
              <motion.article
                key={pkg.id}
                variants={prefersReducedMotion ? undefined : sectionItemVariants}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                transition={snappySpring}
                className={`relative flex flex-col rounded-2xl border p-6 transition-colors ${
                  selected
                    ? 'border-accent/60 bg-surface'
                    : pkg.featured
                      ? 'border-accent/35 bg-surface hover:border-accent/55'
                      : pkg.isAddon
                        ? 'border-dashed border-line-strong bg-surface/65 hover:border-accent/40'
                        : 'border-line bg-surface hover:border-line-strong'
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-6 rounded-full border border-accent/35 bg-[#191D24] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                    Paling Diminati
                  </span>
                )}
                {pkg.isAddon && (
                  <span className="mb-3 inline-flex w-fit items-center gap-1 rounded-md bg-accent-tint px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Add-on
                  </span>
                )}

                <h3 className="text-lg font-bold text-foreground">{pkg.name}</h3>
                <p className="mt-2 font-mono text-xl font-bold text-foreground">{pkg.price}</p>

                <ul className="mt-5 flex-1 space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-6">
                  <MicroConfetti triggerKey={burstKeys[pkg.id] ?? 0} />
                  <motion.button
                    type="button"
                    onClick={() => handleChoosePackage(pkg)}
                    aria-label={`Pilih paket ${pkg.name}`}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    transition={snappySpring}
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm transition-colors ${
                      selected
                        ? 'border border-accent/45 bg-accent-tint font-medium text-foreground hover:border-accent/65'
                        : pkg.featured
                          ? 'bg-cta font-semibold text-canvas hover:bg-cta-hover'
                          : 'border border-line-strong bg-secondary font-medium text-secondary-fg hover:border-white/20 hover:text-foreground'
                    }`}
                  >
                    {selected ? (
                      <>
                        <BadgeCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                        Terpilih — Lanjut ke Form
                      </>
                    ) : (
                      'Pilih Paket Ini'
                    )}
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={SECTION_VIEWPORT}
          transition={softSpring}
          className="mt-8 text-center text-xs italic leading-relaxed text-muted sm:text-sm"
        >
          {PRICE_NOTE}
        </motion.p>
      </div>
    </section>
  );
}
