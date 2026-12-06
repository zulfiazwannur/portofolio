/**
 * Semua konten situs ada di file ini. Ubah teks di sini, komponen tidak perlu disentuh.
 * Sumber: CV Ahmad Zulfi’Azwan Nur (2026) dan profil Google Scholar / jurnal.
 *
 * Aturan placeholder:
 * - Teks yang masih mengandung "[ISI" dianggap belum diisi.
 * - Tautan yang masih placeholder tidak dirender sebagai link (tidak ada tombol mati).
 * - Gambar yang belum ada di /public menampilkan keterangan path yang harus disiapkan.
 * - Kosongkan sebuah array untuk menyembunyikan bagian itu beserta menunya.
 */

export type Logo = { name: string; src: string; width: number; height: number };

export type ProfileLink = { label: string; url: string };

export type Education = { school: string; program: string; place: string; period: string; score: string };

export type Experience = {
  role: string;
  organization: string;
  place: string;
  period: string;
  description: string;
  logo?: Logo;
};

export type Achievement = {
  year: string;
  title: string;
  event: string;
  organizer: string;
  level?: string;
  /** sorotan tampil besar di atas, sisanya dalam daftar ringkas */
  featured?: boolean;
  /** scan sertifikat di /public/certificates */
  certificate: string;
};

export type Project = {
  year: string;
  title: string;
  summary: string;
  role: string;
  detail?: string;
  collaborators: Logo[];
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  index?: string;
  year: string;
  /** status selain "terbit", misal "Diterima, menunggu terbit" */
  status?: string;
  journalLogo?: Logo;
  /** halaman pertama artikel di /public/publications */
  image: string;
  /** tautan DOI atau halaman artikel */
  url: string;
};

export type IntellectualProperty = {
  kind: string;
  title: string;
  year: string;
  issuer: string;
  number: string;
  /** gambar sertifikat HKI di /public/hki (opsional) */
  image?: string;
};

export type Recognition = {
  year: string;
  title: string;
  detail: string;
  /** sertifikat/dokumentasi di /public/recognitions */
  image: string;
  /** logo pemberi sertifikat */
  issuerLogo: Logo;
};

export type Skill = { name: string; /** logo resmi di /public/skills (opsional) */ logo?: string };

export type SkillGroup = {
  group: string;
  /** arah gerak baris: "left" = dari kanan ke kiri, "right" = dari kiri ke kanan */
  direction: "left" | "right";
  items: Skill[];
};

export type GalleryItem = { image: string; caption: string; year: string };

const UB_LOGO: Logo = { name: "Universitas Brawijaya", src: "/logos/ub.png", width: 160, height: 160 };

export const site = {
  name: "Ahmad Zulfi’Azwan Nur",
  shortName: "Zulfi",
  /** baris kecil di atas nama pada hero */
  eyebrow: "Mari berkenalan dengan",
  role: "Mahasiswa Fakultas Ilmu Komputer, Universitas Brawijaya",
  city: "Malang, Jawa Timur",
  description:
    "Portofolio Ahmad Zulfi’Azwan Nur, mahasiswa Fakultas Ilmu Komputer, Universitas Brawijaya: riset, publikasi, prestasi, dan HKI.",
  heroImage: {
    src: "/images/profile.png",
    alt: "Ahmad Zulfi’Azwan Nur mengenakan jas almamater Universitas Brawijaya",
    width: 981,
    height: 1306,
  },
};

/** Tombol profil akademik. URL placeholder tidak akan ditampilkan. */
export const profileLinks: ProfileLink[] = [
  { label: "ORCID", url: "https://orcid.org/0009-0003-2569-2699" },
  { label: "Google Scholar", url: "https://scholar.google.com/citations?user=GWMn7FkAAAAJ" },
  { label: "ResearchGate", url: "https://www.researchgate.net/profile/Ahmad-Nur-5" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/zulfiahmad" },
];

export const about =
  "Saya merupakan mahasiswa semester tiga di Fakultas Ilmu Komputer, Universitas Brawijaya yang tertarik pada riset teknologi, menulis artikel ilmiah, menyusun proposal, mengikuti kompetisi dari tingkat kota sampai nasional, dan kolaborasi nasional maupun internasional.";

export const education: Education[] = [
  {
    school: "Universitas Brawijaya",
    program: "S1 Pendidikan Teknologi Informasi, Fakultas Ilmu Komputer",
    place: "Malang, Jawa Timur",
    period: "2025 – Sekarang",
    score: "IPK 3,95 / 4,00",
  },
  {
    school: "MA Matholi’ul Anwar",
    program: "IPA dan Teknologi Informasi (Program Double Track Dinas Pendidikan Jawa Timur dan ITS)",
    place: "Lamongan, Jawa Timur",
    period: "2022 – 2025",
    score: "Nilai akhir 90,91 / 100",
  },
];

export const experiences: Experience[] = [
  {
    role: "Vice President Product & Innovation",
    organization: "PKM Center Universitas Brawijaya",
    place: "Malang",
    period: "November 2026 – Sekarang",
    description:
        "Mengimplementasikan Technology sebagai inovasi untuk automasi dan standarisasi kualitas serta efisiensi proses pada project-project PKM Center Universitas Brawijaya",
    logo: { name: "PKM Center UB", src: "/logos/pkm-center-ub.png", width: 160, height: 160 },
  },
  {
    role: "Research Assistant",
    organization: "UB Learning Technology Laboratory",
    place: "Malang",
    period: "Agu 2026 – Sekarang",
    description:
      "Meneliti teknologi dan Teknologi Pembelajaran. Saat ini terlibat dalam 5 penelitian yang sedang berjalan dengan target publikasi Scopus (Q1 sampai Q4).",
    logo: { name: "UB Learning Technology Laboratory", src: "/logos/ub-ltl.png", width: 160, height: 160 },
  },
  {
    role: "Module & Product Specialist",
    organization: "PKM Center Universitas Brawijaya",
    place: "Malang",
    period: "Agu 2026 – Sekarang",
    description: "Merancang modul dasar riset agar mahasiswa mampu menghasilkan ide yang inovatif.",
    logo: { name: "PKM Center UB", src: "/logos/pkm-center-ub.png", width: 160, height: 160 },
  },
  {
    role: "Vice Project Leader",
    organization: "PKM UB x Lokakarya PKM Maba FK UB",
    place: "Malang",
    period: "Agu 2026 – Sep 2026",
    description: "Meninjau outline proposal mahasiswa baru dan menjadi pembicara lokakarya.",
    logo: { name: "PKM Center UB", src: "/logos/pkm-center-ub.png", width: 160, height: 160 },
  },
  {
    role: "Coding Extracurricular Mentor",
    organization: "SD Islam Surya Buana",
    place: "Malang",
    period: "Jul 2026 – Sekarang",
    description: "Mengajarkan dasar coding kepada siswa SD, mulai dari logika dasar melalui Scratch.",
    logo: { name: "SD Islam Surya Buana", src: "/logos/sd-surya-buana.png", width: 160, height: 160 },
  },
  {
    role: "Staff Muda Riset",
    organization: "Karya Ilmiah Mahasiswa Universitas Brawijaya",
    place: "Malang",
    period: "Mar 2026 – Sekarang",
    description: "Mengasah soft skill mahasiswa, khususnya di bidang riset.",
    logo: { name: "Karya Ilmiah Mahasiswa UB", src: "/logos/kim-ub.png", width: 160, height: 160 },
  },
  {
    role: "Anggota",
    organization: "Google Developer Groups on Campus Brawijaya University",
    place: "Malang",
    period: "Nov 2025 – Sekarang",
    description: "Mengembangkan kemampuan di bidang teknologi bersama komunitas developer kampus.",
    logo: { name: "GDG on Campus Brawijaya University", src: "/logos/gdg-ub.png", width: 160, height: 160 },
  },
  {
    role: "Anggota Divisi IPTEK",
    organization: "OSIS MA Matholi’ul Anwar",
    place: "Lamongan",
    period: "Sep 2022 – Sep 2023",
    description:
      "Menjalankan program olimpiade antar siswa untuk menemukan bibit unggul di bidang ilmu pengetahuan dan teknologi.",
    logo: { name: "OSIS MA Matholi’ul Anwar", src: "/logos/osis-mma.png", width: 160, height: 160 },
  },
];

export const achievements: Achievement[] = [
  {
    year: "2026",
    title: "Juara 1 Lomba Digital Media Learning",
    event: "ITFEST",
    organizer: "Universitas Brawijaya",
    level: "Nasional",
    featured: true,
    certificate: "/certificates/itfest-2026.png",
  },
  {
    year: "2026",
    title: "Juara 1 PKM Champion Cup, Bidang Pengabdian Masyarakat (PM) 2",
    event: "PKM Champion Cup 2026",
    organizer: "Universitas Brawijaya",
    level: "Universitas",
    featured: true,
    certificate: "/certificates/pkm-champion-cup-2026.png",
  },
  {
    year: "2026",
    title: "Juara 2 Web Development",
    event: "GTNIC Garda Tech",
    organizer: "Garda Tech",
    level: "Nasional",
    featured: true,
    certificate: "/certificates/gtnic-2026.png",
  },
  {
    year: "2026",
    title: "Juara Inspiratif Business Plan Competition",
    event: "Entrepreneur Festival",
    organizer: "Politeknik Negeri Malang",
    level: "Nasional",
    certificate: "/certificates/entrepreneur-festival-2026.png",
  },
  {
    year: "2026",
    title: "Mahasiswa Bertalenta, Bidang Pengabdian Masyarakat (PM)",
    event: "PKM Champion Cup 2026",
    organizer: "Universitas Brawijaya",
    level: "Universitas",
    certificate: "/certificates/mahasiswa-bertalenta-2026.png",
  },
  {
    year: "2025",
    title: "Gold Medal Lomba Essay",
    event: "Lomba Essay Nasional",
    organizer: "Universitas Dhyana Pura, Bali",
    level: "Nasional",
    certificate: "/certificates/essay-gold-undhira-2025.png",
  },
  {
    year: "2025",
    title: "Juara Harapan 1 Essay",
    event: "Lomba Essay Nasional",
    organizer: "Universitas Dhyana Pura, Bali",
    level: "Nasional",
    certificate: "/certificates/essay-harapan-undhira-2025.png",
  },
  {
    year: "2025",
    title: "Silver Medal Lomba Essay",
    event: "Lomba Essay Nasional",
    organizer: "FMIPA Universitas Negeri Yogyakarta",
    level: "Nasional",
    certificate: "/certificates/essay-silver-uny-2025.png",
  },
  {
    year: "2025",
    title: "Juara Harapan 2 Lomba Inovasi Teknologi (INOTEK), Kategori Umum",
    event: "INOTEK Kota Malang",
    organizer: "BAPPEDA Kota Malang",
    level: "Kota",
    certificate: "/certificates/inotek-2025.png",
  },
  {
    year: "2024",
    title: "Bronze Medal Olimpiade Matematika",
    event: "Olimpiade Sains",
    organizer: "Pusat Olimpiade Sains Indonesia (POSI)",
    certificate: "/certificates/posi-2024.png",
  },
];

export const projects: Project[] = [
  {
    year: "2026",
    title: "Riset Kolaborasi UB, UiTM, dan UMPSA",
    summary:
      "Penelitian kolaborasi dosen dan mahasiswa antara Universitas Brawijaya, Universiti Teknologi MARA, dan Universiti Malaysia Pahang Al-Sultan Abdullah.",
    role: "Manage data entry, cleaning, and\n" +
        "preprocessing. Monitor response rates and follow up participants. Organize datasets for analysis (coding, labeling variables). Support documentation and data archiving",
    detail: "Pendanaan RM20.000 (setara sekitar Rp87.000.000)",
    collaborators: [
      UB_LOGO,
      { name: "Universiti Teknologi MARA", src: "/logos/uitm.png", width: 160, height: 160 },
      { name: "Universiti Malaysia Pahang Al-Sultan Abdullah", src: "/logos/umpsa.png", width: 160, height: 160 },
    ],
  },
  {
    year: "2026",
    title: "Riset Kolaborasi Skema Jatim Melaju",
    summary:
      "Penelitian kolaborasi dosen dan mahasiswa dari 5 PTNBH serta 9 PTN dan PTKIN di Jawa Timur.",
    role: "qualitative data analyst",
    detail: "Pendanaan Rp50.000.000",
    collaborators: [UB_LOGO,
      { name: "Universitas Negeri Malang", src: "/logos/um.png", width: 187, height: 187 },
      { name: "Universitas Islam Negeri Maulana Malik Ibrahim", src: "/logos/uin.png", width: 160, height: 160 },],
  },
];

export const publications: Publication[] = [
  {
    title:
      "Development of the “Pulih” User Interface: A Smartwatch-Integrated Digital Counseling Application for Survivors of Post-Traumatic Stress Disorder due to Violence and Sexual Abuse",
    authors: "A. Z. Nur, P. Purnama, A. I. Widjanarko, F. A. Iskandar, O. Purnawirawan",
    venue: "Journal of Information Technology and Computer Science (JITeCS) 11(2), 185–199",
    index: "SINTA 2",
    year: "2026",
    journalLogo: { name: "JITeCS", src: "/logos/jitecs.png", width: 200, height: 80 },
    image: "/publications/pulih.png",
    url: "https://doi.org/10.25126/jitecs.2026112899",
  },
  {
    title:
      "Applying a Constructivist Learning Approach in Designing Educational Games to Enhance Conceptual Understanding of Geometric Shapes",
    authors: "M. R. Arzi, P. A. Andini, M. A. Fadzillah, A. A. Prasetyo, A. Z. Nur, O. Purnawirawan",
    venue: "Journal of Information Technology and Computer Science (JITeCS) 11(1)",
    index: "SINTA 2",
    year: "2026",
    journalLogo: { name: "JITeCS", src: "/logos/jitecs.png", width: 200, height: 80 },
    image: "/publications/constructivist-geometry.png",
    url: "https://doi.org/10.25126/jitecs.111901",
  },
  {
    title: "RAG-Enhanced Socratic Adaptive Chatbot for Historical Inquiry Learning within Learning Management System",
    authors: "A. I. Widjanarko, M. R. Arzi, Y. R. Pratama, A. Z. Nur, O. Purnawirawan",
    venue: "Jurnal Ilmiah Penelitian dan Pembelajaran Informatika (JIPI) 11(2), 1514–1521",
    index: "SINTA 3",
    year: "2026",
    journalLogo: { name: "JIPI", src: "/logos/jipi.png", width: 200, height: 80 },
    image: "/publications/rag-socratic.png",
    url: "https://jurnal.stkippgritulungagung.ac.id/index.php/jipi/article/view/10314",
  },
];

const KEMENKUM = "Kementerian Hukum dan HAM RI";

export const intellectualProperty: IntellectualProperty[] = [
  { kind: "Laporan Penelitian", title: "Rancang Bangun UI/UX Aplikasi Game Edukasi WAVE", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/wave-laporan.png" },
  { kind: "Laporan Penelitian", title: "Rancang Bangun UI/UX Aplikasi Manajemen Pengolahan Limbah Popok (PUPOP APP)", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/pupop-laporan.png" },
  { kind: "Poster", title: "Poster 1 PUPOP APP", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/pupop-poster.png" },
  { kind: "Poster", title: "Poster 2 Game WAVE", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/wave-poster.png" },
  { kind: "Poster Infografis", title: "Pemanfaatan AI Chatbot untuk Mahasiswa sebagai Khalifah Fil Ardh", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/infografis-1.png" },
  { kind: "Poster Infografis", title: "Implementasi Konsep Khalifah Fil Ardh dalam Pengolahan Limbah Tulang", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/infografis-2.png" },
  { kind: "Poster Infografis", title: "Optimalisasi Peran Khalifah Fil Ardh dan Pengolahan Limbah Popok", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/infografis-3.png" },
  { kind: "Poster Infografis", title: "Kendaraan Listrik Melaju Emisi Memburu (Satria Data 2026)", year: "2026", issuer: KEMENKUM, number: "[ISI nomor pencatatan]", image: "/hki/infografis-4.png" },
];

export const recognitions: Recognition[] = [
  {
    year: "2026",
    title: "Presenter, Seminar Nasional Teknologi dan Rekayasa Informasi (SENTRIN)",
    detail: "Fakultas Ilmu Komputer Universitas Brawijaya",
    image: "/recognitions/sentrin-2026.png",
    issuerLogo: { name: "FILKOM UB", src: "/logos/filkom-ub.png", width: 160, height: 160 },
  },
  {
    year: "2026",
    title: "Pemateri, Lokakarya PKM Maba",
    detail: "Rangkaian PKKMB Fakultas Kedokteran Universitas Brawijaya",
    image: "/recognitions/lokakarya-pkm-maba-2026.png",
    issuerLogo: { name: "PKM Center UB", src: "/logos/pkm-center-ub.png", width: 160, height: 160 },
  },
  {
    year: "2025",
    title: "Certificate of Competence in Generative Artificial Intelligence",
    detail: "Institute for Data Innovation and Artificial Intelligence (IDEA-AI), Australia",
    image: "/recognitions/idea-ai-genai-2025.png",
    issuerLogo: { name: "IDEA-AI", src: "/logos/idea-ai.png", width: 160, height: 160 },
  },
  {
    year: "2025",
    title: "Skills Training Double Track, predikat tertinggi (satisfactory)",
    detail: "Dinas Pendidikan Provinsi Jawa Timur dan Institut Teknologi Sepuluh Nopember",
    image: "/recognitions/double-track-its-2025.png",
    issuerLogo: { name: "Institut Teknologi Sepuluh Nopember", src: "/logos/its.png", width: 160, height: 160 },
  },
];

export const skills: SkillGroup[] = [
  {
    group: "Riset & penulisan",
    direction: "left",
    items: [
      { name: "Penulisan karya ilmiah" },
      { name: "Penyusunan proposal" },
      { name: "Mendeley", logo: "/skills/mendeley.svg" },
      { name: "Microsoft Word", logo: "/skills/word.svg" },
      { name: "Microsoft Excel", logo: "/skills/excel.svg" },
      { name: "Microsoft PowerPoint", logo: "/skills/powerpoint.svg" },
    ],
  },
  {
    group: "Desain & pengembangan",
    direction: "right",
    items: [
      { name: "Figma", logo: "/skills/figma.svg" },
      { name: "HTML", logo: "/skills/html.svg" },
      { name: "CSS", logo: "/skills/css.svg" },
      { name: "JavaScript", logo: "/skills/javascript.svg" },
      { name: "PHP", logo: "/skills/php.svg" },
      { name: "Java", logo: "/skills/java.svg" },
      { name: "MySQL", logo: "/skills/mysql.svg" },
      { name: "Laravel", logo: "/skills/laravel.svg" },
      { name: "React", logo: "/skills/react.svg" },
      { name: "Desain grafis pemula" },
    ],
  },
  {
    group: "Soft skill",
    direction: "left",
    items: [{ name: "Berpikir kritis dan analitis" }, { name: "Public speaking" }, { name: "Manajemen waktu" }],
  },
];

/** Dokumentasi kegiatan. Ganti foto dan keterangannya. */
export const gallery: GalleryItem[] = [
  { image: "/gallery/kegiatan-1.png", caption: "Presenter Seminar Nasional (SENTRIN)", year: "2026" },
  { image: "/gallery/kegiatan-2.png", caption: "Pemateri Lokakarya PKKMB Fakultas Kedokteran Universitas Brawijaya", year: "2026" },
  { image: "/gallery/kegiatan-3.png", caption: "Pengumpulan Data Penelitian ke Lapangan", year: "2026" },
  { image: "/gallery/kegiatan-4.png", caption: "Awarding PKM Champion Cup Universitas Brawijaya", year: "2026" },
  { image: "/gallery/kegiatan-6.png", caption: "Kontingen PIMNAS Universitas Brawijaya di Muladi Dome Universitas Diponegoro", year: "2026" },
];

export const contact = {
  closing: "Ingin berkolaborasi denganku?",
  /** kalimat pendek di bawah judul penutup */
  invite: "Untuk riset bersama, proyek teknologi, atau tim kompetisi, kirim email! ^ ^",
  email: "zulfiazwannur@student.ub.ac.id",
  linkedin: "https://www.linkedin.com/in/zulfiahmad",
  github: "https://github.com/",
};
