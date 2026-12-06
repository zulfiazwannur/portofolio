# Portofolio pribadi

Next.js (App Router) + TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis.
Semua konten ada di `content/data.ts`. Komponen tidak perlu disentuh untuk mengganti isi.

## Struktur folder

```
app/
  layout.tsx            font (next/font), metadata SEO, skip link, Lenis
  page.tsx              urutan bagian + navigasi (bagian kosong otomatis disembunyikan)
  globals.css           token warna/tipografi, motif fade-to-ink, transisi modal
  opengraph-image.tsx   gambar Open Graph 1200x630, dibuat saat build dari data.ts
  icon.tsx              favicon dari inisial nama
components/
  Nav.tsx               navigasi atas: transparan, blur setelah scroll, sembunyi/muncul
  Hero.tsx              dua kolom: nama di kiri, foto di kanan (di HP: nama di atas, foto di bawah)
  DotField.tsx          latar titik interaktif (kursor, klik, garis berjalan) untuk bagian gelap
  Archive.tsx           folder sertifikat bergaya macOS + jendela Finder (ikon/daftar, cari, Quick Look)
  About.tsx             paragraf besar, kata menyala mengikuti scroll
  Experience.tsx        timeline pengalaman & organisasi dengan logo
  Achievements.tsx      busur setengah lingkaran sertifikat prestasi
  CardDeck.tsx          tumpukan kartu 3D (HKI)
  Gallery.tsx           ponsel tegak -> landscape -> memenuhi layar -> foto berganti saat digulir
  Glow.tsx              cahaya biru di bagian gelap
  IntellectualProperty.tsx  HKI dalam tumpukan kartu 3D
  Recognitions.tsx      pengakuan & sertifikasi
  Panel.tsx             panel terang yang zoom-in saat digulir
  ImageDialog.tsx       popup gambar bersama (artikel, sertifikat, HKI), tombol X
  Projects.tsx          riset: tumpukan kartu sticky
  LogoRow.tsx           baris logo kolaborator, grayscale ke warna saat hover
  Publications.tsx      kartu dengan tilt 3D, modal pratinjau (<dialog>)
  Skills.tsx            daftar keahlian berkelompok
  Contact.tsx           penutup, email, LinkedIn, GitHub, tombol salin email
  Footer.tsx
  Section.tsx           pembungkus bagian + heading besar
  SplitText.tsx         pemecah teks per huruf/kata, aman untuk pembaca layar
  SafeImage.tsx         next/image dengan keterangan jika file belum ada
  SmoothScroll.tsx      Lenis + sinkronisasi GSAP ticker, scroll halus untuk link #
lib/
  gsap.ts               registrasi ScrollTrigger, easing, media query bersama
  animations.ts         3 helper: reveal, scaleOnScroll, splitReveal
  useGsap.ts            gsap.context + matchMedia, otomatis revert saat unmount
  content.ts            deteksi placeholder [ISI], validasi URL/email
content/data.ts         SEMUA KONTEN
public/                 aset (lihat daftar di bawah)
```

## Mengisi konten

Buka `content/data.ts` dan ganti setiap teks `[ISI ...]`, `[NAMA LENGKAP]`, `[JURUSAN]`.

- Email, LinkedIn, GitHub, dan tautan DOI yang masih placeholder **tidak** dirender sebagai link.
  Halaman menampilkan "(belum diisi)" sampai Anda mengisinya. Tombol "Kirim email" dan
  "Salin email" muncul otomatis setelah email valid diisi.
- Kosongkan array (misal `publications: []`) untuk menyembunyikan satu bagian beserta menunya.
- Isi `NEXT_PUBLIC_SITE_URL` (lihat bagian deploy) agar link Open Graph benar.

## Aset yang perlu disiapkan

Semua file di bawah sudah ada sebagai **placeholder berlabel**. Ganti dengan file asli bernama sama
(atau ubah path-nya di `content/data.ts`). Tips: setiap kali mengganti gambar, pakai nama file baru
agar cache gambar tidak menampilkan versi lama.

| Folder | Isi | Ukuran disarankan |
|---|---|---|
| `public/images/profile.png` | Foto hero, PNG **transparan**, setengah badan | 1200 x 1500 px (4:5) |
| `public/logos/` | Logo organisasi (`ub-ltl`, `pkm-center-ub`, `kim-ub`, `gdg-ub`, `sd-surya-buana`, `osis-mma`), kampus mitra (`ub`, `uitm`, `umpsa`, `jatim-melaju`) | PNG transparan atau SVG, persegi 320 x 320 px |
| `public/logos/` | Logo jurnal (`jitecs`, `jipi`, `jtiik`) | 400 x 160 px (2.5:1) |
| `public/certificates/` | Scan sertifikat prestasi (10 file, nama sesuai data.ts) | 1754 x 1240 px (A4 mendatar), < 500 KB |
| `public/publications/` | Halaman pertama artikel (5 file) | 1240 x 1754 px (A4 tegak), < 600 KB |
| `public/hki/` | Sertifikat HKI (8 file), tampil langsung di tumpukan kartu | 1240 x 1754 px (A4 tegak), < 600 KB |
| `public/recognitions/` | Sertifikat pengakuan & sertifikasi (4 file) | 1754 x 1240 px (A4 mendatar) |
| `public/logos/` | Logo pemberi sertifikat (`filkom-ub`, `idea-ai`, `its`) | persegi 320 x 320 px |
| `public/skills/` | Logo keahlian (Mendeley, Word, Excel, PowerPoint, Figma, HTML, CSS, JavaScript, PHP, Java, MySQL). Ambil versi resmi, misal dari devicon.dev atau situs brand masing-masing | SVG |
| `public/gallery/` | Foto kegiatan (6 file, bisa ditambah di data.ts) | 1200 x 1500 px (4:5) |

Jika rasio gambar asli berbeda, ubah `width`/`height` di data.ts agar tidak gepeng.

## Data yang masih [ISI]

- URL ResearchGate dan GitHub (tombolnya otomatis muncul setelah diisi)
- Topik dan peran Anda di dua riset berpendanaan
- Keterangan 6 foto galeri
- Daftar penulis untuk 2 artikel, judul abstrak Halal Metric 2026, tautan artikel JTIIK setelah terbit
- Nomor pencatatan 8 HKI

Nomor telepon dan alamat rumah dari CV **sengaja tidak dipasang** di situs publik; hanya email dan kota.

## Menjalankan lokal

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # cek build produksi
npm run start      # menjalankan hasil build
```

## Menjalankan lewat MAMP (Apache)

Apache tidak bisa menjalankan Next.js, jadi situs dibangun menjadi HTML statis dulu.

1. Simpan folder proyek **di luar** htdocs (misal `Documents/Projects/portfolio`).
2. `npm install` lalu `npm run build:mamp`. Hasilnya ada di folder `out/`.
3. Salin **isi** folder `out/` ke `htdocs/portfolio/`.
4. Nyalakan MAMP, buka `http://localhost:8888/portfolio/` (macOS) atau `http://localhost/portfolio/` (Windows).

Jika nama subfolder di htdocs bukan `portfolio`, ubah `/portfolio` di script `build:mamp` di package.json.
Di mode ini gambar tidak dikonversi ke WebP/AVIF; untuk situs publik tetap pakai Vercel.

## Deploy ke Vercel

1. Push folder ini ke repo GitHub.
2. Di vercel.com: **Add New > Project**, pilih repo. Framework terdeteksi otomatis (Next.js), tidak perlu pengaturan build.
3. Di **Settings > Environment Variables**, tambahkan `NEXT_PUBLIC_SITE_URL` = URL final (misal `https://namaanda.vercel.app`).
4. Deploy. Setiap push ke branch utama akan deploy ulang otomatis.

Alternatif lewat CLI: `npx vercel` lalu `npx vercel --prod`.

## Catatan teknis

- **Reduced motion**: jika sistem meminta `prefers-reduced-motion: reduce`, Lenis, pin, scrub, parallax,
  dan semua tween tidak dijalankan. Konten tampil statis dan lengkap.
- **Mobile (< 768px)**: parallax hero dikurangi, bagian project menjadi daftar vertikal biasa.
- **Pin project** juga otomatis dimatikan jika kartu lebih tinggi dari layar (misal laptop pendek), supaya tidak terpotong.
- Animasi hanya memakai `transform` dan `opacity`. Semua ScrollTrigger dibersihkan lewat `gsap.context().revert()`.
