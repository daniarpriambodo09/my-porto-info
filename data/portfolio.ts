export type ProjectCategory = "Magang" | "Akademik" | "Personal";
export type ProjectFilter = "semua" | "fullstack" | "ai-data";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  domain: Exclude<ProjectFilter, "semua">;
  filter: "magang" | "akademik" | "personal";
  org: string;
  role: string;
  period: string;
  tech: string[];
  summary: string;
  points: string[];
  featured?: boolean;
  status?: string;
  image?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: "Magang Industri" | "Akademik" | "Personal";
  description: string;
  highlights: string[];
  current?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface TechMarqueeItem {
  name: string;
  category: string;
  iconKey:
  | "nextjs"
  | "typescript"
  | "fastapi"
  | "postgresql"
  | "docker"
  | "python"
  | "pytorch"
  | "tensorflow"
  | "pgvector"
  | "tailwind";
}

export const PROFILE = {
  name: "Daniar Priambodo",
  tagline: "Full Stack Developer & Data Science",
  headline: "Membangun sistem web end-to-end dan solusi data/AI.",
  bio: "Mahasiswa Applied Data Science di Politeknik Elektronika Negeri Surabaya (PENS / EEPIS). Fokus pada pengembangan aplikasi web modern dan pipeline data/AI menggunakan TypeScript/Next.js, Python/FastAPI, dan PostgreSQL.",
  availability: "Terbuka untuk kolaborasi & peluang baru",
  location: "Surabaya, Indonesia",
  institution: "PENS / EEPIS",
  avatarUrl: "/images/daniar-avatar.png",
  heroPhotoUrl: "/images/daniar-hero.jpg",
  email: "daniarpriambodo11@gmail.com",
  githubUrl: "https://github.com/daniarpriambodo09",
  linkedinUrl: "https://www.linkedin.com/in/daniar-priambodo-2a9337363/",
};

export const TECH_MARQUEE: TechMarqueeItem[] = [
  { name: "Next.js", category: "Full Stack", iconKey: "nextjs" },
  { name: "TypeScript", category: "Language", iconKey: "typescript" },
  { name: "FastAPI", category: "Backend API", iconKey: "fastapi" },
  { name: "PostgreSQL", category: "Database", iconKey: "postgresql" },
  { name: "Docker", category: "DevOps", iconKey: "docker" },
  { name: "Python", category: "Data & AI", iconKey: "python" },
  { name: "TensorFlow", category: "Deep Learning", iconKey: "tensorflow" },
  { name: "PyTorch", category: "Deep Learning", iconKey: "pytorch" },
  { name: "pgvector", category: "Vector DB", iconKey: "pgvector" },
  { name: "Tailwind CSS", category: "Styling", iconKey: "tailwind" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "web-backend",
    title: "Web & Backend",
    subtitle: "Arsitektur aplikasi end-to-end, REST API, dan skema relasional",
    items: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    id: "data-ai",
    title: "Data & AI",
    subtitle: "Pemodelan prediktif, computer vision, dan sistem RAG klinis",
    items: [
      "LLM + RAG",
      "Sentence Transformers",
      "CNN (TensorFlow / PyTorch)",
      "Time-series Forecasting",
      "GIS Spatial Analysis",
    ],
  },
  {
    id: "tools",
    title: "Tools & Infrastruktur",
    subtitle: "Containerization, integrasi ETL, testing, dan otomasi",
    items: ["Docker", "Pentaho PDI", "pytest", "ccxt", "Nodemailer"],
  },
];

export const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "semua", label: "Semua" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai-data", label: "AI & Data" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "enterprise-doc-rag",
    index: "01",
    title: "TanyaDoc — Enterprise Document RAG",
    category: "Personal",
    domain: "ai-data",
    filter: "personal",
    org: "Personal Project · tanyadoc.my.id",
    role: "AI & Full Stack Engineer",
    period: "Nov 2026",
    status: "Live",
    image: "/images/projects/tanyadoc.png",
    liveUrl: "https://www.tanyadoc.my.id/",
    tech: [
      "Next.js",
      "FastAPI",
      "pgvector",
      "BM25",
      "Gemini API",
      "Groq LLM",
      "PostgreSQL",
      "Docker",
    ],
    summary:
      "Sistem RAG siap produksi untuk analisis dokumen PDF kompleks dengan Hybrid Search (pgvector + BM25), guardrails anti-halusinasi, dan sitasi per halaman.",
    points: [
      "Layout-aware PDF & table parsing dengan pymupdf4llm yang menjaga struktur heading, tabel, dan metadata page_number.",
      "Two-stage Hybrid Search menggabungkan pgvector HNSW (embedding Gemini 768-d) dan BM25Okapi lexical reranking.",
      "Guardrails anti-halusinasi dengan sitasi [Nama File, Hal. X] dan penolakan jujur untuk pertanyaan di luar konteks.",
      "Manajemen basis pengetahuan idempoten (anti-duplikasi upload & hapus dokumen) serta evaluasi kuantitatif Recall@5 100%.",
    ],
    featured: true,
  },
  {
    id: "permit",
    index: "02",
    title: "Work Permit & Document Procedure System",
    category: "Magang",
    domain: "fullstack",
    filter: "magang",
    org: "PT. Jatim Autocomp Indonesia (PT JAI)",
    role: "Full Stack Web Developer Intern",
    period: "Jan 2026 – Jun 2026",
    status: "Internal (PT JAI)",
    image: "/images/projects/e-permit-jai.png",
    liveUrl: undefined,
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Nodemailer"],
    summary:
      "Aplikasi web yang mendigitalkan izin kerja dan prosedur dokumen untuk pekerja internal maupun eksternal.",
    points: [
      "JWT authentication dan role-based access control dengan 8 role.",
      "Alur persetujuan multi-tahap untuk pekerja internal dan eksternal.",
      "Notifikasi email event-driven dengan Nodemailer; konfigurasi SMTP dipindah dari environment variable hardcoded ke fitur pengaturan di database.",
      "Skema PostgreSQL dan endpoint RESTful untuk formulir izin, persetujuan, dan unggah berkas; berkas dilayani lewat API route, bukan folder publik.",
      "Unggah JSA (Job Safety Analysis) pada formulir hot work, workshop, dan height work.",
      "Menelusuri masalah integrasi lintas stack: cookie path yang memicu redirect loop, basePath hilang pada URL fetch, serta ketidakcocokan kolom/placeholder SQL.",
      "Menulis laporan magang bersama dan menyiapkan presentasi sidang 23 slide.",
    ],
    featured: true,
  },
  {
    id: "nusarisk",
    index: "03",
    title: "NUSARISK — Market Early Warning",
    category: "Personal",
    domain: "ai-data",
    filter: "personal",
    org: "Personal Project · Vercel",
    role: "AI & Full Stack Engineer",
    period: "Dec 2026",
    status: "Live",
    image: "/images/projects/market-early-warning.png",
    liveUrl: "http://market-early-warning.vercel.app/",
    tech: [
      "Next.js",
      "Python",
      "IndoBERT ONNX",
      "LightGBM",
      "Neon PostgreSQL",
      "Groq LLM",
    ],
    summary:
      "Sistem peringatan dini gejolak pasar modal Indonesia (IHSG & USD/IDR) berbasis fusi multimodal sentimen IndoBERT ONNX INT8 dan LightGBM.",
    points: [
      "Pipeline micro-batch 15 menit yang mengumpulkan data intraday IHSG (^JKSE), USD/IDR, RSS berita ekonomi, dan komentar YouTube ke Neon PostgreSQL.",
      "Inferensi sentimen IndoBERT terkuantisasi ONNX INT8 yang dipadukan dengan klasifikasi 3 rezim risiko LightGBM (4-Fold CV), IsolationForest, dan Granger Causality.",
      "Konsol pemantauan real-time Next.js dilengkapi simulasi What-If, replay historis, dan asisten analis pasar berbasis AI.",
    ],
    featured: true,
  },
  {
    id: "sidesa",
    index: "04",
    title: "SiDesa — Village Development Disparities in East Java",
    category: "Akademik",
    domain: "ai-data",
    filter: "akademik",
    org: "Analisis Data · GIS · Vercel",
    role: "Data & GIS Analyst",
    period: "Aug 2025 – Dec 2025",
    status: "Live",
    image: "/images/projects/sidesa.png",
    liveUrl: "https://sidesa-jatim.vercel.app/",
    tech: ["Python", "GIS", "Next.js", "Dashboard"],
    summary:
      "Dasbor spasial interaktif untuk membaca ketimpangan dan tipologi pembangunan desa di Jawa Timur.",
    points: [
      "Membangun dasbor spasial interaktif untuk memvisualisasikan ketimpangan wilayah.",
      "Memproses dan mengintegrasikan data sosial ekonomi dengan shapefile GIS untuk analisis geospasial.",
      "Menganalisis data regional untuk mengidentifikasi pola pembangunan.",
    ],
    featured: true,
  },
  {
    id: "ecoscan",
    index: "05",
    title: "EcoScan — Web-Based Waste Classification with CNN",
    category: "Akademik",
    domain: "ai-data",
    filter: "akademik",
    org: "Computer Vision · Vercel",
    role: "ML Engineer",
    period: "Sep 2025 – Dec 2025",
    status: "Live",
    image: "/images/projects/ecoscan.png",
    liveUrl: "https://trash-project-5ct6.vercel.app/",
    tech: ["Python", "TensorFlow", "PyTorch", "CNN", "Next.js"],
    summary:
      "Klasifikasi sampah berbasis CNN yang terintegrasi ke aplikasi web secara real-time.",
    points: [
      "Membangun model klasifikasi gambar CNN untuk mengenali kategori sampah.",
      "Mengumpulkan, membersihkan, dan mengaugmentasi dataset gambar untuk meningkatkan generalisasi.",
      "Mengintegrasikan model terlatih ke aplikasi web untuk klasifikasi sampah real-time.",
    ],
    featured: true,
  },
  {
    id: "crypto",
    index: "06",
    title: "Crypto Trading Bot — Binance MACD Dashboard",
    category: "Personal",
    domain: "fullstack",
    filter: "personal",
    org: "Personal Project · Vercel",
    role: "Full Stack & Quant Developer",
    period: "Nov 2026 – sekarang",
    status: "Live",
    image: "/images/projects/binance-macd.png",
    liveUrl: "https://binance-macd-dashboard.vercel.app/",
    tech: [
      "Next.js",
      "TradingView Charts",
      "Binance Testnet",
      "Neon PostgreSQL",
      "FastAPI",
      "ccxt",
    ],
    summary:
      "Terminal eksekusi sinyal MACD crossover otomatis (Paper Trading & Binance Spot Testnet) dengan proteksi idempotensi berbasis PostgreSQL.",
    points: [
      "Evaluasi sinyal MACD crossover berbasis confirmed candle close (anti-repainting) pada multi-symbol dan multi-timeframe dengan TradingView Lightweight Charts.",
      "Eksekusi ganda Paper Trading (simulasi aman) dan signed MARKET order ke Binance Spot Testnet lengkap dengan pemantauan latensi API.",
      "Idempotensi deterministik tingkat database di Neon PostgreSQL untuk mencegah eksekusi order duplikat saat reload maupun cold-start, disertai audit log penuh.",
    ],
    featured: true,
  },
  {
    id: "beyond",
    index: "07",
    title: "Beyond AI — Clinical Conversation Summarization",
    category: "Akademik",
    domain: "ai-data",
    filter: "akademik",
    org: "Proyek Akhir (Skripsi)",
    role: "AI & Full Stack Engineer",
    period: "2026",
    tech: [
      "FastAPI",
      "pgvector",
      "Sentence Transformers",
      "Gemini API",
      "Faster-Whisper",
      "Next.js",
      "Docker",
    ],
    summary:
      "Platform yang mengubah percakapan asesmen psikologis berbahasa Indonesia menjadi catatan SOAP terstruktur.",
    points: [
      "Pipeline LLM + RAG dua tahap untuk menghasilkan catatan SOAP klinis yang akurat.",
      "Transkripsi audio otomatis dengan Faster-Whisper dan pencarian semantik berbasis pgvector.",
      "Evaluasi komprehensif menggunakan metrik ROUGE, BERTScore, dan rubrik psikolog.",
    ],
    featured: true,
  },
  {
    id: "churn-retention-ai",
    index: "08",
    title: "Churn Retention AI",
    category: "Personal",
    domain: "ai-data",
    filter: "personal",
    org: "Personal Project · Vercel",
    role: "AI & Full Stack Developer",
    period: "Nov 2026",
    status: "Live",
    liveUrl: "https://frontend-one-omega-64.vercel.app/",
    tech: ["Next.js", "TypeScript", "Python", "Machine Learning", "AI"],
    summary:
      "Aplikasi AI untuk memprediksi risiko churn pelanggan dan merekomendasikan strategi retensi berbasis data.",
    points: [
      "Membangun antarmuka web interaktif untuk memantau profil risiko churn dan insight retensi pelanggan.",
      "Mengintegrasikan model machine learning dan analisis AI untuk mendukung pengambilan keputusan retensi.",
      "Telah di-deploy dan dapat diakses langsung melalui https://frontend-one-omega-64.vercel.app/.",
    ],
  },
  {
    id: "echecksheet",
    index: "09",
    title: "E-Checksheet — Production Floor QA App",
    category: "Magang",
    domain: "fullstack",
    filter: "magang",
    org: "PT. Jatim Autocomp Indonesia (PT JAI)",
    role: "Full Stack Web Developer Intern",
    period: "May 2026",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Zebra TC21"],
    summary:
      "Aplikasi quality assurance di lantai produksi bersama pemindai genggam Zebra TC21.",
    points: [
      "Alur pengikatan perangkat fisik berbasis QR dengan deteksi platform dan pelacakan perangkat end-to-end.",
      "Panel admin untuk pengelolaan perangkat, pra-registrasi, dan pencetakan label QR.",
      "Mengganti daftar tipe gauge yang hardcoded dengan pendekatan berbasis database melalui endpoint GET/POST/DELETE.",
    ],
  },
  {
    id: "culturace",
    index: "10",
    title: "Culturace 2026 — Fun Run Event Website",
    category: "Personal",
    domain: "fullstack",
    filter: "personal",
    org: "Masjid Merah Fun Run",
    role: "Website & Proposal Lead",
    period: "Sep 2026 – sekarang",
    tech: ["Next.js", "Event Website", "Sponsorship Proposal"],
    summary:
      "Website acara 5K fun run beserta proposal sponsorship untuk Masjid Merah Fun Run 2026.",
    points: [
      "Membangun website acara Masjid Merah Fun Run 2026.",
      "Menyusun proposal sponsorship, termasuk RAB 16 item sebesar Rp 247,5 juta dan target 1.750 pelari.",
    ],
  },
  {
    id: "langit",
    index: "11",
    title: "Langit.in — Climate Forecasting System for East Java",
    category: "Akademik",
    domain: "ai-data",
    filter: "akademik",
    org: "Time-series ML",
    role: "Data Scientist",
    period: "Feb 2025 – Jun 2025",
    tech: ["Python", "Time-Series", "Machine Learning"],
    summary:
      "Sistem prakiraan iklim Jawa Timur dengan model deret waktu dan machine learning.",
    points: [
      "Membangun model peramalan deret waktu dan machine learning.",
      "Membersihkan dataset iklim multi-tahun sebagai masukan peramalan.",
      "Mengevaluasi model dengan RMSE, MAE, dan cross-validation.",
    ],
  },
  {
    id: "erp",
    index: "12",
    title: "ERP Supply Chain Data Mart — Production Module",
    category: "Akademik",
    domain: "ai-data",
    filter: "akademik",
    org: "Data Engineering",
    role: "Data Engineer",
    period: "May 2025 – Jun 2025",
    tech: ["Pentaho PDI", "PostgreSQL", "MySQL"],
    summary:
      "Pipeline ETL yang menyatukan data modul produksi ke Supply Chain Data Mart.",
    points: [
      "Mengembangkan dan mengelola pipeline ETL untuk mengintegrasikan data modul produksi ke Supply Chain Data Mart.",
      "Mengekstrak data dari sumber ERP PostgreSQL dan MySQL, lalu mentransformasi dan memuatnya ke tabel analitis terpusat.",
      "Merancang model data fact–dimension untuk analitik alur produksi dan pelaporan rantai pasok.",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "pt-jai-intern",
    period: "Jan 2026 – Jun 2026",
    title: "Full Stack Web Developer Intern",
    organization: "PT. Jatim Autocomp Indonesia (PT JAI)",
    type: "Magang Industri",
    current: true,
    description:
      "Merancang dan mengembangkan sistem internal pabrik berskala produksi menggunakan Next.js, TypeScript, dan PostgreSQL.",
    highlights: [
      "Membangun Work Permit & Document Procedure Management System dengan RBAC 8 role, alur persetujuan multi-tahap, unggah JSA, dan notifikasi email event-driven.",
      "Mengembangkan E-Checksheet Production Floor QA App yang terintegrasi dengan pemindai genggam Zebra TC21 dan pengikatan perangkat berbasis QR.",
      "Menyelesaikan debugging lintas stack (cookie path, basePath fetch, query SQL) serta menyusun laporan dan presentasi sidang 23 slide.",
    ],
  },
  {
    id: "beyond-ai-thesis",
    period: "2026",
    title: "Applied Data Science — Proyek Akhir (Skripsi)",
    organization: "Politeknik Elektronika Negeri Surabaya (PENS / EEPIS)",
    type: "Akademik",
    description:
      "Meneliti dan membangun Beyond AI: platform peringkasan percakapan klinis psikologis berbahasa Indonesia menjadi catatan SOAP.",
    highlights: [
      "Mengorkestrasi pipeline audio-to-SOAP menggunakan Faster-Whisper, Sentence Transformers, pgvector, FastAPI, dan Gemini API dalam container Docker.",
      "Mengevaluasi kualitas ringkasan dengan ROUGE, BERTScore, serta validasi rubrik psikolog.",
    ],
  },
  {
    id: "personal-2026",
    period: "Sep 2026 – sekarang",
    title: "Crypto Trading Bot Platform & Culturace 2026",
    organization: "Proyek Mandiri & Komunitas",
    type: "Personal",
    description:
      "Mengembangkan platform eksekusi webhook trading idempoten (FastAPI + ccxt) serta website acara Masjid Merah Fun Run 2026.",
    highlights: [
      "Implementasi validasi signature webhook, manajemen risiko (leverage, TP/SL, harga likuidasi), dan dasbor Next.js.",
      "Merilis website event 5K fun run dengan target 1.750 pelari dan penyusunan RAB sponsorship.",
    ],
  },
  {
    id: "academic-2025",
    period: "2025",
    title: "Proyek Data Science, GIS & Data Engineering",
    organization: "Politeknik Elektronika Negeri Surabaya (PENS / EEPIS)",
    type: "Akademik",
    description:
      "Mengerjakan rangkaian proyek analitik: SiDesa (GIS), EcoScan (CNN), Langit.in (Time-Series), dan ERP Supply Chain Data Mart (ETL).",
    highlights: [
      "Membangun model klasifikasi citra, peramalan iklim multi-tahun, dasbor spasial desa, dan skema fact–dimension.",
    ],
  },
];
