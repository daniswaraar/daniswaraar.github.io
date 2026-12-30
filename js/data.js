/* ==========================================================================
   Concise Bilingual Portfolio Data (ID / EN)
   Short visual-first cards; full Problem -> Solution -> Tools -> Impact in modal.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  assets: {
    heroBg: "",
    portrait: "",
  },

  ui: {
    id: {
      skipToContent: "Langsung ke konten",
      "nav.work": "Proyek",
      "nav.experience": "Karir",
      "nav.certifications": "Sertifikasi",
      "nav.contact": "Kontak",
      "nav.cta": "WhatsApp",
      "hero.meta": "OIL & GAS ENGINEER · SYSTEMS & AUTOMATION",
      "hero.line1": "Disiplin",
      "hero.lineAccent": "hulu migas",
      "hero.line2": ",",
      "hero.line3": "dalam sistem bisnis nyata.",
      "hero.sub":
        "Planning & Evaluation Engineer di PT Pertamina Hulu Rokan & pembangun dashboard keuangan, kontrol stok, dan otomasi kerja.",
      "hero.ctaWork": "Lihat Proyek",
      "hero.ctaClient": "Diskusi Proyek",
      "work.kicker": "PROYEK PILIHAN",
      "work.title": "Sistem & Otomasi",
      "experience.kicker": "JEJAK KARIR",
      "experience.title": "Pengalaman & Pendidikan",
      "certs.kicker": "SERTIFIKASI",
      "certs.title": "Kredensial Resmi",
      "contact.kicker": "LAYANAN & KONTAK",
      "contact.title": "Mari bangun sistem yang rapi untuk bisnis Anda.",
      "footer.note": "Jakarta Selatan · Anggota IATMI (2025-2027)",
      "modal.cta": "Diskusikan Sistem Serupa",
      "modal.close": "Tutup",
      labels: {
        problem: "Masalah",
        solution: "Solusi",
        tools: "Tools & Tech",
        impact: "Dampak",
        viewCase: "Buka Detail",
        zoom: "Perbesar",
        mockupSlot: "SLOT MOCKUP (16:10)",
      },
    },
    en: {
      skipToContent: "Skip to content",
      "nav.work": "Work",
      "nav.experience": "Career",
      "nav.certifications": "Certifications",
      "nav.contact": "Contact",
      "nav.cta": "WhatsApp",
      "hero.meta": "OIL & GAS ENGINEER · SYSTEMS & AUTOMATION",
      "hero.line1": "Upstream",
      "hero.lineAccent": "governance",
      "hero.line2": ",",
      "hero.line3": "built into real business systems.",
      "hero.sub":
        "Planning & Evaluation Engineer at PT Pertamina Hulu Rokan & builder of financial dashboards, stock control, and workflow automation.",
      "hero.ctaWork": "View Work",
      "hero.ctaClient": "Discuss a Project",
      "work.kicker": "SELECTED WORK",
      "work.title": "Systems & Automation",
      "experience.kicker": "CAREER",
      "experience.title": "Experience & Education",
      "certs.kicker": "CERTIFICATIONS",
      "certs.title": "Verified Credentials",
      "contact.kicker": "SERVICES & CONTACT",
      "contact.title": "Let us build a clean operational system for your business.",
      "footer.note": "South Jakarta · Member of IATMI (2025-2027)",
      "modal.cta": "Discuss a Similar System",
      "modal.close": "Close",
      labels: {
        problem: "Problem",
        solution: "Solution",
        tools: "Tools & Tech",
        impact: "Impact",
        viewCase: "View Details",
        zoom: "Zoom",
        mockupSlot: "MOCKUP SLOT (16:10)",
      },
    },
  },

  impactMetrics: [
    { value: "190+", label: { id: "Kontrak migas aktif (PHR)", en: "Active O&G contracts (PHR)" } },
    { value: "~Rp 1,3M", label: { id: "Penghematan software / tahun", en: "Annual software cost avoidance" } },
    { value: "USD 175M", label: { id: "Nilai tender rig tertinggi", en: "Largest rig tender supported" } },
    { value: "30% -> <5%", label: { id: "Penurunan risiko kontrak telat", en: "Late contract risk reduction" } },
  ],

  projectCategories: [
    { id: "all", label: { id: "Semua", en: "All" } },
    { id: "oilgas", label: { id: "Oil & Gas", en: "Oil & Gas" } },
    { id: "business", label: { id: "Bisnis", en: "Business" } },
    { id: "automation", label: { id: "Otomasi", en: "Automation" } },
  ],

  projects: [
    {
      id: "property-kpr-finance",
      featured: true,
      categories: ["business"],
      categoryLabel: { id: "Properti & Keuangan", en: "Property Finance" },
      status: { id: "4 Mockup Tersedia", en: "4 Mockups Live" },
      title: {
        id: "Property Financial System (Subsidi KPR)",
        en: "Property Financial System (Subsidized KPR)",
      },
      oneline: {
        id: "Dashboard 6 modul: Kurva S, RAB, approval dana, KYG, dan retensi bank 120 unit.",
        en: "6-module developer dashboard: S-Curve, budget approvals, KYG loans, and bank retention.",
      },
      problem: {
        id: "Harga jual subsidi dipatok tetap, sementara kebocoran RAB dan retensi bank >90 hari sering menggerus kas developer.",
        en: "Fixed subsidized pricing leaves zero room for budget leaks or bank retention funds locked past 90 days.",
      },
      solution: {
        id: "Membangun 6 modul: Executive Overview (Kurva S), Antrean Approval RAB, Simulasi HPP, Tracking KYG & Retensi, Pipeline Kavling, dan Legalitas BPN.",
        en: "Designed 6 modules: Executive S-Curve, Budget Approval Queue, Unit HPP Simulation, KYG & Retention Aging, Plot Pipeline, and BPN Legal Tracker.",
      },
      tools: "Web Dashboard · Financial Modeling · S-Curve & Cashflow Logic",
      impact: {
        id: "Kesehatan kas, pos over-budget, dan retensi bank >90 hari terbaca dalam 5 detik.",
        en: "Cash health, over-budget lines, and >90-day bank retentions visible in 5 seconds.",
      },
      images: [
        {
          src: "assets/projects/kpr/01-executive-overview.jpg",
          caption: { id: "Tab 1: Executive Overview, Kurva S & P&L Proyek", en: "Tab 1: Executive Overview, S-Curve & Project P&L" },
        },
        {
          src: "assets/projects/kpr/02-rab-approval.jpg",
          caption: { id: "Tab 2: Antrean Approval Dana & Breakdown RAB", en: "Tab 2: Fund Approval Queue & Budget Breakdown" },
        },
        {
          src: "assets/projects/kpr/03-cashflow-retensi.jpg",
          caption: { id: "Tab 4: Kredit Konstruksi KYG & Retensi Bank", en: "Tab 4: KYG Construction Loan & Bank Retention" },
        },
        {
          src: "assets/projects/kpr/04-legalitas-vendor.jpg",
          caption: { id: "Tab 6: Tracker Legalitas BPN & Kesiapan Vendor", en: "Tab 6: BPN Legal Milestone & Vendor Readiness" },
        },
      ],
      assetFolder: "assets/projects/kpr/",
    },
    {
      id: "phr-contract-monitoring",
      featured: false,
      categories: ["oilgas", "automation"],
      categoryLabel: { id: "Oil & Gas · PHR", en: "Oil & Gas · PHR" },
      status: { id: "Internal Production", en: "Internal Production" },
      title: {
        id: "Pertamina Hulu Rokan: Mitigation & Contract Monitoring",
        en: "Pertamina Hulu Rokan: Mitigation & Contract Monitoring",
      },
      oneline: {
        id: "Platform web monitoring 190+ kontrak aktif dan 200+ mitigasi tender PTK-007.",
        en: "In-house web platform tracking 190+ active contracts and 200+ PTK-007 mitigations.",
      },
      problem: {
        id: "Tracking kontrak lintas 4 zona sebelumnya tersebar di banyak Excel manual dengan risiko kontrak telat ~30%.",
        en: "Multi-zone contract tracking relied on fragmented spreadsheets with ~30% recurring late Contract In Place risk.",
      },
      solution: {
        id: "Membangun aplikasi web in-house dengan SLA vs Actual tracking, burn-rate forecast, Gantt PTK-007, dan laporan otomatis.",
        en: "Built an in-house web platform with SLA tracking, burn-rate forecasting, PTK-007 Gantt timelines, and automated reporting.",
      },
      tools: "Python · SQLite/PostgreSQL · HTML/CSS/JS · SharePoint RBAC",
      impact: {
        id: "Hemat ~Rp 1,3 Miliar/tahun biaya software vendor dan risiko telat turun menjadi <5%.",
        en: "~IDR 1.3B/year vendor software cost avoidance and late contract risk cut to <5%.",
      },
      images: [],
      assetFolder: "assets/projects/phr/01-dashboard.png",
    },
    {
      id: "pdsi-tender-automation",
      featured: false,
      categories: ["oilgas", "automation"],
      categoryLabel: { id: "Oil & Gas · Otomasi", en: "Oil & Gas · Automation" },
      status: { id: "Mockup & Bot", en: "Mockup & Bot" },
      title: {
        id: "Oil & Gas Tender Progress & Document Automation (PDSI)",
        en: "Oil & Gas Tender Progress & Document Automation (PDSI)",
      },
      oneline: {
        id: "Dashboard tracking tender end-to-end + otomasi checklist & generate dokumen via n8n/Telegram.",
        en: "End-to-end tender tracking dashboard paired with n8n/Telegram checklist and document automation.",
      },
      problem: {
        id: "Koordinasi tender bernilai tinggi lintas divisi rawan dokumen administrasi terlewat menjelang tenggat.",
        en: "High-value rig tenders involve multiple divisions where one missing document risks disqualification.",
      },
      solution: {
        id: "Dashboard pipeline tender terhubung dengan workflow n8n & bot Telegram untuk checklist otomatis dan generate draft dokumen.",
        en: "Tender pipeline dashboard wired to n8n workflows and a Telegram bot for automated checklists and document generation.",
      },
      tools: "Analytics Dashboard · n8n · Telegram Bot API · PTK-007 Logic",
      impact: {
        id: "Menjaga kepatuhan submit 100% tepat waktu dan mempercepat verifikasi lintas divisi.",
        en: "Supports 100% on-time bid compliance and faster cross-divisional document checks.",
      },
      images: [],
      assetFolder: "assets/projects/tender/01-tender-dashboard.png",
    },
    {
      id: "doctor-rodhy-clinic",
      featured: false,
      categories: ["business"],
      categoryLabel: { id: "Sistem Klinik", en: "Clinic System" },
      status: { id: "Terpasang", en: "Deployed" },
      title: {
        id: "Doctor Rodhy Clinic: Kasir sampai Kontrol Stok",
        en: "Doctor Rodhy Clinic: End-to-End POS & Stock",
      },
      oneline: {
        id: "Sistem operasional klinik satu pintu dari transaksi kasir hingga pemotongan stok obat otomatis.",
        en: "Unified clinic workflow linking cashier billing directly to automatic pharmacy stock deduction.",
      },
      problem: {
        id: "Catatan kasir dan stok obat yang terpisah menyulitkan rekonsiliasi omzet dan deteksi obat menipis.",
        en: "Separate billing and medicine logs made daily reconciliation and low-stock tracking error-prone.",
      },
      solution: {
        id: "Aplikasi kasir-inventaris terintegrasi yang otomatis memotong stok obat setiap transaksi dan merekap kas harian.",
        en: "Integrated POS-inventory system deducting medicine stock per transaction with automated daily cash reports.",
      },
      tools: "POS & Billing · Inventory Deduction · Daily Financial Summary",
      impact: {
        id: "Selisih stok berkurang drastis dan kontrol pengadaan obat jadi jauh lebih cepat.",
        en: "Reduced stock discrepancies and accelerated medicine restocking decisions.",
      },
      images: [],
      assetFolder: "assets/projects/clinic/01-pos-stock.png",
    },
    {
      id: "building-material-stock",
      featured: false,
      categories: ["business", "automation"],
      categoryLabel: { id: "Retail · Otomasi", en: "Retail · Automation" },
      status: { id: "Mockup", en: "Mockup" },
      title: {
        id: "Stock Control Automation: Toko Bangunan",
        en: "Stock Control Automation: Building Material Store",
      },
      oneline: {
        id: "Kendali stok otomatis multi-satuan (sak, batang, dus) dengan notifikasi reorder.",
        en: "Automated multi-unit inventory control (bags, rods, boxes) with low-stock alerts.",
      },
      problem: {
        id: "Ratusan SKU material dengan satuan berbeda membuat stok fisik sering meleset dari catatan.",
        en: "Hundreds of fast-moving SKUs with mixed units lead to stockouts and record mismatches.",
      },
      solution: {
        id: "Sistem stock control dengan konversi UOM otomatis, log masuk-keluar cepat, dan pengingat reorder point.",
        en: "Stock control with automatic UOM conversion, rapid inbound/outbound logging, and reorder alerts.",
      },
      tools: "Inventory Control · Multi-UOM Logic · Automated Alerts",
      impact: {
        id: "Mencegah kehabisan barang laris dan memberi pemilik visibilitas gudang dalam satu layar.",
        en: "Prevents stockouts on core materials with single-screen warehouse visibility.",
      },
      images: [],
      assetFolder: "assets/projects/stock/01-stock-control.png",
    },
  ],

  experience: [
    {
      period: { id: "Nov 2026 - Skrg", en: "Nov 2026 - Present" },
      current: true,
      role: "Planning & Evaluation Engineer (DWI)",
      company: "PT Pertamina Hulu Rokan",
      impact: {
        id: "Membangun sistem monitoring 190+ kontrak (~Rp 1,3M/thn cost avoidance, telat <5%).",
        en: "Built in-house platform for 190+ contracts (~IDR 1.3B/yr cost avoidance, <5% late risk).",
      },
    },
    {
      period: { id: "Des 2025 - Nov 2026", en: "Dec 2025 - Nov 2026" },
      current: false,
      role: "Bidding Specialist",
      company: "PT Pertamina Drilling Services Indonesia",
      impact: {
        id: "Memimpin strategi tender rig hingga USD 175 Juta & membangun Tender Monitoring Dashboard.",
        en: "Led rig tender strategy up to USD 175M & built internal Tender Monitoring Dashboard.",
      },
    },
    {
      period: { id: "Sep 2024 - Des 2025", en: "Sep 2024 - Dec 2025" },
      current: false,
      role: "Bidding Analyst",
      company: "PT Pertamina Drilling Services Indonesia",
      impact: {
        id: "Mencapai 100% kepatuhan submit tender & koordinasi konsorsium internasional.",
        en: "Achieved 100% bid submission compliance & coordinated international consortiums.",
      },
    },
    {
      period: { id: "Feb 2024 - Sep 2024", en: "Feb 2024 - Sep 2024" },
      current: false,
      role: "Business Development Engineer",
      company: "PT Eon Chemical Putra",
      impact: {
        id: "Memimpin proyek Tambun Field Rp 9,7M & memenangkan tender PetroChina Rp 2M.",
        en: "Directed IDR 9.7B Tambun Field project & won IDR 2B PetroChina tender.",
      },
    },
    {
      period: { id: "Agu 2023 - Feb 2024", en: "Aug 2023 - Feb 2024" },
      current: false,
      role: "Tender & Sales Engineer",
      company: "PT Nurman Mitra Sentosa",
      impact: {
        id: "Penjualan teknis & penyusunan dokumen tender casing/wellhead 100% patuh ITB.",
        en: "Technical sales & 100% ITB-compliant casing/wellhead bid preparation.",
      },
    },
  ],

  education: {
    degree: {
      id: 'S.T. Teknik Perminyakan · UPN "Veteran" Yogyakarta',
      en: 'B.Eng. Petroleum Engineering · UPN "Veteran" Yogyakarta',
    },
    meta: "2019 - 2023 · GPA 3.36 / 4.00 · Accreditation A",
  },

  certCategories: [
    { id: "all", label: { id: "Semua (8)", en: "All (8)" } },
    { id: "procurement", label: { id: "Migas & Proyek", en: "O&G & Project" } },
    { id: "hse", label: { id: "HSE & ISO", en: "HSE & ISO" } },
    { id: "commercial", label: { id: "Komersial", en: "Commercial" } },
  ],

  certifications: [
    {
      category: "procurement",
      categoryLabel: "PTK-007",
      name: { id: "Pengadaan Barang & Jasa PTK 007 Rev 5 Migas", en: "Upstream O&G Procurement (PTK-007 Rev. 5)" },
      issuerId: "143.PUOG.ALPHAPI.0426",
      date: "Apr 2026",
    },
    {
      category: "commercial",
      categoryLabel: "Sales",
      name: { id: "Certified Sales Professional", en: "Certified Sales Professional" },
      issuerId: "ESAS/CSP-XXX-II-2026",
      date: "Apr 2026",
    },
    {
      category: "procurement",
      categoryLabel: "Project",
      name: { id: "Project Management (Oxford Home Study)", en: "Project Management (Oxford Home Study)" },
      issuerId: "OHSC",
      date: "Mar 2025",
    },
    {
      category: "hse",
      categoryLabel: "HSE",
      name: { id: "Sistem Manajemen Keselamatan Kerja (SMK3)", en: "SMK3 Safety Management Awareness" },
      issuerId: "34773/OT/ISS/II/2025",
      date: "Feb 2025",
    },
    {
      category: "hse",
      categoryLabel: "ISO",
      name: { id: "ISO 45001:2018 Safety Management System", en: "ISO 45001:2018 Safety Management System" },
      issuerId: "34746/OT/ISS/II/2025",
      date: "Feb 2025",
    },
    {
      category: "hse",
      categoryLabel: "ISO",
      name: { id: "ISO 9001:2015 Quality Management System", en: "ISO 9001:2015 Quality Management System" },
      issuerId: "34719/OT/ISS/II/2025",
      date: "Feb 2025",
    },
    {
      category: "hse",
      categoryLabel: "ISO",
      name: { id: "ISO 14001:2015 Environmental Management", en: "ISO 14001:2015 Environmental Management" },
      issuerId: "34692/OT/ISS/II/2025",
      date: "Feb 2025",
    },
    {
      category: "hse",
      categoryLabel: "CSMS",
      name: { id: "CSMS in Oil & Gas Project", en: "CSMS in Oil & Gas Project" },
      issuerId: "005.CSMSOGP.ALPHAPI.IX.2024",
      date: "Sep 2024",
    },
  ],

  services: [
    { num: "01", text: { id: "Dashboard Keuangan, RAB, Kurva S & Monitoring Kontrak", en: "Financial, Budget, S-Curve & Contract Monitoring Dashboards" } },
    { num: "02", text: { id: "Sistem Operasional & Kontrol Stok (Klinik, Toko, Gudang)", en: "Operational & Stock Control Systems (Clinics, Retail, Warehouses)" } },
    { num: "03", text: { id: "Otomasi Checklist, Generate Dokumen & Bot n8n / Telegram", en: "Checklist, Document Generation & n8n / Telegram Bot Automation" } },
  ],
};
