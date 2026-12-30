# Panduan Drop-in Aset Visual (Flora AI, Foto Portrait & Mockup Proyek)

Website ini sudah dirancang agar kamu cukup menaruh file gambar ke folder yang tepat, tanpa perlu mengubah layout.

## 1. Foto Portrait Kamu
- **Lokasi & nama file:** `assets/portrait/daniswara-portrait.png`
- **Ukuran disarankan:** `800 x 1000 px` (rasio 4:5, PNG transparan atau background gelap polos)
- **Tips visual:** Pencahayaan *rim light* tipis di bahu/rambut, baju smart-casual / corporate gelap agar menyatu dengan background `#0A0B0E`.
- Begitu file ditaruh dengan nama tersebut, placeholder monogram `DAR` akan otomatis diganti oleh foto kamu.

## 2. Background Atmosferik dari Flora AI (Opsional)
- **Lokasi & nama file:** `assets/flora/hero-bg.webp`
- **Ukuran disarankan:** `1920 x 1080 px` (rasio 16:9, format WebP)
- **Prompt saran untuk Flora AI:**
  > Cinematic dark twilight offshore oil & gas drilling platform silhouette on calm obsidian ocean horizon, subtle mist, faint warm vermilion red industrial lights in the far distance, generous clean dark negative space on the left side for typography, ultra-minimal architectural photography, mood inspired by Kage dark editorial aesthetic, #0A0B0E background, no text, no watermark.
- Begitu file `assets/flora/hero-bg.webp` ditaruh, ia akan otomatis tampil menyatu halus di belakang kanvas animasi Hero.

## 3. Screenshot Mockup Proyek
Proyek **Property Financial System (Subsidi KPR)** sudah terisi otomatis dengan 4 mockup di `assets/projects/kpr/`.

Untuk 4 proyek lainnya, setelah screenshot siap:
1. Taruh gambar (rasio ideal `16:10`, mis. `1440 x 900 px` atau `1280 x 800 px`) ke folder masing-masing:
   - PHR Mitigation & Contract Monitoring -> `assets/projects/phr/`
   - Tender Progress & Automation (PDSI) -> `assets/projects/tender/`
   - Doctor Rodhy Clinic -> `assets/projects/clinic/`
   - Stock Control Toko Bangunan -> `assets/projects/stock/`
2. Daftarkan path gambarnya di array `images: [ ... ]` pada proyek terkait di `js/data.js`.

## 4. Deploy ke GitHub Pages (`https://daniswaraar.github.io/`)
Karena website ini **zero-build (HTML/CSS/JS statis)**, kamu punya 2 cara mudah:
- **Cara 1 (Langsung di Browser GitHub):** Buka `https://github.com/daniswaraar/daniswaraar.github.io` -> klik **uploading an existing file** -> drag & drop seluruh isi folder `daniswara-portfolio` (`index.html`, `css/`, `js/`, `assets/`) -> Commit ke `main`.
- **Cara 2 (Pakai GitHub Desktop / Git CLI):** Clone repo `daniswaraar.github.io`, copy seluruh isi folder ini ke dalamnya, lalu Commit & Push ke `main`.
- Setelah push, buka **Settings -> Pages -> Source: Deploy from a branch (`main` / `/ (root)`)** -> dalam 1-2 menit web live di `https://daniswaraar.github.io/`!
- Nanti kalau sudah beli domain `.my.id`, tinggal masukkan domainnya di **Settings -> Pages -> Custom domain**.
