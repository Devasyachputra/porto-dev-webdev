export type ServiceCategoryId = 'bisnis' | 'mahasiswa';

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  features: string[];
  isAddon?: boolean;
  featured?: boolean;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  briefPlaceholder: string;
  packages: ServicePackage[];
}

export const CUSTOM_PACKAGE_ID = 'konsultasi-custom';
export const CUSTOM_PACKAGE_LABEL = 'Konsultasi / Custom';
export const ADDON_LABEL = 'Add-on Penjelasan Kode';
export const ADDON_PRICE = '+Rp35.000';

export const PRICE_NOTE =
  '*Harga akhir menyesuaikan tingkat kesulitan, jumlah fitur, dan deadline (tersedia opsi express untuk deadline mepet).';

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'bisnis',
    label: 'Website Bisnis & UMKM',
    briefPlaceholder:
      'Contoh: Saya punya usaha kedai kopi, butuh landing page untuk promo menu dan tombol order ke WhatsApp. Referensi desain: ...',
    packages: [
      {
        id: 'landing-page',
        name: 'Landing Page',
        price: 'Mulai Rp450.000',
        features: [
          '1 halaman promosi responsif (HP & laptop)',
          'Integrasi tombol order langsung ke WhatsApp',
          'Gratis revisi minor 2x',
        ],
      },
      {
        id: 'company-profile',
        name: 'Company Profile',
        price: 'Mulai Rp850.000',
        featured: true,
        features: [
          '3–5 halaman lengkap (profil, layanan, katalog, kontak)',
          'Desain rapi sesuai identitas bisnis',
          'Gratis revisi minor 2x',
        ],
      },
      {
        id: 'web-app-custom',
        name: 'Web App Custom',
        price: 'Mulai Rp1.500.000+',
        features: [
          'Sistem fullstack custom (React, Node.js, MySQL)',
          'Dashboard admin & fitur sesuai kebutuhan bisnis',
          'Konsultasi alur sistem gratis',
        ],
      },
    ],
  },
  {
    id: 'mahasiswa',
    label: 'Tugas Web Mahasiswa',
    briefPlaceholder:
      'Contoh: Tugas mata kuliah Pemrograman Web, bikin sistem CRUD data buku pakai PHP + MySQL, wajib ada login. Lampiran soal menyusul via WA.',
    packages: [
      {
        id: 'fixing-bug',
        name: 'Fixing Bug & Revisi',
        price: 'Mulai Rp35.000',
        features: [
          'Perbaikan error HTML/CSS/JS, React, Node.js, atau MySQL',
          'Rapikan tampilan responsif HP & laptop',
        ],
      },
      {
        id: 'web-statis',
        name: 'Web Statis',
        price: 'Mulai Rp75.000',
        features: ['1–3 halaman HTML, CSS, JavaScript', 'Kode bersih dan terstruktur'],
      },
      {
        id: 'web-dinamis',
        name: 'Web Dinamis / CRUD',
        price: 'Mulai Rp200.000',
        featured: true,
        features: [
          'Fullstack React / Node.js / PHP + Database MySQL',
          'Fitur login, CRUD, dan tampilan responsif',
        ],
      },
      {
        id: 'addon-penjelasan-kode',
        name: ADDON_LABEL,
        price: ADDON_PRICE,
        isAddon: true,
        features: ['Ringkasan alur kode agar siap saat presentasi/demo dosen'],
      },
    ],
  },
];

export function getCategory(id: ServiceCategoryId): ServiceCategory {
  const category = serviceCategories.find((item) => item.id === id);
  if (!category) {
    throw new Error(`Kategori layanan tidak dikenal: ${id}`);
  }
  return category;
}

export function getSelectablePackages(id: ServiceCategoryId): ServicePackage[] {
  return getCategory(id).packages.filter((pkg) => !pkg.isAddon);
}
