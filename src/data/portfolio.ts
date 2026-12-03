export type Lang = "en" | "id";

export interface BlueprintNode {
  id: string;
  label: string;
  shortLabel: string;
  layer: { en: string; id: string };
  tech: string[];
  summary: { en: string; id: string };
  decision: { en: string; id: string };
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: { en: string; id: string };
  location?: string;
  category: string;
  stack: string[];
  metrics?: { en: string[]; id: string[] };
  screenshots?: string[];
  playStoreUrl?: string;
  summary: { en: string; id: string };
  challenge: { en: string; id: string };
  architecture: { en: string; id: string };
  impact: { en: string; id: string };
  repos?: { label: string; url: string }[];
  featured?: boolean;
}

export interface ExperienceItem {
  role: { en: string; id: string };
  company: string;
  period: string;
  badge?: { en: string; id: string };
  bullets: { en: string[]; id: string[] };
}

export const PROFILE = {
  name: "Amin Rois",
  role: {
    en: "Full-Stack Developer & Technical Lead",
    id: "Full-Stack Developer & Technical Lead",
  },
  location: "Gunungpati, Semarang, Indonesia",
  phone: "+62 856-9771-1195",
  whatsappUrl: "https://wa.me/6285697711195",
  email: "amin.rois10@gmail.com",
  github: "https://github.com/aminrois",
  githubHandle: "github.com/aminrois",
  cvPath: "/Amin-Rois-CV.pdf",
};

export const UI_COPY = {
  nav: {
    pillars: { en: "Capabilities", id: "Kapabilitas" },
    blueprint: { en: "Architecture", id: "Arsitektur" },
    projects: { en: "Case Studies", id: "Studi Kasus" },
    experience: { en: "Experience", id: "Pengalaman" },
    contact: { en: "Contact", id: "Kontak" },
    downloadCv: { en: "Download CV", id: "Unduh CV" },
    searchHint: { en: "Search / Cmd+K", id: "Cari / Cmd+K" },
  },
  hero: {
    status: {
      en: "Open to Full-Time Technical Lead & Senior Full-Stack Roles",
      id: "Terbuka untuk Peran Technical Lead & Senior Full-Stack",
    },
    headlinePrefix: {
      en: "Engineering resilient",
      id: "Membangun sistem bisnis",
    },
    headlineAccent: {
      en: "business systems & hybrid infrastructure.",
      id: "& infrastruktur hybrid yang tangguh.",
    },
    description: {
      en: "6+ years translating complex operational workflows into production web applications, POS/ERP/LMS platforms, and Linux-based hybrid servers—bridging clean software architecture with measurable SEO & digital growth.",
      id: "6+ tahun menerjemahkan alur bisnis kompleks menjadi aplikasi web produksi, sistem POS/ERP/LMS, dan server hybrid berbasis Linux—menghubungkan arsitektur perangkat lunak yang rapi dengan pertumbuhan SEO & digital marketing yang terukur.",
    },
    ctaPrimary: { en: "Explore Case Studies", id: "Lihat Studi Kasus" },
    ctaSecondary: { en: "Download CV (PDF)", id: "Unduh CV (PDF)" },
    stats: [
      { value: "6+", label: { en: "Years Experience", id: "Tahun Pengalaman" } },
      { value: "50+", label: { en: "Web & SEO Projects", id: "Proyek Web & SEO" } },
      { value: "100–700%", label: { en: "Organic Traffic Growth", id: "Pertumbuhan Trafik Organik" } },
      { value: "100+", label: { en: "Team Leadership", id: "Kepemimpinan Tim" } },
    ],
  },
  pillars: {
    eyebrow: { en: "Core Capabilities", id: "Kapabilitas Utama" },
    title: {
      en: "From business discovery to production servers & growth.",
      id: "Dari analisis bisnis, server produksi, hingga pertumbuhan digital.",
    },
    items: [
      {
        title: { en: "Custom Business Systems", id: "Sistem Informasi Bisnis" },
        desc: {
          en: "End-to-end architecture and full-stack delivery for multi-branch POS, ERP, CRM, and LMS platforms handling tens of thousands of SKUs and thousands of users.",
          id: "Perancangan arsitektur dan pengembangan full-stack untuk POS multi-cabang, ERP, CRM, dan LMS yang menangani puluhan ribu produk serta ribuan pengguna.",
        },
        tags: ["React", "Next.js", "Node.js", "PHP", "PostgreSQL"],
      },
      {
        title: { en: "Linux & Hybrid Infrastructure", id: "Infrastruktur Linux & Hybrid" },
        desc: {
          en: "Local-first Linux LAN servers paired with Cloudflare secure remote access—keeping multi-branch operations fast and online even when ISP links fluctuate.",
          id: "Server lokal Linux berbasis LAN yang dipadukan dengan akses jarak jauh Cloudflare—menjaga operasional tetap cepat dan stabil.",
        },
        tags: ["Linux Server", "Docker", "Cloudflare", "Local LAN"],
      },
      {
        title: { en: "Digital Marketing, SEO & Ads", id: "Digital Marketing, SEO & Ads" },
        desc: {
          en: "Proven growth execution across Technical SEO, Google Ads, Meta Ads, and Google AdSense—driving 100%–700% organic traffic growth and managing up to ~IDR 150M/month ad spend.",
          id: "Eksekusi pertumbuhan digital mencakup Technical SEO, Google Ads, Meta Ads, dan Google AdSense—mencatat 100–700% kenaikan trafik organik serta mengelola budget iklan hingga ~Rp150 juta/bulan.",
        },
        tags: ["Technical SEO", "Google Ads", "Meta Ads", "Google AdSense"],
      },
    ],
  },
  blueprint: {
    eyebrow: { en: "Interactive Architecture", id: "Arsitektur Interaktif" },
    title: {
      en: "Hybrid Infrastructure Blueprint — Kota Baru Mandiri",
      id: "Blueprint Infrastruktur Hybrid — Kota Baru Mandiri",
    },
    subtitle: {
      en: "Click any node in the system topology below to inspect how local LAN reliability and Cloudflare remote access serve 150–200 daily users across branches and warehouses.",
      id: "Klik node pada topologi sistem di bawah untuk melihat bagaimana keandalan LAN lokal dan akses jarak jauh Cloudflare melayani 150–200 pengguna harian di berbagai cabang dan gudang.",
    },
    decisionLabel: { en: "Engineering Rationale", id: "Keputusan Teknis" },
  },
  projects: {
    eyebrow: { en: "Selected Case Studies", id: "Studi Kasus Pilihan" },
    title: {
      en: "Systems built for real-world operations.",
      id: "Sistem yang dibangun untuk operasional nyata.",
    },
    allFilter: { en: "All", id: "Semua" },
    inspectBtn: { en: "Inspect Case Study", id: "Detail Studi Kasus" },
    modal: {
      challenge: { en: "The Challenge", id: "Tantangan" },
      architecture: { en: "Architecture & Solution", id: "Arsitektur & Solusi" },
      impact: { en: "Outcome & Impact", id: "Hasil & Dampak" },
      stack: { en: "Technology Stack", id: "Teknologi yang Digunakan" },
      screenshots: { en: "Production Interface Previews", id: "Pratinjau Antarmuka Produksi" },
      playStore: { en: "View on Google Play Store", id: "Lihat di Google Play Store" },
    },
  },
  experience: {
    eyebrow: { en: "Track Record", id: "Rekam Jejak" },
    title: {
      en: "Experience, Leadership & Academic Roles",
      id: "Pengalaman, Kepemimpinan & Akademik",
    },
    educationTitle: { en: "Education & Teaching", id: "Pendidikan & Mengajar" },
  },
  stack: {
    eyebrow: { en: "Technical & Growth Matrix", id: "Kompetensi Teknis & Growth" },
    title: { en: "Tools & Technologies", id: "Teknologi & Perangkat" },
  },
  contact: {
    eyebrow: { en: "Let's Connect", id: "Mari Terhubung" },
    title: {
      en: "Looking for a Technical Lead or Senior Full-Stack Engineer?",
      id: "Sedang mencari Technical Lead atau Senior Full-Stack Engineer?",
    },
    subtitle: {
      en: "Available for full-time engineering leadership roles, system architecture consulting, and custom web application delivery across Indonesia.",
      id: "Tersedia untuk peran penuh waktu, konsultasi arsitektur sistem, maupun pengembangan aplikasi web khusus di Indonesia.",
    },
    copyEmail: { en: "Copy Email", id: "Salin Email" },
    copied: { en: "Email Copied!", id: "Email Disalin!" },
  },
};

export const BLUEPRINT_NODES: BlueprintNode[] = [
  {
    id: "terminals",
    label: "POS & Multi-Branch Terminals",
    shortLabel: "LAN Clients",
    layer: { en: "Edge / Storefront", id: "Ujung Operasional" },
    tech: ["React", "Next.js", "Tailwind CSS", "LAN Wi-Fi/Ethernet"],
    summary: {
      en: "150–200 active users across cashiers, branches, and warehouses access POS and ERP modules directly over the local area network with near-zero latency.",
      id: "150–200 pengguna aktif di kasir, cabang, dan gudang mengakses modul POS dan ERP langsung melalui jaringan LAN lokal dengan latensi sangat rendah.",
    },
    decision: {
      en: "Keeping daily transactions on local LAN prevents store slowdowns or downtime when external internet connections fluctuate.",
      id: "Menjalankan transaksi harian di LAN lokal mencegah kasir melambat atau berhenti saat koneksi internet eksternal terganggu.",
    },
  },
  {
    id: "linux-server",
    label: "Local Linux Server",
    shortLabel: "Linux Host",
    layer: { en: "On-Premise Compute", id: "Server Lokal" },
    tech: ["Linux Server", "Docker", "Reverse Proxy", "Systemd"],
    summary: {
      en: "Dedicated on-premise Linux server hosting modular application services and managing internal routing across branches and warehouses.",
      id: "Server Linux on-premise yang menjalankan layanan aplikasi modular serta mengatur routing internal antar cabang dan gudang.",
    },
    decision: {
      en: "Full control over hardware, automated backups, and zero recurring cloud compute bottlenecks for high-frequency local operations.",
      id: "Kontrol penuh atas hardware, backup otomatis, dan bebas biaya komputasi cloud yang membengkak untuk operasional lokal berfrekuensi tinggi.",
    },
  },
  {
    id: "app-db",
    label: "Modular App & PostgreSQL",
    shortLabel: "Core Engine",
    layer: { en: "Application & Data", id: "Aplikasi & Basis Data" },
    tech: ["Node.js", "PHP", "REST API", "PostgreSQL"],
    summary: {
      en: "Modular backend services powering tens of thousands of product SKUs, multi-warehouse stock, POS billing, and ERP reporting on PostgreSQL.",
      id: "Layanan backend modular yang mengelola puluhan ribu SKU produk, stok multi-gudang, transaksi POS, dan pelaporan ERP di atas PostgreSQL.",
    },
    decision: {
      en: "Modular separation allows each business unit (POS, ERP, warehouse, custom tools) to evolve independently while sharing a single source of truth.",
      id: "Pemisahan modular memungkinkan setiap unit bisnis (POS, ERP, gudang, aplikasi khusus) berkembang mandiri di atas satu sumber data terpadu.",
    },
  },
  {
    id: "cloudflare",
    label: "Cloudflare Hybrid Tunnel",
    shortLabel: "Cloudflare",
    layer: { en: "Secure Remote Gateway", id: "Gerbang Akses Aman" },
    tech: ["Cloudflare", "Zero-Port Exposure", "HTTPS/TLS"],
    summary: {
      en: "Encrypted outbound tunnel connecting the local Linux server to Cloudflare's edge without exposing raw public IP ports.",
      id: "Tunnel terenkripsi yang menghubungkan server Linux lokal ke jaringan Cloudflare tanpa membuka port IP publik secara langsung.",
    },
    decision: {
      en: "Eliminates the need for static public IPs or risky router port-forwarding while providing encrypted remote HTTPS access.",
      id: "Menghilangkan ketergantungan pada IP publik statis atau port-forwarding router yang berisiko, sekaligus menyediakan akses HTTPS terenkripsi.",
    },
  },
  {
    id: "remote-owner",
    label: "Remote Management",
    shortLabel: "Remote Access",
    layer: { en: "External Access", id: "Akses Jarak Jauh" },
    tech: ["Next.js", "Responsive Web", "Role-Based Access"],
    summary: {
      en: "Management and remote stakeholders monitor cross-branch sales, warehouse stock, and ERP reports securely from anywhere via browser.",
      id: "Manajemen dan pemilik bisnis dapat memantau penjualan lintas cabang, stok gudang, dan laporan ERP secara aman dari mana saja lewat browser.",
    },
    decision: {
      en: "Delivers the convenience of a cloud SaaS dashboard while preserving on-premise speed and data ownership.",
      id: "Memberikan kenyamanan dashboard cloud SaaS sambil tetap mempertahankan kecepatan lokal dan kepemilikan penuh atas data.",
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "kota-baru-mandiri",
    title: "Kota Baru Mandiri — POS, ERP & Business Systems",
    subtitle: {
      en: "Multi-Branch & Warehouse Suite Serving 150–200 Users",
      id: "Sistem Bisnis Multi-Cabang & Gudang untuk 150–200 Pengguna",
    },
    location: "Cilegon, Banten",
    category: "Business Systems",
    stack: ["React", "Next.js", "Node.js", "PHP", "PostgreSQL", "Linux Server", "Cloudflare"],
    metrics: {
      en: ["150–200 Active Users", "10,000+ Products", "Multi-Branch & Warehouse"],
      id: ["150–200 Pengguna Aktif", "Puluhan Ribu Produk", "Multi-Cabang & Gudang"],
    },
    screenshots: [
      "/kotabaru/kotabaru-1.webp",
      "/kotabaru/kotabaru-2.webp",
      "/kotabaru/kotabaru-3.webp",
      "/kotabaru/kotabaru-4.webp",
    ],
    summary: {
      en: "Led a small engineering team to build and deploy production POS, ERP, and warehouse systems managing tens of thousands of products across multiple branches for 150–200 active users.",
      id: "Memimpin tim kecil membangun dan mendeploy sistem POS, ERP, dan gudang yang mengelola puluhan ribu produk di beberapa cabang dan gudang untuk 150–200 pengguna aktif.",
    },
    challenge: {
      en: "Managing tens of thousands of SKUs across multiple branches and warehouses required ultra-fast local POS & ERP workflows for 150–200 users while enabling remote management visibility.",
      id: "Mengelola puluhan ribu produk di beberapa cabang dan gudang membutuhkan alur POS & ERP lokal yang sangat cepat bagi 150–200 pengguna, sekaligus tetap dapat dipantau manajemen dari jarak jauh.",
    },
    architecture: {
      en: "Designed a modular full-stack architecture (React, Next.js, Node.js, PHP, PostgreSQL) hosted on an on-premise Linux server for LAN speed, bridged securely to external browsers via Cloudflare.",
      id: "Merancang arsitektur full-stack modular (React, Next.js, Node.js, PHP, PostgreSQL) di server Linux on-premise untuk kecepatan LAN, yang dijembatani secara aman ke luar melalui Cloudflare.",
    },
    impact: {
      en: "Running in daily production across branches and warehouses in Cilegon, handling tens of thousands of SKUs and 150–200 active users.",
      id: "Berjalan aktif dalam operasional harian lintas cabang dan gudang di Cilegon, menangani puluhan ribu produk dan 150–200 pengguna.",
    },
    featured: true,
  },
  {
    id: "simas",
    title: "siMas — Maskumambang Information System",
    subtitle: {
      en: "Integrated Web & Android Ecosystem (1,000–2,000 Users)",
      id: "Ekosistem Digital Web & Android Terpadu (1.000–2.000 Pengguna)",
    },
    category: "EdTech & LMS",
    stack: ["Next.js", "React", "PostgreSQL", "Android App", "LMS", "REST API"],
    metrics: {
      en: ["1,000–2,000 Active Users", "Web + Google Play Store"],
      id: ["1.000–2.000 Pengguna", "Web + Google Play Store"],
    },
    screenshots: [
      "/simas/simas-3.webp",
      "/simas/simas-2.webp",
      "/simas/simas-4.webp",
      "/simas/simas-5.webp",
      "/simas/simas-6.webp",
      "/simas/simas-7.webp",
      "/simas/simas-8.webp",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.maskumambang.simas&hl=id",
    summary: {
      en: "Integrated web and mobile digital ecosystem (published on Google Play Store) serving 1,000–2,000 students, guardians, and educators across LMS, academics, tahfidz, finance, and worship tools.",
      id: "Ekosistem digital web dan mobile (tersedia di Google Play Store) yang melayani 1.000–2.000 santri, wali, dan pengajar mencakup LMS, akademik, tahfidz, keuangan, dan layanan ibadah.",
    },
    challenge: {
      en: "Boarding school operations span formal academics, LMS assignments, Qur'an memorization (tahfidz/tilawah), attendance, tuition transparency, and daily worship—requiring a unified web & mobile experience.",
      id: "Operasional pesantren mencakup akademik formal, LMS, hafalan Al-Qur'an (tahfidz/tilawah), presensi, transparansi pembayaran, dan aktivitas ibadah harian—membutuhkan ekosistem web dan mobile yang terpadu.",
    },
    architecture: {
      en: "Built a unified digital ecosystem connecting web portals and the siMas Android app (com.maskumambang.simas) with centralized academic, LMS, student monitoring, and payment APIs.",
      id: "Membangun ekosistem digital terpadu yang menghubungkan platform web dan aplikasi Android siMas (com.maskumambang.simas) melalui API akademik, LMS, monitoring santri, dan pembayaran.",
    },
    impact: {
      en: "Adopted by ~1,000–2,000 active users across students, parents, and staff, with a live Android app on Google Play Store.",
      id: "Digunakan oleh sekitar 1.000–2.000 pengguna aktif (santri, wali santri, dan staf) serta tersedia resmi di Google Play Store.",
    },
    featured: true,
  },
  {
    id: "maskumambang-fest",
    title: "Maskumambang Fest — Competition & Live Scoreboard",
    subtitle: {
      en: "Event Registration & Real-Time Competition Suite",
      id: "Sistem Registrasi Event & Papan Skor Kompetisi Real-Time",
    },
    category: "Event & Real-Time",
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    summary: {
      en: "Suite of competition applications: event registration portal, Grasshopper (timer, scoring, checkpoints, rankings), and Soccer (match operations and live scoreboard).",
      id: "Rangkaian aplikasi pendukung kompetisi: sistem registrasi event, Grasshopper (timer, skor, checkpoint, peringkat), dan Soccer (operasional pertandingan dan papan skor).",
    },
    challenge: {
      en: "Multi-branch competitions require accurate timing, checkpoint validation, live rankings, and spectator-friendly scoreboards without manual spreadsheet delays.",
      id: "Kompetisi multi-cabang membutuhkan pencatatan waktu akurat, validasi checkpoint, peringkat langsung, dan papan skor yang mudah dipantau tanpa keterlambatan input manual.",
    },
    architecture: {
      en: "Split into focused, modular repositories: maskumambang-fest for event/registration, grasshopper for timed checkpoint scoring, and soccer for match-day scoreboard operations.",
      id: "Dipisah menjadi repositori modular yang fokus: maskumambang-fest untuk registrasi, grasshopper untuk skor berbasis timer/checkpoint, dan soccer untuk operasional papan skor pertandingan.",
    },
    impact: {
      en: "Open-sourced on GitHub and deployed to power live event registration, match operations, and real-time competition standings.",
      id: "Dipublikasikan di GitHub dan digunakan untuk mendukung registrasi peserta, operasional pertandingan, dan pemeringkatan kompetisi secara langsung.",
    },
    repos: [
      { label: "maskumambang-fest", url: "https://github.com/aminrois/maskumambang-fest" },
      { label: "grasshopper", url: "https://github.com/aminrois/grasshopper" },
      { label: "soccer", url: "https://github.com/aminrois/soccer" },
    ],
    featured: true,
  },
  {
    id: "sianta-corporate",
    title: "siAnta & Corporate Web Platforms",
    subtitle: {
      en: "High-Performance Company Profiles & SEO Architecture",
      id: "Website Company Profile & Arsitektur SEO Performa Tinggi",
    },
    category: "Web & SEO",
    stack: ["WordPress", "Next.js", "Tailwind CSS", "Technical SEO"],
    summary: {
      en: "Engineered responsive company profile websites (including tech brand siAnta) covering information architecture, CMS integration, performance optimization, and technical SEO.",
      id: "Merancang dan mengembangkan website company profile responsif (termasuk identitas usaha teknologi siAnta) meliputi struktur informasi, integrasi CMS, optimasi performa, dan SEO teknis.",
    },
    challenge: {
      en: "Many corporate websites suffer from bloated templates, unclear messaging hierarchy, and poor search engine visibility.",
      id: "Banyak website perusahaan terhambat template yang berat, struktur informasi yang membingungkan, dan visibilitas mesin pencari yang rendah.",
    },
    architecture: {
      en: "Combined clean information architecture, custom CMS workflows, mobile-first responsiveness, and technical SEO best practices.",
      id: "Menggabungkan arsitektur informasi yang terstruktur, pengelolaan CMS yang mudah, tampilan responsif, dan standar teknis SEO.",
    },
    impact: {
      en: "Delivered fast-loading, search-ready corporate web presences built for credibility and organic lead generation.",
      id: "Menghasilkan website perusahaan yang cepat, ramah mesin pencari, dan siap mendukung kredibilitas serta akuisisi organik.",
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: {
      en: "Independent Full-Stack Developer & Technical Lead",
      id: "Independent Full-Stack Developer & Technical Lead",
    },
    company: "Freelance (Clients across Indonesia)",
    period: "2023 – Present",
    bullets: {
      en: [
        "Lead a small engineering team to architect and deliver custom web applications, POS, ERP, CRM, and business management systems.",
        "Conduct client discovery, map business processes, design relational database schemas, and oversee end-to-end frontend, backend, and API integration.",
        "Provisioned Linux-based local servers for reliable LAN operations paired with Cloudflare secure remote access in a hybrid architecture (Kota Baru Mandiri, Cilegon — 150–200 users, 10,000+ SKUs).",
      ],
      id: [
        "Memimpin tim kecil dalam merancang dan mengembangkan aplikasi web khusus, POS, ERP, CRM, dan sistem manajemen bisnis.",
        "Menggali kebutuhan klien, memetakan proses bisnis, merancang skema basis data, serta mengawal integrasi frontend, backend, dan API.",
        "Menyiapkan server lokal berbasis Linux untuk operasional LAN yang andal dipadukan dengan akses jarak jauh aman melalui Cloudflare (Kota Baru Mandiri, Cilegon — 150–200 user, puluhan ribu produk).",
      ],
    },
  },
  {
    role: {
      en: "Head of Digital Marketing & Growth",
      id: "Head of Digital Marketing & Growth",
    },
    company: "Pondok Pesantren Maskumambang",
    period: "2024 – 2026",
    badge: { en: "Concurrent", id: "Paralel" },
    bullets: {
      en: [
        "Led and coordinated an 8-person digital and media team, aligning technology needs and digital operations across institutional units.",
        "Managed multiple institutional websites and digital platforms while driving internal LMS and siMas information system initiatives (1,000–2,000 users).",
      ],
      id: [
        "Memimpin dan mengoordinasikan tim digital dan media beranggotakan 8 orang, menyelaraskan kebutuhan teknologi antarunit lembaga.",
        "Mengelola berbagai website dan platform digital lembaga serta terlibat langsung dalam inisiatif LMS dan sistem informasi siMas (1.000–2.000 pengguna).",
      ],
    },
  },
  {
    role: {
      en: "Digital Marketing & Google AdSense Specialist",
      id: "Digital Marketing & Google AdSense Specialist",
    },
    company: "Independent",
    period: "2020 – Present",
    badge: { en: "Concurrent", id: "Paralel" },
    bullets: {
      en: [
        "Built, scaled, and monetized content-driven web properties via Google AdSense since 2020.",
        "Planned and optimized Google Ads and Meta Ads acquisition campaigns, managing monthly ad budgets up to ~IDR 150M/month.",
      ],
      id: [
        "Mengelola, mengembangkan, dan memonetisasi website berbasis konten melalui Google AdSense sejak 2020.",
        "Merancang dan mengoptimalkan kampanye Google Ads dan Meta Ads dengan pengalaman mengelola anggaran iklan hingga ~Rp150 juta/bulan.",
      ],
    },
  },
  {
    role: {
      en: "WordPress Developer & SEO Strategist",
      id: "WordPress Developer & SEO Strategist",
    },
    company: "Andaf Corp / Digitalmarketer.co.id",
    period: "Jun 2019 – 2023",
    bullets: {
      en: [
        "Delivered 50+ website and SEO projects for government and private-sector clients, from requirements gathering to production launch.",
        "Collaborated in a 3-person team on custom features, site architecture, performance tuning, and technical SEO, driving 100%–700% organic traffic growth on select client sites.",
      ],
      id: [
        "Menangani lebih dari 50 proyek website dan SEO untuk klien pemerintah maupun swasta dari penggalian kebutuhan hingga implementasi.",
        "Berkolaborasi dalam tim 3 orang mengerjakan kustomisasi fitur, struktur situs, optimasi performa, dan SEO dengan pertumbuhan trafik organik 100–700% pada sejumlah proyek.",
      ],
    },
  },
];

export const EDUCATION_AND_TEACHING = [
  {
    title: {
      en: "Lecturer (Dosen) — ICT in Education & Digital Entrepreneurship",
      id: "Dosen — ICT dalam Pendidikan & Kewirausahaan Digital",
    },
    org: "STIT Maskumambang",
    period: "2025 – 2026",
    detail: {
      en: "Taught ICT in Education/Learning and mentored students in digital entrepreneurship.",
      id: "Mengajar mata kuliah ICT dalam Pendidikan/Pembelajaran serta mendampingi mentoring kewirausahaan digital.",
    },
  },
  {
    title: {
      en: "B.S. in Informatics Engineering (S1 Teknik Informatika)",
      id: "S1 Teknik Informatika",
    },
    org: "UIN Syarif Hidayatullah Jakarta",
    period: "2014 – 2018",
    detail: {
      en: "Recognized as one of the top-performing students in the Informatics Engineering program.",
      id: "Meraih pengakuan sebagai salah satu mahasiswa terbaik di Program Studi Teknik Informatika.",
    },
  },
];

export const TECH_STACK_GROUPS = [
  {
    label: { en: "Frontend", id: "Frontend" },
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    label: { en: "Backend & API", id: "Backend & API" },
    items: ["PHP", "Node.js", "CodeIgniter", "REST API"],
  },
  {
    label: { en: "Database", id: "Basis Data" },
    items: ["PostgreSQL", "MySQL", "Supabase"],
  },
  {
    label: { en: "Infrastructure", id: "Infrastruktur" },
    items: ["Linux Server", "Docker", "Cloudflare", "Local LAN & Hybrid Access"],
  },
  {
    label: { en: "Digital Marketing & Growth", id: "Digital Marketing & Growth" },
    items: [
      "Technical SEO",
      "On-Page & Content SEO",
      "Google Ads",
      "Meta Ads",
      "Google AdSense",
      "Search Console & Analytics",
      "Conversion Optimization",
    ],
  },
  {
    label: { en: "Engineering Tools", id: "Perangkat Engineering" },
    items: ["Git", "GitHub", "WordPress", "AI-Assisted Development"],
  },
];
