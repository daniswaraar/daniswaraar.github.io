# Ringkasan Proyek Website Portofolio — Daniswara Al Ghaniy Rodhy

> Dokumen ini merangkum seluruh diskusi, keputusan desain, iterasi teknis, struktur file, konten terpasang, status deployment GitHub Pages, serta langkah lanjutan proyek website portofolio **Daniswara Al Ghaniy Rodhy, S.T.**

---

## 1. Tujuan & Positioning Website

Website portofolio ini dirancang dengan **Dual Positioning** untuk dua audiens utama sekaligus:

1. **Recruiter / Perusahaan (Oil & Gas / Enterprise):**
   Menampilkan kredibilitas karir di industri hulu migas (UPNVY → PT Nurman Mitra Sentosa → PT Eon Chemical Putra → PT Pertamina Drilling Services Indonesia → PT Pertamina Hulu Rokan), angka dampak nyata yang terverifikasi, serta 8 sertifikasi resmi (PTK-007 Rev. 5, ISO 9001/14001/45001, SMK3, CSMS, Project Management, Certified Sales Professional).
2. **Calon Klien Bisnis (Developer Properti, Klinik, Retail/Gudang, Tim Operasional):**
   Menunjukkan kemampuan membangun sistem operasional nyata (dashboard keuangan, kontrol stok, sistem kasir-inventaris, dan otomasi n8n/Telegram) dengan standar disiplin korporat hulu migas, disertai CTA langsung ke WhatsApp.

### Keputusan Hosting & Domain
- **Hosting (Gratis 100%):** GitHub Pages di **`https://daniswaraar.github.io/`** (repository publik `daniswaraar/daniswaraar.github.io`, arsitektur zero-build HTML/CSS/JS statis).
- **Domain `.my.id` (Opsional / Menyusul):** Domain `.my.id` berbayar sekitar Rp12.000–Rp25.000/tahun dan dapat disambungkan kapan saja ke GitHub Pages melalui **Settings → Pages → Custom domain** (otomatis mendapat SSL/HTTPS gratis).

---

## 2. Kronologi Iterasi & Keputusan Desain

| Tahap | Arah yang Dicoba | Evaluasi & Keputusan |
| :--- | :--- | :--- |
| **Diskusi Awal** | Membahas 2 referensi (`adikaananda.my.id` & `KageLandingPage` ThreeUI + video referensi JAWA), domain `.my.id`, aset Flora AI, konten CV (`cv-daniswara`), dan folder proyek klien (`calon client 2`). | Disepakati bilingual **ID / EN**, mengambil tahun pengalaman & kontak dari CV *(tanpa foto CV)*, memakai 4 mockup KPR Subsidi yang sudah ada, dan menerapkan **antislop (mode DURING)**. |
| **v1 (Hybrid Editorial)** | Dark Obsidian + kanvas 2D ringan + 7 section teks lengkap. | Terlalu banyak teks, belum terasa 3D, dan belum ter-push ke GitHub. |
| **v2 (Three.js 3D Offshore World)** | Menginstall **Git 2.56.1**, mengekstrak `three.min.js`, membangun scene 3D offshore rig + lautan bergelombang + bulan merah Kage, memangkas teks ~65%, dan push pertama ke `daniswaraar.github.io`. | Sudah ada 3D dan sudah ter-push, tetapi estetika masih kalah dibanding source Kage asli. |
| **v3 (Base Kage Asli)** | Mengekstrak 4.822 baris `kage.html` + `fonts.css` + `three.min.js` + mengunduh & memverifikasi 14 aset `.webp` (SHA-256 cocok 14/14). | Visual persis Kage, namun engine WebGL poligon tinggi + post-processing terasa **terlalu berat** di laptop (berisiko lag saat dibuka HR atau klien). |
| **v4 (Final — Gaya `adikaananda.my.id` + 3D Scroll 60 FPS)** | Menginspeksi langsung `https://adikaananda.my.id/` dari atas sampai bawah, membangun ulang dengan estetika monokrom modern **Dark & Light Mode**, men-generate **3D glossy obsidian/chrome centerpiece** + **4 mockup UI tajam** (0 kotak kosong), menambahkan **section `Desain sistem` tilted UI wall collage**, serta **60 FPS CSS 3D scroll choreography & interactive card tilt**. | Ringan (60 FPS tanpa WebGL berat), 0 error konsol, 0 gambar rusak, responsif desktop & mobile, dan langsung live di GitHub Pages. |

---

## 3. Lokasi Proyek & Struktur File

Lokasi lokal: `C:\Users\Daniswara\.gemini\antigravity\scratch\daniswara-portfolio`

```text
daniswara-portfolio/
├── index.html                  # Struktur semantik 7 section + modal studi kasus + lightbox
├── css/
│   └── styles.css              # Design system monokrom Dark/Light, light rays, orbital arcs, bento grid, 3D collage
├── js/
│   ├── data.js                 # Seluruh konten bilingual (ID/EN), proyek, sertifikasi, karir, dan config aset
│   └── app.js                  # Dark/Light toggle, ID/EN switch, scroll-progress, filter, modal, 60 FPS 3D scroll motion
├── ASSETS_GUIDE.md             # Panduan mengganti foto portrait & mockup proyek
├── PROJECT_SUMMARY.md          # Dokumen ringkasan percakapan & proyek ini
└── assets/
    ├── portrait/
    │   └── hero-3d-figure.jpg  # Figur 3D glossy obsidian & liquid chrome centerpiece
    └── projects/
        ├── kpr/                # 4 layar mockup Property Financial System (Subsidi KPR)
        │   ├── 01-executive-overview.jpg
        │   ├── 02-rab-approval.jpg
        │   ├── 03-cashflow-retensi.jpg
        │   └── 04-legalitas-vendor.jpg
        ├── phr/01-dashboard.jpg
        ├── tender/01-tender-dashboard.jpg
        ├── clinic/01-pos-stock.jpg
        └── stock/01-stock-control.jpg
```

---

## 4. Konten & Fitur yang Sudah Terpasang

### Identitas & Kontak
- **Nama:** Daniswara Al Ghaniy Rodhy, S.T.
- **Domisili:** Jakarta Selatan, Indonesia (Anggota IATMI 2025–2027)
- **Kontak Aktif:**
  - WhatsApp: `+62 838-6564-3727` (terhubung ke tombol CTA & form kirim pesan cepat)
  - Email: `danisrodhy@gmail.com`
  - LinkedIn: `https://www.linkedin.com/in/daniswaraar/`
  - GitHub: `https://github.com/daniswaraar`

### Fitur Interaktif
- **Switch Bahasa (`ID` / `EN`)** tersimpan di `localStorage`.
- **Toggle Tema (`Dark` / `Light Mode`)** tersimpan di `localStorage`.
- **Navbar Sticky** dengan indikator pil section aktif otomatis + **scroll-progress bar** di tepi bawah.
- **Gerakan 3D Scroll 60 FPS (GPU CSS 3D):**
  - Hero 3D parallax (figur bust, lingkaran orbital, watermark `Daniswara`, dan 2 kartu miring bergerak di kedalaman berbeda saat scroll & mouse move).
  - Section `Desain sistem`: 3 kolom layar UI miring bergerak berlawanan arah dalam perspektif 3D saat di-scroll.
  - Efek 3D tilt halus saat mengarahkan mouse ke kartu proyek.
- **Modal Studi Kasus & Lightbox Zoom:** Klik proyek membuka detail terstruktur (**Masalah → Solusi → Tools & Tech → Dampak**), galeri gambar, tombol perbesar fullscreen, dan penutup `Escape`.

### 4 Angka Rekam Jejak Terverifikasi (dari CV)
1. **`190+`** — Kontrak aktif migas & 200+ paket mitigasi tender (PHR)
2. **`~Rp 1,3 M`** — Estimasi penghematan biaya software/tahun dari sistem internal (PHR)
3. **`USD 175M`** — Nilai kontrak tender rig tertinggi yang ditangani (PDSI)
4. **`30% -> <5%`** — Penurunan risiko keterlambatan *Contract In Place* di Regional 1

### 5 Proyek Portofolio
1. **Property Financial System (Subsidi KPR)** *(Featured Spotlight 4 layar: Overview, RAB, Retensi, Legal)*
2. **PT Pertamina Hulu Rokan: Mitigation & Contract Monitoring** *(PTK-007, 190+ kontrak)*
3. **Oil & Gas Tender Progress & Automation (PDSI-based)** *(Dashboard tender + otomasi checklist & generate dokumen via n8n/Telegram)*
4. **Doctor Rodhy Clinic: Sistem Kasir sampai Stock** *(POS & pemotongan stok obat otomatis)*
5. **Stock Control Automation: Toko Bangunan** *(Kontrol stok multi-satuan & reorder point alert)*

### Alur Karir & Pendidikan
- **Nov 2026 – Sekarang:** Planning & Evaluation Engineer (DWI) — PT Pertamina Hulu Rokan
- **Des 2025 – Nov 2026:** Bidding Specialist — PT Pertamina Drilling Services Indonesia (PDSI)
- **Sep 2024 – Des 2025:** Bidding Analyst — PT Pertamina Drilling Services Indonesia (PDSI)
- **Feb 2024 – Sep 2024:** Business Development Engineer — PT Eon Chemical Putra
- **Agu 2023 – Feb 2024:** Tender & Sales Engineer — PT Nurman Mitra Sentosa
- **Agu 2019 – Mei 2023:** S.T. Teknik Perminyakan — UPN "Veteran" Yogyakarta (IPK 3,36 / 4,00, Akreditasi A)

### 8 Sertifikasi Resmi (Dikelompokkan per Tahun & Filterable)
- **2026:** Pengadaan Barang dan Jasa PTK-007 Rev. 5 Migas (`143.PUOG.ALPHAPI.0426`), Certified Sales Professional (`ESAS/CSP-XXX-II-2026`)
- **2025:** Project Management (Oxford Home Study Center), SMK3 PP No. 50/2012 (`34773/OT/ISS/II/2025`), ISO 45001:2018 (`34746/OT/ISS/II/2025`), ISO 9001:2015 (`34719/OT/ISS/II/2025`), ISO 14001:2015 (`34692/OT/ISS/II/2025`)
- **2024:** CSMS in Oil & Gas Project (`005.CSMSOGP.ALPHAPI.IX.2024`)

---

## 5. Status GitHub & Deployment

- **Repository:** `https://github.com/daniswaraar/daniswaraar.github.io` (Public, branch `main`)
- **URL Live Gratis:** `https://daniswaraar.github.io/`
- **Git Terpasang:** Git 2.56.1 (`C:\Program Files\Git\cmd\git.exe`)
- **Commit Terakhir:** `99c553b` — *Add smooth 60 FPS 3D scroll parallax choreography and interactive 3D card tilt*
- **Preview Lokal:** `python -m http.server 8765 --directory "C:\Users\Daniswara\.gemini\antigravity\scratch\daniswara-portfolio"` → `http://localhost:8765/`

---

## 6. Langkah Lanjutan (Opsional)

1. **Pasang Foto Portrait Cutout PNG Asli:**
   Siapkan foto tanpa background (PNG transparan), simpan di `assets/portrait/daniswara-portrait.png`, lalu ubah `assets.portrait` di `js/data.js` menjadi `"assets/portrait/daniswara-portrait.png"`.
2. **Ganti Screenshot Asli Proyek:**
   Jika sudah memiliki screenshot asli untuk PHR, Tender PDSI/Telegram, Klinik, atau Toko Bangunan, cukup timpa file di `assets/projects/{phr|tender|clinic|stock}/` dengan nama file yang sama.
3. **Publish Perubahan ke GitHub Pages:**
   ```powershell
   cd "C:\Users\Daniswara\.gemini\antigravity\scratch\daniswara-portfolio"
   git add -A
   git commit -m "Update aset portofolio"
   git push origin main
   ```
4. **Sambungkan Domain `.my.id` (jika sudah beli):**
   Masuk ke repo GitHub → **Settings → Pages → Custom domain**, masukkan domain `.my.id` kamu, lalu arahkan DNS `A Record` / `CNAME` di registrar ke GitHub Pages.
