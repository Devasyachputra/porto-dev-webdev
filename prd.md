# Product Requirements Document (PRD) — Website Order dev_WEBDEV

## 1. Ringkasan Proyek
- **Nama Brand:** dev_WEBDEV (`@dev_webdev`)
- **Tujuan:** Website *landing page* dan form pemesanan berbasis web yang dipasang di link bio Instagram `@dev_webdev` untuk mengonversi pengunjung menjadi klien melalui WhatsApp.
- **Target Audiens:**
  1. Pemilik bisnis / UMKM yang membutuhkan Landing Page, Company Profile, atau Web App Custom.
  2. Mahasiswa yang membutuhkan bantuan pengerjaan tugas web kuliah atau perbaikan *bug*.
- **Prioritas Tampilan:** *Mobile-first* (mayoritas trafik berasal dari in-app browser Instagram di HP), tetap rapi dan proporsional di desktop.
- **Bahasa Antarmuka:** Bahasa Indonesia (profesional, santai, langsung ke poin).

---

## 2. Tech Stack & Arsitektur
- **Framework:** React + Vite + TypeScript
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react`
- **Deployment Target:** Vercel (static SPA)
- **Struktur Folder yang Diharapkan:**
  - `src/components/Navbar.tsx`
  - `src/components/Hero.tsx`
  - `src/components/ServicesPricing.tsx`
  - `src/components/TrustFeatures.tsx`
  - `src/components/Portfolio.tsx`
  - `src/components/OrderSteps.tsx`
  - `src/components/FaqSection.tsx`
  - `src/components/OrderForm.tsx`
  - `src/components/Footer.tsx`
  - `src/data/services.ts`
  - `src/data/portfolio.ts`
  - `src/data/faq.ts`
  - `src/App.tsx`
  - `src/main.tsx`

---

## 3. Identitas Visual & Design Tokens
- **Tema:** Dark Mode minimalis bergaya developer modern (clean flat UI, tanpa efek 3D/neon berlebihan).
- **Palet Warna:**
  - Background Utama: `#0F172A` (Deep Navy)
  - Surface / Card: `#1E293B` (Dark Slate) dengan border halus `#2563EB/30` atau `#334155`
  - Primary Accent: `#00D4FF` (Electric Cyan)
  - Secondary Accent: `#2563EB` (Electric Blue)
  - Teks Utama: `#FFFFFF`
  - Teks Sekunder: `#94A3B8`
- **Tipografi (Google Fonts):**
  - Heading: `Plus Jakarta Sans` (Bold / ExtraBold)
  - Body: `Inter` (Regular / Medium)
  - Badge, Tech Stack, Harga, Nomor Langkah: `JetBrains Mono`
- **Aset Lokal:**
  - Logo brand diletakkan di `public/images/logo.png` (sediakan fallback ikon kode `</>` + teks `dev_WEBDEV` jika file belum ada).
  - Screenshot portofolio diletakkan di `public/images/portfolio-1.png`, dst. (sediakan placeholder mockup browser gelap yang bersih jika gambar belum diisi).

---

## 4. Spesifikasi Fitur & Bagian Halaman

### 4.1. Navbar (Sticky)
- Kiri: Logo / Wordmark `dev_WEBDEV` (bagian `dev_` putih, `WEBDEV` `#00D4FF`).
- Tengah (Desktop): Link navigasi `Layanan`, `Portofolio`, `Cara Order`, `FAQ` dengan smooth scroll.
- Kanan: Tombol CTA `Order Sekarang` (scroll ke `#order`).
- Mobile: Hamburger menu ringkas.

### 4.2. Hero Section
- Badge kecil di atas judul: `Open Order • Online Se-Indonesia`
- Headline: `Website Siap Jualan & Solusi Tugas Web Kuliah`
- Subheadline: `Bangun website bisnis yang rapi dan responsif, atau selesaikan tugas web kuliah tepat waktu bersama dev_WEBDEV.`
- Tech Stack Pills (`JetBrains Mono`): `HTML/CSS/JS`, `React`, `Node.js`, `MySQL`
- Dua tombol CTA:
  - Primary (`#2563EB`): `Order via Form` (scroll ke `#order`)
  - Secondary (outline `#00D4FF`): `Lihat Pricelist` (scroll ke `#layanan`)

### 4.3. Layanan & Pricelist (`#layanan`)
Gunakan **Tab Switcher** interaktif untuk memisahkan dua kategori layanan agar halaman tidak terlalu panjang di HP:

**Tab 1: Website Bisnis & UMKM**
1. **Landing Page** — `Mulai Rp450.000`
   - 1 halaman promosi responsif (HP & laptop)
   - Integrasi tombol order langsung ke WhatsApp
   - Gratis revisi minor 2x
2. **Company Profile** — `Mulai Rp850.000`
   - 3–5 halaman lengkap (profil, layanan, katalog, kontak)
   - Desain rapi sesuai identitas bisnis
   - Gratis revisi minor 2x
3. **Web App Custom** — `Mulai Rp1.500.000+`
   - Sistem fullstack custom (React, Node.js, MySQL)
   - Dashboard admin & fitur sesuai kebutuhan bisnis
   - Konsultasi alur sistem gratis

**Tab 2: Tugas Web Mahasiswa**
1. **Fixing Bug & Revisi** — `Mulai Rp35.000`
   - Perbaikan error HTML/CSS/JS, React, Node.js, atau MySQL
   - Rapikan tampilan responsif HP & laptop
2. **Web Statis** — `Mulai Rp75.000`
   - 1–3 halaman HTML, CSS, JavaScript
   - Kode bersih dan terstruktur
3. **Web Dinamis / CRUD** — `Mulai Rp200.000`
   - Fullstack React / Node.js / PHP + Database MySQL
   - Fitur login, CRUD, dan tampilan responsif
4. **Add-on Penjelasan Kode** — `+Rp35.000`
   - Ringkasan alur kode agar siap saat presentasi/demo dosen

**Interaksi Wajib:**
- Setiap kartu paket memiliki tombol `Pilih Paket Ini`.
- Saat diklik, otomatis mengisi pilihan **Kategori** dan **Paket** pada Form Order (`#order`), lalu melakukan *smooth scroll* ke form tersebut.
- Catatan kecil di bawah daftar harga: `*Harga akhir menyesuaikan tingkat kesulitan, jumlah fitur, dan deadline (tersedia opsi express untuk deadline mepet).*`

### 4.4. Keunggulan (`TrustFeatures`)
Grid 2x2 (1 kolom di HP kecil, 2 kolom di tablet, 4 kolom di desktop):
1. **Kode Rapi & Responsif** — Tampilan mulus di layar HP maupun laptop.
2. **Privasi 100% Aman** — Data, proyek, dan identitas klien dijaga kerahasiaannya.
3. **Sistem DP 50% Aman** — Pengerjaan dimulai setelah DP, pelunasan setelah cek preview demo.
4. **Gratis Revisi Minor 2x** — Termasuk pengecekan akhir sebelum serah terima file.

### 4.5. Portofolio (`#portofolio`)
- Data dipisahkan di `src/data/portfolio.ts` agar mudah diperbarui.
- Sediakan 3 item contoh awal yang realistis (bukan Lorem Ipsum), masing-masing memiliki:
  - Thumbnail gambar (aspect ratio 16:10)
  - Kategori (`Website Bisnis` / `Web App` / `Tugas Web`)
  - Judul proyek & deskripsi 1–2 kalimat
  - Badge *tech stack*
  - Tombol opsional `Lihat Demo` (hanya tampil jika URL diisi)

### 4.6. Cara Order (`#cara-order`)
4 langkah berurutan dengan nomor `01`–`04` (`JetBrains Mono`):
1. **01 — Kirim Brief:** Isi form di bawah atau kirim detail web/tugas via WhatsApp.
2. **02 — Diskusi & Harga:** Sepakati fitur, deadline, dan estimasi biaya.
3. **03 — Bayar DP 50%:** Pengerjaan langsung dimulai setelah konfirmasi DP.
4. **04 — Preview & Pelunasan:** Cek demo hasil, revisi minor (maks 2x), lunas lalu source code/web dikirim.

### 4.7. FAQ & S&K (`#faq`)
Komponen *accordion* (buka/tutup saat diklik):
1. **Bagaimana sistem pembayarannya?** — Pembayaran menggunakan sistem DP 50% di awal sebelum pengerjaan dimulai, dan pelunasan 50% setelah klien mengecek preview/demo hasil.
2. **Apakah dapat revisi?** — Ya, setiap pemesanan sudah termasuk gratis revisi minor sebanyak 2x (penyesuaian teks, warna, atau layout kecil sesuai brief awal).
3. **Bagaimana jika deadline sangat mepet?** — Bisa dibantu dengan layanan *Express* (dikenakan biaya tambahan sesuai tingkat urgensi dan kompleksitas).
4. **Apakah privasi klien tugas kuliah aman?** — 100% aman. Identitas dan detail tugas klien tidak akan dipublikasikan tanpa izin.
5. **Apakah harga sudah termasuk domain dan hosting?** — Harga paket adalah untuk jasa pembuatan dan source code. Jika butuh bantuan deploy (Vercel/hosting & domain custom), akan diinformasikan estimasi terpisah sesuai kebutuhan.

### 4.8. Form Order Interaktif ke WhatsApp (`#order`)
Form utama untuk mengirim pesanan langsung ke WhatsApp `6281213161559`.

**Field Input:**
1. **Nama / Nama Usaha** (text, wajib)
2. **Kategori Layanan** (select/radio, wajib): `Website Bisnis & UMKM` | `Tugas Web Mahasiswa`
3. **Pilihan Paket** (select, wajib — opsi menyesuaikan kategori yang dipilih, ditambah opsi `Konsultasi / Custom`)
4. **Target Deadline** (date atau text singkat, misal: `3 hari lagi` / `15 Jan 2027`, wajib)
5. **Add-on Penjelasan Kode (+Rp35.000)** (checkbox, hanya muncul jika kategori = `Tugas Web Mahasiswa`)
6. **Deskripsi Singkat / Brief** (textarea, wajib — placeholder menyesuaikan kategori)

**Logika Pengiriman:**
- Validasi semua field wajib sebelum submit (tampilkan pesan error singkat di bawah input jika kosong).
- Susun pesan WhatsApp terformat rapi:
  > Halo dev_WEBDEV, saya mau order/konsultasi:
  >
  > • Nama: {nama}
  > • Kategori: {kategori}
  > • Paket: {paket}
  > • Add-on Penjelasan Kode: {Ya / Tidak} (hanya jika kategori Tugas Web)
  > • Target Deadline: {deadline}
  > • Detail Brief:
  > {brief}
- Encode pesan dengan `encodeURIComponent` dan buka `https://wa.me/6281213161559?text={encodedText}` di tab baru.
- Sediakan tombol sekunder `Salin Format Brief` (copy to clipboard dengan notifikasi *Tersalin!*) sebagai cadangan jika pengguna kesulitan membuka WhatsApp dari in-app browser.

### 4.9. Footer
- Brand `dev_WEBDEV` + tagline singkat `Fullstack Web Development & Jasa Tugas Web`.
- Tautan cepat ke WhatsApp (`0812-1316-1559`) dan Instagram (`https://instagram.com/dev_webdev`).
- Copyright `© 2026 dev_WEBDEV`.

---

## 5. Aturan Teknis & Kualitas Kode
- Gunakan TypeScript *strict* dengan tipe data yang jelas untuk seluruh data layanan, portofolio, FAQ, dan state form.
- Tulis kode yang bersih tanpa komentar dekoratif atau kode yang tidak terpakai.
- Pastikan tidak ada horizontal overflow di layar mobile (`360px`–`430px`).
- Pastikan semua tombol memiliki *hover/active state* yang jelas dan kontras teks memenuhi standar keterbacaan di latar gelap `#0F172A`.