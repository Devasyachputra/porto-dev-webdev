import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, CheckCircle2, ClipboardCopy, Info, MessageCircle, Send } from 'lucide-react';
import MicroConfetti from './MicroConfetti';
import SectionHeading from './SectionHeading';
import {
  ADDON_LABEL,
  ADDON_PRICE,
  CUSTOM_PACKAGE_ID,
  CUSTOM_PACKAGE_LABEL,
  getCategory,
  getSelectablePackages,
  serviceCategories,
  type ServiceCategoryId,
} from '../data/services';
import { SECTION_VIEWPORT, snappySpring, softSpring } from '../lib/motion';
import {
  ORDER_FIELD_ORDER,
  buildOrderMessage,
  copyToClipboard,
  getPackageLabel,
  openWhatsApp,
  validateOrder,
  type OrderField,
  type OrderFormValues,
} from '../lib/order';

interface OrderFormProps {
  values: OrderFormValues;
  onChange: (values: OrderFormValues) => void;
  selectionKey: number;
  onNotify?: (message: string) => void;
}

type CopyStatus = 'idle' | 'copied' | 'failed';

const MAX_BRIEF_LENGTH = 1500;

const fieldIds: Record<OrderField, string> = {
  name: 'order-name',
  category: 'order-category-bisnis',
  packageId: 'order-package',
  deadline: 'order-deadline',
  brief: 'order-brief',
};

const inputBase =
  'min-h-[48px] w-full rounded-xl border bg-canvas px-4 py-3 text-base text-foreground placeholder:text-muted/55 transition-colors focus:outline-none focus:ring-2';

function inputClass(hasError: boolean): string {
  return `${inputBase} ${
    hasError
      ? 'border-red-400/80 focus:border-red-400 focus:ring-red-400/30'
      : 'border-line-strong hover:border-white/20 focus:border-accent focus:ring-accent/20'
  }`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export default function OrderForm({ values, onChange, selectionKey, onNotify }: OrderFormProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<OrderField, boolean>>>({});
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const [copyBurstKey, setCopyBurstKey] = useState(0);

  const errors = validateOrder(values);
  const isValid = Object.keys(errors).length === 0;
  const message = isValid ? buildOrderMessage(values) : '';

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const visibleError = (field: OrderField): string | undefined =>
    submitAttempted || touched[field] ? errors[field] : undefined;

  const markTouched = (field: OrderField) => setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));

  const updateField =
    (field: 'name' | 'deadline' | 'brief' | 'packageId') =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      onChange({ ...values, [field]: event.target.value });
    };

  const handleCategoryChange = (category: ServiceCategoryId) => {
    if (category === values.category) return;
    onChange({
      ...values,
      category,
      packageId: '',
      withAddon: category === 'mahasiswa' ? values.withAddon : false,
    });
    markTouched('category');
  };

  const focusFirstError = () => {
    const firstInvalid = ORDER_FIELD_ORDER.find((field) => errors[field]);
    if (!firstInvalid) return;
    const element = document.getElementById(fieldIds[firstInvalid]);
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const ensureValid = (): boolean => {
    setSubmitAttempted(true);
    if (!isValid) {
      focusFirstError();
      return false;
    }
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ensureValid()) return;
    openWhatsApp(message);
  };

  const handleCopy = async () => {
    if (!ensureValid()) return;
    const copied = await copyToClipboard(message);
    setCopyStatus(copied ? 'copied' : 'failed');
    if (copied) {
      setCopyBurstKey((prev) => prev + 1);
      onNotify?.('Format brief tersalin! Tinggal paste ke WA.');
    }
  };

  const packages = values.category ? getSelectablePackages(values.category) : [];
  const briefPlaceholder = values.category
    ? getCategory(values.category).briefPlaceholder
    : 'Ceritakan singkat kebutuhan website atau tugasmu: fitur, referensi desain, bahasa/framework yang diminta, dll.';

  const nameError = visibleError('name');
  const categoryError = visibleError('category');
  const packageError = visibleError('packageId');
  const deadlineError = visibleError('deadline');
  const briefError = visibleError('brief');

  return (
    <section id="order" className="scroll-mt-16 overflow-x-clip border-t border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6">
        <SectionHeading
          eyebrow="// Form Order"
          title="Kirim Brief via WhatsApp"
          description="Isi form singkat ini, pesan akan tersusun otomatis dan langsung terbuka di WhatsApp."
        />

        <motion.form
          noValidate
          onSubmit={handleSubmit}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={softSpring}
          className="rounded-2xl border border-line bg-surface p-5 sm:p-8"
          aria-describedby="order-form-note"
        >
          {values.category && values.packageId && (
            <div
              key={selectionKey}
              className="mb-6 flex items-start gap-3 rounded-xl border border-accent/35 bg-accent-tint px-4 py-3.5 motion-safe:animate-flash"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-foreground">
                <span className="text-muted">Paket terpilih: </span>
                <span className="font-semibold">{getPackageLabel(values.category, values.packageId)}</span>
                {values.withAddon && (
                  <span className="text-muted">
                    {' '}
                    + {ADDON_LABEL} <span className="font-mono text-accent">({ADDON_PRICE})</span>
                  </span>
                )}
              </p>
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label htmlFor={fieldIds.name} className="mb-2 block text-sm font-medium text-foreground">
                Nama / Nama Usaha <span className="text-accent">*</span>
              </label>
              <input
                id={fieldIds.name}
                type="text"
                autoComplete="name"
                maxLength={80}
                value={values.name}
                onChange={updateField('name')}
                onBlur={() => markTouched('name')}
                placeholder="Contoh: Budi / Kopi Senja"
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'order-name-error' : undefined}
                className={inputClass(Boolean(nameError))}
              />
              <FieldError id="order-name-error" message={nameError} />
            </div>

            <fieldset aria-describedby={categoryError ? 'order-category-error' : undefined}>
              <legend className="mb-2 block text-sm font-medium text-foreground">
                Kategori Layanan <span className="text-accent">*</span>
              </legend>
              <div className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2">
                {serviceCategories.map((category) => {
                  const checked = values.category === category.id;
                  return (
                    <label
                      key={category.id}
                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent/40 ${
                        checked
                          ? 'border-accent/50 bg-accent-tint text-foreground'
                          : categoryError
                            ? 'border-red-400/80 bg-canvas text-muted hover:text-foreground'
                            : 'border-line-strong bg-canvas text-muted hover:border-white/20 hover:text-foreground'
                      }`}
                    >
                      <input
                        id={`order-category-${category.id}`}
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={checked}
                        onChange={() => handleCategoryChange(category.id)}
                        aria-invalid={Boolean(categoryError)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                          checked ? 'border-accent' : 'border-muted/60'
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <span className="h-2 w-2 rounded-full bg-accent" />}
                      </span>
                      <span>{category.label}</span>
                    </label>
                  );
                })}
              </div>
              <FieldError id="order-category-error" message={categoryError} />
            </fieldset>

            <div>
              <label htmlFor={fieldIds.packageId} className="mb-2 block text-sm font-medium text-foreground">
                Pilihan Paket <span className="text-accent">*</span>
              </label>
              <select
                id={fieldIds.packageId}
                value={values.packageId}
                onChange={updateField('packageId')}
                onBlur={() => markTouched('packageId')}
                disabled={!values.category}
                aria-invalid={Boolean(packageError)}
                aria-describedby={packageError ? 'order-package-error' : undefined}
                className={`${inputClass(Boolean(packageError))} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%238B92A0'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[length:1.1rem] bg-[right_0.9rem_center] bg-no-repeat pr-10 disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <option value="">{values.category ? '— Pilih paket —' : 'Pilih kategori terlebih dahulu'}</option>
                {packages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} — {pkg.price}
                  </option>
                ))}
                {values.category && <option value={CUSTOM_PACKAGE_ID}>{CUSTOM_PACKAGE_LABEL}</option>}
              </select>
              <FieldError id="order-package-error" message={packageError} />
            </div>

            <div>
              <label htmlFor={fieldIds.deadline} className="mb-2 block text-sm font-medium text-foreground">
                Target Deadline <span className="text-accent">*</span>
              </label>
              <input
                id={fieldIds.deadline}
                type="text"
                maxLength={50}
                value={values.deadline}
                onChange={updateField('deadline')}
                onBlur={() => markTouched('deadline')}
                placeholder="Contoh: 3 hari lagi / 15 Jan 2027"
                aria-invalid={Boolean(deadlineError)}
                aria-describedby={deadlineError ? 'order-deadline-error' : undefined}
                className={inputClass(Boolean(deadlineError))}
              />
              <FieldError id="order-deadline-error" message={deadlineError} />
            </div>

            {values.category === 'mahasiswa' && (
              <label
                htmlFor="order-addon"
                className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border px-4 py-3.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent/40 ${
                  values.withAddon
                    ? 'border-accent/50 bg-accent-tint'
                    : 'border-dashed border-line-strong bg-canvas hover:border-white/20'
                }`}
              >
                <input
                  id="order-addon"
                  type="checkbox"
                  checked={values.withAddon}
                  onChange={(event) => onChange({ ...values, withAddon: event.target.checked })}
                  className="sr-only"
                />
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                    values.withAddon ? 'border-accent bg-accent text-canvas' : 'border-muted/60'
                  }`}
                  aria-hidden="true"
                >
                  {values.withAddon && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-sm">
                  <span className="font-medium text-foreground">
                    {ADDON_LABEL} <span className="font-mono text-accent">({ADDON_PRICE})</span>
                  </span>
                  <span className="mt-0.5 block text-muted">
                    Ringkasan alur kode agar siap saat presentasi/demo dosen.
                  </span>
                </span>
              </label>
            )}

            <div>
              <div className="mb-2 flex items-baseline justify-between gap-3">
                <label htmlFor={fieldIds.brief} className="block text-sm font-medium text-foreground">
                  Deskripsi Singkat / Brief <span className="text-accent">*</span>
                </label>
                <span className="font-mono text-[11px] text-muted" aria-hidden="true">
                  {values.brief.length}/{MAX_BRIEF_LENGTH}
                </span>
              </div>
              <textarea
                id={fieldIds.brief}
                rows={5}
                maxLength={MAX_BRIEF_LENGTH}
                value={values.brief}
                onChange={updateField('brief')}
                onBlur={() => markTouched('brief')}
                placeholder={briefPlaceholder}
                aria-invalid={Boolean(briefError)}
                aria-describedby={briefError ? 'order-brief-error' : undefined}
                className={`${inputClass(Boolean(briefError))} min-h-32 resize-y leading-relaxed`}
              />
              <FieldError id="order-brief-error" message={briefError} />
            </div>
          </div>

          {submitAttempted && !isValid && (
            <p role="alert" className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
              Lengkapi dulu kolom yang ditandai sebelum mengirim brief.
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:gap-3">
            <motion.button
              type="submit"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.015, y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={snappySpring}
              className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-xl bg-cta px-6 py-3.5 text-sm font-semibold text-canvas transition-colors hover:bg-cta-hover sm:text-base"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Kirim via WhatsApp
            </motion.button>

            <div className="relative flex">
              <MicroConfetti triggerKey={copyBurstKey} />
              <motion.button
                type="button"
                onClick={handleCopy}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.015, y: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={snappySpring}
                className={`inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-medium transition-colors sm:w-auto sm:text-base ${
                  copyStatus === 'copied'
                    ? 'border-accent/50 bg-accent-tint text-foreground'
                    : 'border-line-strong bg-secondary text-secondary-fg hover:border-white/20 hover:text-foreground'
                }`}
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    Tersalin!
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                    Salin Format Brief
                  </>
                )}
              </motion.button>
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {copyStatus === 'copied' ? 'Format brief tersalin ke clipboard.' : ''}
            {copyStatus === 'failed' ? 'Gagal menyalin otomatis.' : ''}
          </p>

          {copyStatus === 'failed' && (
            <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-amber-200">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Browser tidak mengizinkan salin otomatis. Buka pratinjau pesan di bawah lalu salin secara manual.
            </p>
          )}

          {isValid && (
            <details className="group mt-5 rounded-xl border border-line bg-canvas" open={copyStatus === 'failed' || undefined}>
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-medium text-muted transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
                <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
                Lihat pratinjau pesan
              </summary>
              <pre className="whitespace-pre-wrap break-words border-t border-line px-4 py-3 font-mono text-xs leading-relaxed text-foreground/90 select-all">
                {message}
              </pre>
            </details>
          )}

          <p id="order-form-note" className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            Jika WhatsApp tidak terbuka dari browser Instagram, gunakan tombol “Salin Format Brief” lalu tempel pesannya di
            chat WhatsApp 0812-1316-1559.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
