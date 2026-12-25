export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Bagaimana sistem pembayarannya?',
    answer:
      'Pembayaran menggunakan sistem DP 50% di awal sebelum pengerjaan dimulai, dan pelunasan 50% setelah klien mengecek preview/demo hasil.',
  },
  {
    question: 'Apakah dapat revisi?',
    answer:
      'Ya, setiap pemesanan sudah termasuk gratis revisi minor sebanyak 2x (penyesuaian teks, warna, atau layout kecil sesuai brief awal).',
  },
  {
    question: 'Bagaimana jika deadline sangat mepet?',
    answer:
      'Bisa dibantu dengan layanan Express (dikenakan biaya tambahan sesuai tingkat urgensi dan kompleksitas).',
  },
  {
    question: 'Apakah privasi klien tugas kuliah aman?',
    answer:
      '100% aman. Identitas dan detail tugas klien tidak akan dipublikasikan tanpa izin.',
  },
  {
    question: 'Apakah harga sudah termasuk domain dan hosting?',
    answer:
      'Harga paket adalah untuk jasa pembuatan dan source code. Jika butuh bantuan deploy (Vercel/hosting & domain custom), akan diinformasikan estimasi terpisah sesuai kebutuhan.',
  },
];
