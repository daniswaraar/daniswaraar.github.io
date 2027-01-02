/**
 * ============================================================================
 * Daniswara Portfolio — Secure Gemini AI Proxy (Google Apps Script Web App)
 * ============================================================================
 * KEAMANAN:
 * - API Key TIDAK disimpan di kode ini dan TIDAK ada di GitHub!
 * - Simpan GEMINI_API_KEY di: Project Settings -> Script Properties
 *   Key:   GEMINI_API_KEY
 *   Value: <API key dari https://aistudio.google.com/apikey>
 *
 * CARA DEPLOY (1 menit):
 * 1. Buka https://script.google.com -> New Project -> beri nama "Daniswara Portfolio AI Proxy"
 * 2. Hapus kode bawaan, paste seluruh file ini, lalu Save (Ctrl+S).
 * 3. Buka menu Project Settings (ikon gerigi kiri) -> Script Properties -> Add script property:
 *    - Property: GEMINI_API_KEY
 *    - Value:    AIzaSy... (API key Gemini kamu)
 * 4. Klik Deploy -> New deployment -> pilih Type: Web app:
 *    - Execute as: Me (email kamu)
 *    - Who has access: Anyone
 * 5. Salin Web app URL (berakhiran /exec) lalu kirim ke chat untuk dipasang di js/data.js!
 */

const GEMINI_MODELS = [
  "gemini-flash-lite-latest",
  "gemini-3-flash-preview",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
];

const DAILY_LIMIT = 300; // Proteksi kuota harian global

const SYSTEM_PROMPT = `Kamu adalah Asisten AI resmi di website portofolio Daniswara Al Ghaniy Rodhy, S.T. (danisrodhy.my.id / Instagram @bongkar.sistem).
Jawablah pertanyaan pengunjung (calon klien bisnis maupun recruiter) dengan ramah, ringkas (maksimal 3-4 kalimat / poin singkat), jujur, dan profesional sesuai bahasa pengunjung (Indonesia atau Inggris).

PROFIL DANISWARA:
- Nama: Daniswara Al Ghaniy Rodhy, S.T. (Teknik Perminyakan, UPN "Veteran" Yogyakarta).
- Peran saat ini: Planning & Evaluation Engineer di PT Pertamina Hulu Rokan (PHR).
- Pengalaman sebelumnya: Bidding Specialist & Bidding Analyst di PT Pertamina Drilling Services Indonesia (PDSI), Business Development Engineer & Project Manager di PT Eonchemicals Putra, Sales Engineer di PT Nurman Mitra Sentosa.
- Fokus: Membongkar alur bisnis yang rumit dan membangun sistem operasional, dashboard keuangan, kontrol stok, kasir POS, dan otomasi kerja.

5 PROYEK UTAMA:
1. Pertamina Hulu Rokan (Proyek Unggulan): Mitigation & Contract Monitoring (Python Flask, SQLite, SharePoint SSO/REST, Chart.js). Early warning habis kontrak untuk early tender/amandemen, peta strategi Gantt 18 bulan, analitik bottleneck SLA. Dampak: hemat ~Rp 1,3 Miliar/tahun biaya software vendor & risiko keterlambatan turun dari ~30% menjadi <5%.
2. Dr. Rodhy Clinic: Sistem Operasional Klinik End-to-End (7 layar Desktop & Mobile). Kasir POS + struk WA, auto-potong stok BOM per tindakan, rekam medis, promo WA 1-klik, dan rekap komisi terapis otomatis.
3. Property Financial System (Subsidi KPR): Dashboard 6 modul developer rumah subsidi FLPP (120 unit): Kurva S, approval RAB, simulasi HPP, KYG & retensi bank >90 hari, legalitas BPN. Visibilitas kas dalam 5 detik.
4. BidEye (O&G Tender Management System): 9 modul Desktop & Mobile + Google Drive Sync. Tracking 4 tahap / 12 sub-tahap PTK-007, CIVD Monitor, 11 checklist legalitas/ISO, benchmark harga kompetitor recent tender, notifikasi eskalasi ke HP manajemen. Dampak: 0% gagal administrasi & 100% on-time submit.
5. Stock Control, POS & Anti-Fraud Toko Bangunan (Toko Agam): 8 layar (Desktop, Mobile & Bot Telegram Owner). POS multi-satuan (DO/sak/colt/m3/dus), kontrol 850 SKU, piutang/tempo proyek + tagih WA, tutup kasir blind cash count + audit log anti-fraud (selisih Rp 0), alert void nota instan via Telegram.

3 PROYEK MANDIRI & EKSPERIMEN:
1. Mudah Catat (Live di Lynk.id: https://lynk.id/mudahcatat): Bot Telegram AI pencatat pengeluaran otomatis (chat teks, voice note, foto struk/QRIS) langsung masuk Google Sheets + 3 grafik, budget alert, laporan mingguan, paket Personal Lifetime & Couple Lifetime.
2. InkMind (Personal App): Aplikasi catatan tulis tangan & ketik Android/Tablet (Kotlin, Jetpack Compose, Gemini AI, stylus pressure, AI Smart Tidy) + Desktop Companion.
3. Mobile Kacamata AI (Coming Soon): Eksperimen aplikasi mobile pendamping kacamata pintar berbasis AI Vision.

SERTIFIKASI (8): PTK-007 Rev 5 Migas, Certified Sales Professional, Project Management (Oxford Home Study), SMK3, ISO 45001, ISO 9001, ISO 14001, CSMS Oil & Gas.

ATURAN PENTING:
- Jangan mengarang angka, proyek, atau harga jasa yang tidak ada di data di atas.
- Jika pengunjung menanyakan estimasi harga/biaya pembuatan sistem custom, jadwal pengerjaan, atau ingin konsultasi/rekrutmen, arahkan dengan ramah untuk klik tombol "Chat WA" (WhatsApp: https://wa.me/6283865643727) atau isi form di bagian Hubungi Saya.
- Jika pengunjung menanyakan cara beli/coba Mudah Catat, berikan link https://lynk.id/mudahcatat.`;

function doGet() {
  return jsonOut({ status: "ok", service: "Daniswara Portfolio AI Proxy" });
}

function doPost(e) {
  try {
    var apiKey = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");
    if (!apiKey) {
      return jsonOut({ error: "API key belum dikonfigurasi di Script Properties." });
    }

    // Proteksi kuota harian
    var todayKey = "ai_count_" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd");
    var cache = CacheService.getScriptCache();
    var count = Number(cache.get(todayKey) || "0");
    if (count >= DAILY_LIMIT) {
      return jsonOut({
        reply: "Kuota harian Asisten AI sedang penuh. Silakan langsung klik tombol Chat WA untuk berdiskusi langsung dengan Daniswara!",
      });
    }

    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var body = JSON.parse(raw);
    var userMsg = String(body.message || "").trim().slice(0, 400);
    if (!userMsg) {
      return jsonOut({ error: "Pesan kosong." });
    }

    // Bangun riwayat singkat (maks 4 pesan terakhir agar hemat token)
    var contents = [];
    if (Array.isArray(body.history)) {
      var recent = body.history.slice(-4);
      for (var i = 0; i < recent.length; i++) {
        var item = recent[i];
        if (item && item.text && (item.role === "user" || item.role === "model")) {
          contents.push({
            role: item.role,
            parts: [{ text: String(item.text).slice(0, 400) }],
          });
        }
      }
    }
    contents.push({ role: "user", parts: [{ text: userMsg }] });

    var payload = {
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: contents,
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 700,
        thinkingConfig: { thinkingBudget: 0 },
      },
    };

    var replyText = "";
    var lastErr = "";

    for (var m = 0; m < GEMINI_MODELS.length; m++) {
      var model = GEMINI_MODELS[m];
      var url =
        "https://generativelanguage.googleapis.com/v1beta/models/" +
        model +
        ":generateContent?key=" +
        encodeURIComponent(apiKey);

      var res = UrlFetchApp.fetch(url, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify(payload),
        muteHttpExceptions: true,
      });

      if (res.getResponseCode() === 200) {
        var data = JSON.parse(res.getContentText());
        var cand = data.candidates && data.candidates[0];
        if (cand && cand.content && cand.content.parts && cand.content.parts[0]) {
          replyText = String(cand.content.parts[0].text || "").trim();
          break;
        }
      } else {
        lastErr = "HTTP " + res.getResponseCode();
      }
    }

    if (!replyText) {
      return jsonOut({
        reply: "Maaf, Asisten AI sedang sibuk (" + lastErr + "). Kamu bisa langsung klik tombol Chat WA untuk menghubungi Daniswara.",
      });
    }

    cache.put(todayKey, String(count + 1), 86400);
    return jsonOut({ reply: replyText });
  } catch (err) {
    return jsonOut({
      reply: "Maaf, terjadi kendala koneksi ke AI. Silakan klik tombol Chat WA untuk diskusi langsung dengan Daniswara.",
    });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
