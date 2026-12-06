# antislop: Design Read dan Delivery Gate (versi 3)

**Design Read:** personal portfolio akademik untuk perekrut, panitia beasiswa, dan kolaborator riset, dalam bahasa visual minimalis bergaya halaman produk Apple (diminta eksplisit), dengan panel terang dan bagian gelap yang bergantian; dial **ENERGY 2 / RHYTHM 3 / MOTION 3**.

RHYTHM naik dari 2 ke 3. Sebabnya, permintaan pemilik membuat komposisi sekarang berganti tegas antar bagian: hero gelap, panel terang, timeline gelap, panel terang dengan kartu sorotan dan daftar, panggung pin, panel terang berisi grid, lalu galeri horizontal.

## Keputusan pemilik atas pola yang diatur antislop (R-37)

| Permintaan | Aturan | Keputusan pemilik | Penerapan |
|---|---|---|---|
| Teks nama bergradient | R-01 | **Dibatalkan**: tetap putih polos | Tidak ada gradient warna di halaman |
| Efek latar | R-01, R-07 | **Dipertahankan**: cahaya biru halus | Cahaya radial biru almamater di belakang hero dan kontak. Bergerak hanya mengikuti scroll (tidak berulang sendiri) |
| Glassmorphism | R-10 | **Dipertahankan, dibatasi** | Tepat 2 elemen: navbar dan panel popup |
| Cahaya biru di lebih banyak bagian gelap (v3) | R-01, R-07 | **Diminta pemilik** | Pengalaman, Riset, HKI, Galeri, Kontak, Hero. Pusat cahaya 35% opak agar teks sekunder tetap 4.8:1; hero 55% karena hanya berisi teks putih |
| Logo keahlian berjalan (v3) | R-39 (gerak > 5 detik) | **Diminta pemilik** | Ada tombol "Jeda animasi"; berhenti saat disorot/difokus; statis untuk reduced motion |
| Latar tidak hanya hitam | R-21 | **Selang-seling dengan transisi** | Panel terang yang zoom-in (skala 0.9 ke 1) saat digulir |

## Cara verifikasi

Sama seperti versi 1. `npm install` diblokir di lingkungan pembuatan, jadi `next build`, GSAP, dan Lenis asli tidak dijalankan. Komponen dibundel dengan React 19 + Tailwind v4 + esbuild, dengan stub untuk `next/*`, GSAP, dan Lenis, lalu diuji di Chromium. Hasil: **107 cek otomatis, 0 FAIL**. Cakupannya:
- viewport 360, 390, 768, 1024, dan 1440 px;
- data placeholder dan data terisi;
- reduced motion.

Gerak GSAP (zoom panel, pin, scrub, parallax, tilt) **hanya diperiksa lewat inspeksi kode**.

## Block 1: Hard Gate

- **R-02** PASS: 0 em dash di source.
- **R-03** PASS:
  - Overflow halaman 0 px di 360, 390, 768, 1024, dan 1440. Galeri HKI menggulir di dalam wadahnya sendiri.
  - Semua kontrol minimal 44 px.
  - Hamburger tampil di bawah 1280 px.
- **R-17** PASS: semua angka berasal dari CV pemilik: IPK 3,95, nilai 90,91, pendanaan Rp50.000.000 dan RM20.000, 5 penelitian berjalan, 8 HKI. Tidak ada angka karangan.
- **R-18** PASS: tanpa testimoni.
- **R-23** PASS:
  - Logo organisasi, logo jurnal, sertifikat, halaman artikel, dan HKI adalah placeholder berlabel ("[LOGO]", "[SERTIFIKAT] ganti file ini: ...").
  - Tidak ada logo yang dibuat atau diunduh.
- **R-24** PASS: 9 item navigasi, semuanya menuju id yang ada.
- **R-25** PASS: pemindaian kontras setiap node teks, di bagian gelap maupun terang, menemukan 0 pelanggaran AA.
  - Terang: teks 15.5:1, sekunder 4.7:1, aksen 7.9:1.
  - Gelap: teks 19.3:1, sekunder 6.0:1, aksen 9.5:1.
- **R-26** PASS:
  - Link yang masih placeholder tidak dirender. Tes memastikan tidak ada `href` berisi "[".
  - Tombol ResearchGate dan GitHub baru muncul setelah URL diisi; diuji di varian data terisi.
- **R-27** PASS: bagian dengan data kosong disembunyikan; `SafeImage` menangani gambar yang hilang; salin email punya status sukses dan gagal.
- **R-28** PASS: tanpa FAQ.
- **R-32** PASS:
  - Tab menjangkau semua kontrol dengan outline terlihat.
  - Escape menutup ketiga jenis popup dan menu mobile.
  - Galeri HKI bisa difokus dan digeser dengan tombol panah.
- **R-33** PASS: tidak ada patch lewat script.
- **R-34** PASS: dua tema dipakai per bagian (bukan toggle) dan keduanya lolos uji kontras. Navbar ikut berganti tema sesuai bagian di bawahnya (diuji: terang di atas panel terang, gelap di atas bagian gelap).
- **R-35** PASS dengan catatan. Yang diklik di Chromium:
  - 9 link navigasi: masing-masing scroll ke bagiannya dan memindahkan fokus.
  - Navbar: sembunyi saat scroll turun dan muncul saat scroll naik, dengan blur.
  - Popup artikel: terbuka, lalu tertutup lewat Escape, klik backdrop, dan tombol X.
  - Popup sertifikat: dicoba dari kartu sorotan dan dari daftar.
  - Galeri HKI: tombol kiri nonaktif di awal, tombol kanan menggeser 388 px, lalu tombol kiri aktif. Popup sertifikat HKI juga dicoba.
  - Salin email: clipboard berisi `zulfiazwannur@student.ub.ac.id`, dan pesan statusnya muncul.
  - Menu mobile (360, 390, 768, 1024): tombol hanya ikon, label aksesibel berganti antara "Buka menu" dan "Tutup menu", Escape menutup, dan link menutup menu lalu scroll.
  - Console: 0 error.
  - Yang belum dijalankan: `next build`, karena npm diblokir.
- **R-36** PASS: tidak ada klaim di luar CV.
- **R-37** PASS: arahan pemilik diterapkan; pola slop yang diminta sudah ditanyakan dan keputusannya dicatat di tabel di atas.
- **R-38** PASS: data dari CV dan sumber publik (Google Scholar, halaman jurnal). Yang belum diketahui ditandai [ISI].
- **R-39** PASS:
  - `cursor: pointer` di semua kontrol aktif dan `not-allowed` di kontrol nonaktif (keduanya diuji).
  - Tombol ikon (hamburger, X, panah) punya `aria-label`.
  - Semua gambar punya alt; ada landmark dan satu h1.
  - Cahaya dan zoom hanya bergerak mengikuti scroll, jadi tidak ada animasi yang berjalan lebih dari 5 detik sendiri.
- **R-40** PASS: semua gambar punya dimensi; foto hero memakai `priority`. Lighthouse **belum diukur**.

## Block 2: Purpose-Gate

- **R-01** PASS: satu-satunya warna di luar netral adalah biru almamater, dengan tujuan identitas UB, atas pilihan pemilik.
- **R-04** PASS: tiga ikon garis fungsional (X, panah, garis menu). Tidak ada ikon dekoratif.
- **R-06** PASS: Inter Tight, alasan sama seperti versi 1.
- **R-07** PASS: cahaya radial hanya di hero dan kontak, untuk menandai awal dan akhir cerita (keputusan pemilik). Tanpa grid atau titik.
- **R-08** PASS: tidak ada panah dekoratif di tombol.
- **R-09** PASS: tanpa badge. Label tingkat dan SINTA ditulis sebagai teks berwarna aksen karena itu informasi nyata.
- **R-10** PASS: glass di 2 elemen (navbar, panel popup).
- **R-12** PASS: tanpa shadow.
- **R-13** PASS: tanpa glow pada komponen. Cahaya latar hanya ada di 2 bagian.
- **R-14** PASS: prestasi punya hierarki: 3 sorotan besar (juara 1/2 tahun 2026), sisanya dalam daftar ringkas.
- **R-19** PASS: tiap gerak punya tujuan.
  - Zoom panel: masuk ke halaman berikutnya.
  - Scrub kata: tempo baca.
  - Garis timeline: posisi di riwayat.
  - Pin riset: fokus ke satu riset per layar.
  - Tilt: umpan balik bahwa kartu bisa diklik.
  - Cahaya: identitas.
- **R-22** PASS: tanpa ilustrasi.

## Block 3: Liveliness

- Dial dideklarasikan: ENERGY 2 / RHYTHM 3 / MOTION 3.
- Ritme benar-benar berganti antar bagian (lihat Design Read).
- Satu focal point per layar.
- Satu aksen: biru almamater.
- Motif identitas: gambar larut ke latar di tepi bawah, ditambah cahaya biru yang membuka dan menutup halaman.

## Block 4: Craftsmanship & Quality Locks

Semua PASS:
- **R-05:** tanpa template.
- **R-11:** radius bertingkat: panel 40 px, kartu 24 px, tombol pill.
- **R-15:** CTA spesifik ("Lihat sertifikat", "Baca artikel (DOI)", "Kirim email").
- **R-16:** tanpa buzzword.
- **R-20:** identitas dari foto berlapis, biru UB, dan panel zoom.
- **R-21:** gelap dan terang punya alasan.
- **R-29:** netral + 1 aksen.
- **R-30:** gaya Apple diminta pemilik.
- **R-31:** alasan tertulis di atas.

## Perubahan versi 3 dan buktinya

- **Kontak tidak berulang.** Email, ORCID, Scholar, dan LinkedIn masing-masing muncul tepat 1 kali, semuanya di bagian Kontak (diuji).
- **Bug Riset di mobile diperbaiki.** Pin GSAP diganti tumpukan kartu `position: sticky` (CSS murni, tanpa state tersembunyi). Tes di 360/390/768/1024 px: kedua kartu tampil.
- **Busur sertifikat prestasi.** Diuji:
  - Klik kartu samping memutarnya ke tengah atas, dan kartu aktif membesar (skala 1.12).
  - Klik kartu aktif atau tombol "Perbesar sertifikat" membuka popup.
  - Drag menggeser tanpa membuka popup.
  - Tombol panah dan keyboard (panah, Home) berfungsi.
- **Tumpukan kartu 3D untuk HKI dan Galeri.** Gambar langsung tampil tanpa klik; kartu yang dipilih maju ke depan, yang lain mundur (diuji).
- **Pengakuan & Sertifikasi** menampilkan gambar sertifikat dan logo pemberinya.
- **Keahlian.** Arah baris logo: baris 1 dan 3 dari kanan ke kiri, baris 2 dari kiri ke kanan (diuji). Tombol jeda juga diuji.

## Keputusan yang saya ambil sendiri

1. **Nomor telepon dan alamat kelurahan dari CV tidak ditampilkan.** Situs ini publik. Kontak cukup email dan tombol profil.
2. **Hamburger tampil sampai lebar 1280 px**, karena 9 item menu tidak muat rapi di layar 1024 px.
3. **Prestasi INOTEK memakai versi CV (Juara Harapan 2, Kategori Umum)**, bukan "Juara III" dari daftar FILKOM. CV adalah sumber dari Anda sendiri.
4. **Pengalaman dan organisasi digabung** dalam satu timeline, diurutkan dari yang terbaru.
5. **Riset berisi 2 riset berpendanaan saja** (sesuai permintaan). Pupop dan WAVE tetap tampil lewat HKI.
6. **Logo brand keahlian tidak saya buat sendiri.** Di folder `public/skills` sudah ada placeholder berlabel; ganti dengan logo resmi.
7. **Galeri baru berisi 6 placeholder foto kegiatan.** Nama file dan keterangannya bisa diganti di data.ts.

## Perubahan versi 4

- **Scroll lebih halus.** Lenis `lerp` 0.075, scroll ke anchor 1.6 detik dengan easeInOutQuart, dan semua animasi scrub memakai `SCRUB = 0.9` (animasi menyusul scroll, tidak patah-patah).
- **Hero dua kolom.** Nama tidak lagi tertutup foto: teks di kiri dan foto di kanan (>= 1024 px); di layar kecil nama di atas dan foto di bawah. Ukuran foto dikoreksi ke ukuran asli 981 x 1306.
- **Latar titik interaktif (permintaan pemilik, R-07).** Grid titik bergeser pelan dan ikut scroll, menyala biru di sekitar kursor, gelombang saat klik, dan sesekali garis tipis berjalan. Statis untuk reduced motion, berhenti saat tab tersembunyi.
- **Galeri ponsel.** Ponsel tegak berlayar hitam, berputar ke landscape, foto menyala, lalu layarnya memenuhi viewport; foto berikutnya naik saat digulir. Memakai `position: sticky`, bukan pin. Reduced motion mendapat grid foto biasa. Placeholder galeri diganti ke landscape 1600 x 900.
- **Arsip (folder + Finder).** Sertifikat "terbang" masuk ke folder bergaya macOS saat digulir. Klik membuka jendela Finder: sidebar kategori, tampilan ikon/daftar, pencarian, Quick Look dengan panah kiri/kanan, Escape menutup Quick Look lalu jendela, fokus kembali ke pemicunya.
- **Publikasi** tinggal 3: dua JITeCS dan satu JIPI.
- **Penutup** diganti "Ingin berkolaborasi denganku?" dengan tombol Kirim email dan Salin email; footer dibuat ringkas.
- Verifikasi: `tsc --noEmit` lolos. `next build` belum bisa dijalankan di sini (binary SWC Linux tidak tersedia offline). Diuji lewat bundel esbuild + Tailwind di Chromium pada 360, 390, 768, 1024, 1440 px, gerak normal dan reduced motion: overflow 0 px, 0 error console.
