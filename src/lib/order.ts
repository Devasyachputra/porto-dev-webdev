import { WHATSAPP_NUMBER } from '../data/contact';
import {
  ADDON_LABEL,
  CUSTOM_PACKAGE_ID,
  CUSTOM_PACKAGE_LABEL,
  getCategory,
  type ServiceCategoryId,
} from '../data/services';

export interface OrderFormValues {
  name: string;
  category: ServiceCategoryId | '';
  packageId: string;
  deadline: string;
  withAddon: boolean;
  brief: string;
}

export type OrderField = 'name' | 'category' | 'packageId' | 'deadline' | 'brief';

export type OrderFormErrors = Partial<Record<OrderField, string>>;

export const ORDER_FIELD_ORDER: OrderField[] = ['name', 'category', 'packageId', 'deadline', 'brief'];

export const initialOrderValues: OrderFormValues = {
  name: '',
  category: '',
  packageId: '',
  deadline: '',
  withAddon: false,
  brief: '',
};

const MIN_BRIEF_LENGTH = 10;

export function validateOrder(values: OrderFormValues): OrderFormErrors {
  const errors: OrderFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = values.name.trim() ? 'Nama minimal 2 karakter.' : 'Nama / nama usaha wajib diisi.';
  }
  if (!values.category) {
    errors.category = 'Pilih kategori layanan.';
  }
  if (!values.packageId) {
    errors.packageId = values.category ? 'Pilih paket layanan.' : 'Pilih kategori terlebih dahulu.';
  }
  if (!values.deadline.trim()) {
    errors.deadline = 'Target deadline wajib diisi.';
  }
  const brief = values.brief.trim();
  if (!brief) {
    errors.brief = 'Deskripsi singkat / brief wajib diisi.';
  } else if (brief.length < MIN_BRIEF_LENGTH) {
    errors.brief = `Brief terlalu singkat (minimal ${MIN_BRIEF_LENGTH} karakter).`;
  }

  return errors;
}

export function getPackageLabel(category: ServiceCategoryId, packageId: string): string {
  if (packageId === CUSTOM_PACKAGE_ID) {
    return CUSTOM_PACKAGE_LABEL;
  }
  const pkg = getCategory(category).packages.find((item) => item.id === packageId);
  return pkg ? `${pkg.name} (${pkg.price})` : '-';
}

export function buildOrderMessage(values: OrderFormValues): string {
  if (!values.category) {
    return '';
  }

  const lines = [
    'Halo dev_WEBDEV, saya mau order/konsultasi:',
    '',
    `• Nama: ${values.name.trim()}`,
    `• Kategori: ${getCategory(values.category).label}`,
    `• Paket: ${getPackageLabel(values.category, values.packageId)}`,
  ];

  if (values.category === 'mahasiswa') {
    lines.push(`• ${ADDON_LABEL}: ${values.withAddon ? 'Ya' : 'Tidak'}`);
  }

  lines.push(`• Target Deadline: ${values.deadline.trim()}`, '• Detail Brief:', values.brief.trim());

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  const url = buildWhatsAppUrl(message);
  const newWindow = window.open(url, '_blank');
  if (newWindow) {
    newWindow.opener = null;
  } else {
    window.location.href = url;
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return legacyCopy(text);
    }
  }
  return legacyCopy(text);
}

function legacyCopy(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  document.body.removeChild(textarea);
  return copied;
}
