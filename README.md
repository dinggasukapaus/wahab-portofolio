# Titik Semu — Photography, Videography & Graduation Landing Page

Website personal branding & portofolio untuk **Titik Semu** (`@titik.semu_photography` & `@titik.semu_graduation`), dibangun menggunakan **Astro 5** + **Tailwind CSS v4**, siap di-deploy ke **GitHub Pages**, dan dikelola penuh melalui **Pages CMS** (`.pages.yml`).

---

## Fitur Utama

- **100% Editable via Pages CMS (`.pages.yml`)**
  - Seluruh teks, label form, placeholder, foto/banner, logo, tautan sosial media, hingga toggle aktif/nonaktif section dan elemen Hero bisa diatur langsung dari panel Pages CMS.
- **Kategori Dinamis (`type: reference`)**
  - **Kategori Portfolio (`src/content/portfolio-categories/`)**: Tambah, ubah, atau urutkan kategori filter galeri langsung dari CMS — tombol filter di halaman utama otomatis menyesuaikan.
  - **Kategori Price List (`src/content/pricing-categories/`)**: Tambah, ubah, atau urutkan tab harga langsung dari CMS — tab di section Pricing dan grup pilihan di form Contact Us otomatis mengikuti.
- **Full-Page Image Banner & Scroll Flow**
  - Banner layar penuh di bagian atas (`#top`) dengan tombol *smooth scroll* ke **About** (`#about`), serta opsi di CMS untuk menampilkan/menyembunyikan teks overlay dan badge di atas banner.
- **About / The Prologue (`#about`)**
  - Menampilkan kutipan (*quote*) dari fotografer/videografer ternama, prolog personal branding foto & video, serta tautan ke `@titik.semu_photography`.
- **Pinterest-Style Masonry Portfolio Gallery (`#work`)**
  - Menampilkan foto sesuai **rasio asli** saat diunggah (portrait, square, maupun landscape) tanpa terpotong paksa, serta pemutar video dari **YouTube**, **Google Drive**, Vimeo, atau MP4/WebM langsung di modal *lightbox* (mendukung *swipe* kiri/kanan pada layar sentuh dan tombol panah keyboard).
- **Graduation Highlight Section (`#graduation`)**
  - Ditempatkan tepat di atas Pricing dengan latar highlight hangat (`#FAEBCD`), berisi galeri foto & video wisuda, tautan `@titik.semu_graduation`, serta **Graduation Price List**.
- **Interactive Pricing → Contact Us → WhatsApp (`#pricing` & `#contact`)**
  - Klik tombol paket pada **Graduation Price List** atau **Pricing & Packages** akan otomatis men-scroll ke form **Contact Us** dan mengisi pilihan paket pada form.
  - Saat form dikirim (`Name`, `Email`, `Package`, `Message`), pesan otomatis diformat berdasarkan **Template Pesan WhatsApp** di Pages CMS (`{name}`, `{email}`, `{package}`, `{message}`) lalu diarahkan ke `https://wa.me/`.
- **Animasi Halus & Navigasi Responsif**
  - Scroll reveal per-section dan per-elemen, *eased smooth scroll* saat klik menu navigasi / tombol CTA, efek hover & gesture *swipe* lightbox, tombol **Back to Top** dengan indikator progres scroll, serta **navbar editorial split-nav**: menu terbagi mengapit wordmark yang berada di tengah, transparan di atas banner, lalu menjadi **sticky dengan latar frosted-glass (blur)** begitu halaman di-scroll, dan menyusut tinggi secara halus. Di mobile menu berubah menjadi drawer dengan latar glass yang sama.

---

## Palet Warna & Tipografi

- **Palet Warna:** `#F8F8F8` (Canvas), `#FAEBCD` (Warm Cream Highlight), `#F7C873` (Gold Accent & CTA), `#434343` (Primary Ink).
- **Font:** `Playfair Display` (judul & kutipan) + `Plus Jakarta Sans` (teks isi, pricelist, form) + `JetBrains Mono` (label teknis/spec).

---

## Menjalankan Secara Lokal

Pastikan Node.js (`>= 20`) terpasang:

```bash
npm install
npm run dev
```

Dengan konfigurasi `base: '/wahab-portofolio'` di `astro.config.mjs`, buka `http://localhost:4321/wahab-portofolio` di browser.

Untuk memeriksa build produksi:

```bash
npm run build
```

---

## Cara Deploy ke GitHub Pages

1. Push seluruh perubahan ke branch `main` di repositori GitHub.
2. Pastikan konfigurasi `site` dan `base` di `astro.config.mjs` sesuai dengan URL GitHub Pages Anda:
   ```js
   site: 'https://dinggasukapaus.github.io',
   base: '/wahab-portofolio',
   ```
3. Di repositori GitHub, buka **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions**.
4. Setiap push ke branch `main` (termasuk perubahan konten dari Pages CMS) akan memicu workflow deploy otomatis ke GitHub Pages.

---

## Panduan Singkat Pages CMS

1. Buka [app.pagescms.org](https://app.pagescms.org), login dengan GitHub, lalu pilih repositori ini.
2. **Identitas, WhatsApp Template & Sosmed (`src/content/site.json`):**
   - Isi nomor WhatsApp (`628xxx` tanpa `+` atau spasi).
   - Atur **Template Pesan Form Contact Us -> WhatsApp** menggunakan variabel `{name}`, `{email}`, `{package}`, dan `{message}`.
3. **Pengaturan Halaman Utama (`src/content/landing.json`):**
   - Atur banner Hero (termasuk toggle blok teks/tombol), kutipan & prolog About, header Portfolio, Graduation, Pricing, Contact Us, serta toggle aktif/nonaktif section opsional.
4. **Menambah Kategori Baru:**
   - Buka **Kategori Portfolio (Dinamis)** atau **Kategori Price List (Dinamis)** untuk menambah kategori baru (`name`, `slug`, `order`), lalu pilih kategori tersebut saat menambah karya di **Portfolio Gallery** atau paket di **Price List Utama**.
5. **Catatan Media & Video:**
   - **Foto / Banner:** Kompres ke WebP/JPEG/PNG (disarankan lebar maks. `1600px`, ukuran `< 4 MB`) agar halaman cepat dimuat di mobile.
   - **Video Google Drive:** Pastikan akses link video diset ke **Anyone with the link** agar embed di lightbox dapat diputar.
