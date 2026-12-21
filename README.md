# Titik Semu — Photography, Videography & Graduation Landing Page

Website personal branding & portofolio untuk **Titik Semu** (`@titik.semu_photography` & `@titik.semu_graduation`), dibangun menggunakan **Astro 5** + **Tailwind CSS v4**, siap di-deploy ke **GitHub Pages**, dan dikelola penuh melalui **Pages CMS** (`.pages.yml`).

---

## Fitur Utama

 - **100% Editable via Pages CMS (`.pages.yml`)**
   - Seluruh teks, label form, placeholder, foto/banner, logo, tautan sosial media, hingga toggle aktif/nonaktif section dan elemen Hero bisa diatur langsung dari panel Pages CMS.
   - Termasuk **Trust Bar** (heading klien, statistik, logo klien), **Before/After Showcase**, **Workflow** (judul, langkah, tools), **Testimonials**, **FAQ**, **halaman index & detail portfolio** (SEO, breadcrumb, badge, CTA), serta **label UI global** (lightbox, navbar, back-to-top, `lang` HTML di `site.json`).
   - Semua koleksi konten (Portfolio Gallery, Graduation Gallery, Pricing, Before/After, Testimonials, FAQ) punya field `order` untuk mengatur urutan tampil, dan karya portfolio punya field `aspectRatio` opsional.
- **Kategori Dinamis (`type: reference`)**
  - **Kategori Portfolio (`src/content/portfolio-categories/`)**: Tambah, ubah, atau urutkan kategori filter galeri langsung dari CMS — tombol filter di halaman utama otomatis menyesuaikan.
  - **Kategori Price List (`src/content/pricing-categories/`)**: Tambah, ubah, atau urutkan tab harga langsung dari CMS — tab di section Pricing dan grup pilihan di form Contact Us otomatis mengikuti.
- **Full-Page Image Banner & Scroll Flow**
  - Banner layar penuh di bagian atas (`#top`) dengan tombol *smooth scroll* ke **About** (`#about`), serta opsi di CMS untuk menampilkan/menyembunyikan teks overlay dan badge di atas banner.
 - **About / The Prologue (`#about`)**
   - Menampilkan kutipan (*quote*) dari fotografer/videografer ternama dalam kartu *glass blur*, prolog personal branding foto & video, serta tautan ke `@titik.semu_photography`. Tata letak teks terpusat (tanpa foto pendukung).
- **Halaman Portfolio per Kategori + Tab (`/portfolio/{kategori}`)**
  - Menu **Portfolio** di navbar punya submenu 6 halaman kategori: **Couple**, **Graduation**, **Family Moment**, **Event**, **Photo Shout**, dan **Product** (semua bisa diatur dari CMS lewat `src/content/portfolio-pages/`).
  - Setiap halaman punya **tab internal** (`src/content/portfolio-tabs/`), masing-masing dengan flow yang sama: **banner section → gallery foto/video → pricing**.
    - **Couple** — 3 tab: Engagement, Prewedding & Afterwedding, Wedding.
    - **Graduation** — 4 tab: Sidang, Pre & Post Grad, Graduation, Sumpah Profesi.
    - **Family Moment** — 4 tab: 7 Bulanan, Maternity, Tedak Siten, Birthday.
    - **Event**, **Photo Shout**, **Product** — 1 tab, harga *by dealing* (bisa beda tiap paket).
  - Tab bisa di-deep-link lewat hash (`#tab-wedding`) dan tetap *sticky* di bawah navbar saat di-scroll.
- **Portfolio Gallery Grid 3:2**
  - Thumbnail galeri memakai rasio **3:2** (grid maks. 3 kolom di desktop), sedangkan di *lightbox* preview foto tampil sesuai **rasio asli**. Pemutar video mendukung **YouTube**, **Google Drive**, Vimeo, atau MP4/WebM (dengan *swipe* kiri/kanan dan tombol panah keyboard).
- **Glassmorphism & Sudut Tajam**
  - Semua kartu (termasuk kartu gelap Before/After & Trust Bar) memakai efek *glass blur* di atas *ambient gradient wash*. Semua sudut elemen (kartu, tombol, input, dropdown) beradius **0** (kotak tegas).
- **Tombol Tanpa Background**
  - Semua tombol, tab, chip filter, dan tautan CTA memakai warna font saja (aksen emas `#c48a20` di latar terang, `#F7C873` di latar gelap/foto) tanpa isian background; hover mengubah warna teks.
- **Halaman Index Portfolio (`/portfolio`)**
  - Banner + grid 6 kartu kategori yang otomatis menampilkan jumlah tab tiap kategori; klik kartu untuk masuk ke halaman kategorinya.
- **Interactive Pricing → Contact Us → WhatsApp (`#pricing` & `#contact`)**
  - Klik tombol paket pada **Graduation Price List** atau **Pricing & Packages** akan otomatis men-scroll ke form **Contact Us** dan mengisi pilihan paket pada form.
  - Saat form dikirim (`Name`, `Email`, `Package`, `Message`), pesan otomatis diformat berdasarkan **Template Pesan WhatsApp** di Pages CMS (`{name}`, `{email}`, `{package}`, `{message}`) lalu diarahkan ke `https://wa.me/`.
- **Animasi Halus & Navigasi Responsif**
  - Scroll reveal per-section dan per-elemen, *eased smooth scroll* saat klik menu navigasi / tombol CTA, efek hover & gesture *swipe* lightbox, tombol **Back to Top** dengan indikator progres scroll, serta **navbar editorial split-nav**: menu terbagi mengapit wordmark yang berada di tengah, transparan di atas banner, lalu menjadi **sticky dengan latar frosted-glass (blur)** begitu halaman di-scroll, dan menyusut tinggi secara halus. Di mobile menu berubah menjadi drawer dengan latar glass yang sama.

---

## Palet Warna & Tipografi

- **Palet Warna:** `#F8F8F8` (Canvas), `#FAEBCD` (Warm Cream Highlight), `#F7C873` (Gold Accent & CTA), `#c48a20` (Gold Text on Light), `#434343` (Primary Ink).
- **Font:** `Playfair Display` (judul & kutipan) + `Plus Jakarta Sans` (teks isi, pricelist, form) + `JetBrains Mono` (label teknis/spec).
- **Self-Hosted Variable Fonts:** Semua font disimpan lokal di `public/fonts/` (woff2 variable, latin) dan di-preload di `BaseLayout.astro` — tanpa request render-blocking ke Google Fonts.
- **Optimasi Gambar & Aksesibilitas:** Foto dikompres (maks. 2000px, JPEG q82 progressive, logo mark 128px). Tab Pricing memakai ARIA `role="tab"`/`aria-selected`/`role="tabpanel"` yang valid.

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
5. **Mengelola Halaman & Tab Portfolio:**
   - **Portfolio — Halaman Kategori** (`src/content/portfolio-pages/`) → atur nama kategori, `slug` URL (`/portfolio/{slug}`), urutan tampil, banner, dan toggle tampil/sembunyi. Submenu navbar otomatis mengikuti daftar ini.
   - **Portfolio — Tab** (`src/content/portfolio-tabs/`) → satu file per tab. Isi `page` dengan slug halaman induk (mis. `couple`), lalu atur `name`, `slug`, `order`, judul, deskripsi, **Galeri** (foto/video + rasio + caption), dan **Paket Harga** khusus tab tersebut. Untuk paket *by dealing*, isi `priceLabel` dengan `By Dealing` dan biarkan `pricePrefix`/`unit` kosong.
   - Ingin menambah tab baru? Cukup tambah file JSON baru di `src/content/portfolio-tabs/` dan isi `page` sesuai halaman induknya — tab otomatis muncul tanpa perlu mengubah kode.
 6. **Koleksi Konten Lain:**
   - **Before/After Showcase** (`src/content/before-after/`) → pasangan foto before/after dengan label dan urutan.
   - **Testimonials** (`src/content/testimonials/`) → nama, peran, isi testimoni, dan urutan.
   - **FAQ** (`src/content/faq/`) → pertanyaan, jawaban, dan urutan.
   - **Label UI Global** (`src/content/site.json` → `ui`) → teks/aria label lightbox, tombol menu mobile, navigasi, dan back-to-top.
7. **Catatan Media & Video:**
   - **Foto / Banner:** Kompres ke WebP/JPEG/PNG (disarankan lebar maks. `2000px`, ukuran `< 500 KB`) agar halaman cepat dimuat di mobile.
   - **Video Google Drive:** Pastikan akses link video diset ke **Anyone with the link** agar embed di lightbox dapat diputar.
