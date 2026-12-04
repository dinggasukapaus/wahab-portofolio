# Kala Visual — Photo & Video Editing Landing Page

Template landing page portofolio & rate card untuk jasa **Photo Editing / Retouching**, **Color Grading**, dan **Video Editing**, siap di-deploy ke **GitHub Pages** dan dikelola penuh melalui **Pages CMS** (`pagescms.org`).

## Fitur Utama

- **100% Editable via Pages CMS** (`.pages.yml` mencakup identitas, navbar, hero, trust bar, portofolio, slider before/after, alur kerja, software, price list, add-ons, syarat kerja, testimoni, FAQ, dan footer CTA).
- **Showreel-First Hero + Modal Player** (mendukung YouTube, Vimeo, maupun file MP4/WebM langsung).
- **Filterable Portfolio Grid** (`Video Editing`, `Color Grading`, `Photo Retouching`) + **Case Study Modal** + **Hover Loop Preview**.
- **Interactive Before / After Comparison Slider** (mendukung mouse, sentuhan mobile, dan keyboard).
- **Tabbed Price List** (`Video Editing`, `Photo Editing`, `Paket Bulanan`) dengan badge *Best Seller*, daftar Add-Ons, ketentuan kerja, dan tombol WhatsApp yang otomatis mengisi nama paket pilihan pengunjung.

---

## Menjalankan Secara Lokal

Pastikan Node.js (`>= 20`) terpasang:

```bash
npm install
npm run dev
```

Buka `http://localhost:4321` di browser.

---

## Cara Deploy ke GitHub Pages

1. Push seluruh isi folder ini ke repositori GitHub Anda (branch `main`).
2. Jika URL GitHub Pages Anda berbentuk `https://username.github.io/nama-repo/` (bukan root domain), edit `astro.config.mjs`:
   ```js
   site: 'https://username.github.io',
   base: '/nama-repo',
   ```
3. Di repositori GitHub, buka **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions**.
4. Setiap push ke `main` (termasuk commit otomatis dari Pages CMS) akan langsung memicu `.github/workflows/deploy.yml` dan memperbarui website.

---

## Cara Menghubungkan ke Pages CMS

1. Buka [app.pagescms.org](https://app.pagescms.org) dan login menggunakan akun GitHub.
2. Pilih repositori landing page Anda. Pages CMS otomatis membaca file `.pages.yml`.
3. Klien Anda bisa langsung mengedit seluruh teks, harga, testimoni, dan mengunggah foto/gambar baru tanpa menyentuh kode.

### Catatan Ukuran Media
- **Foto / Thumbnail / Before-After:** gunakan WebP/JPEG/PNG terkompresi di bawah **4 MB** agar upload langsung lewat Pages CMS berjalan lancar.
- **Video Loop Hero / Hover Preview:** gunakan MP4/WebM pendek tanpa audio (`< 4 MB`).
- **Showreel & Video Full Proyek:** unggah ke Vimeo, YouTube (Unlisted), atau CDN video, lalu tempel URL-nya di kolom link video di Pages CMS.
