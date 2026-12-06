"use client";

import { useRef } from "react";
import SafeImage from "./SafeImage";
import { gallery } from "@/content/data";
import { gsap, MQ, SCRUB } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

/** Panjang scroll (dalam tinggi layar) untuk tiap satuan waktu timeline. */
const VH_PER_UNIT = 70;
/** Satuan waktu: muncul (1) + putar (1.2) + memenuhi layar (1.2) + 1 per foto berikutnya + jeda akhir (0.6). */
const totalUnits = (n: number) => 3.4 + Math.max(0, n - 1) + 0.6;

/**
 * Galeri bergaya halaman produk Apple:
 * 1. ponsel tegak dengan layar hitam,
 * 2. digulir: ponsel berputar ke landscape dan foto pertama menyala di layarnya,
 * 3. ponsel membesar sampai layarnya memenuhi viewport,
 * 4. digulir lagi: foto berikutnya naik menggantikan foto sebelumnya.
 *
 * Panggung memakai position: sticky (bukan pin GSAP), jadi tetap stabil bersama Lenis dan di HP.
 * Pengguna prefers-reduced-motion mendapat grid foto biasa (.gallery-static).
 */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const n = gallery.length;

  useGsap(ref, (mm, root) => {
    mm.add(MQ.motion, () => {
      const q = gsap.utils.selector(root);
      const phone = q("[data-g-phone]")[0] as HTMLElement | undefined;
      const screen = q("[data-g-screen]")[0] as HTMLElement | undefined;
      if (!phone || !screen) return;
      const slides = q("[data-g-slide]");
      const captions = q("[data-g-caption]");

      // Ukuran dasar ponsel (landscape). Skala dihitung ulang setiap refresh (resize, rotasi layar).
      const PW = phone.offsetWidth;
      const PH = phone.offsetHeight;
      const vw = () => window.innerWidth;
      const vh = () => window.innerHeight;
      const portraitScale = () => Math.min((vh() * 0.54) / PW, (vw() * 0.7) / PH);
      // Saat tegak, ponsel sedikit di bawah tengah supaya tidak menabrak judul.
      const portraitY = () => vh() * 0.11;
      const landscapeScale = () => Math.min((vw() * 0.86) / PW, (vh() * 0.62) / PH);
      const bezel = parseFloat(getComputedStyle(phone).paddingLeft) || 16;
      const fillScale = () => Math.max(vw() / (PW - bezel * 2), vh() / (PH - bezel * 2)) * 1.01;

      gsap.set(slides[0], { opacity: 0 });
      gsap.set(slides.slice(1), { yPercent: 100 });
      gsap.set(captions, { opacity: 0, y: 16 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: SCRUB,
          invalidateOnRefresh: true,
        },
      });

      // 1. Ponsel tegak muncul.
      // fromTo dengan nilai fungsi: dihitung ulang saat ukuran layar berubah (invalidateOnRefresh).
      tl.fromTo(
        phone,
        { rotation: 90, scale: portraitScale, opacity: 0, y: () => portraitY() + 80 },
        { rotation: 90, scale: portraitScale, opacity: 1, y: portraitY, duration: 0.8, ease: "power2.out" },
        0,
      );
      tl.to(q("[data-g-intro]"), { opacity: 1, duration: 0.4 }, 0);

      // 2. Berputar ke landscape, judul memudar, foto pertama menyala.
      tl.fromTo(
        phone,
        { rotation: 90, scale: portraitScale, y: portraitY },
        { rotation: 0, scale: landscapeScale, y: 0, duration: 1.2, ease: "power2.inOut", immediateRender: false },
        1,
      );
      tl.to(q("[data-g-intro]"), { opacity: 0, y: -40, duration: 0.6, ease: "power1.in" }, 1);
      tl.to(slides[0], { opacity: 1, duration: 0.5 }, 1.8);

      // 3. Layar memenuhi viewport: sudut layar menjadi siku, bezel dan pulau kamera keluar layar.
      tl.fromTo(
        phone,
        { scale: landscapeScale },
        { scale: fillScale, duration: 1.2, ease: "power2.inOut", immediateRender: false },
        2.2,
      );
      tl.to(screen, { borderRadius: 0, duration: 1.2, ease: "power2.inOut" }, 2.2);
      tl.to(q("[data-g-island], [data-g-btn]"), { opacity: 0, duration: 0.4 }, 2.2);
      tl.to(captions[0], { opacity: 1, y: 0, duration: 0.4 }, 3.1);

      // 4. Foto berikutnya naik menutupi foto sebelumnya, yang sedikit mengecil dan meredup.
      for (let i = 1; i < n; i++) {
        const at = 3.4 + (i - 1);
        tl.to(slides[i], { yPercent: 0, duration: 0.8, ease: "power2.inOut" }, at);
        tl.to(slides[i - 1], { scale: 0.92, opacity: 0.35, duration: 0.8, ease: "power2.inOut" }, at);
        tl.to(captions[i - 1], { opacity: 0, y: -16, duration: 0.3 }, at);
        tl.to(captions[i], { opacity: 1, y: 0, duration: 0.4 }, at + 0.5);
      }
      tl.to({}, { duration: 0.6 });
    });
  });

  if (n === 0) return null;

  return (
    <section ref={ref} id="galeri" aria-labelledby="galeri-judul" className="relative scroll-mt-0">
      {/* Versi bergerak */}
      <div className="gallery-motion relative" style={{ height: `${100 + totalUnits(n) * VH_PER_UNIT}svh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div data-g-intro className="absolute inset-x-0 top-[11svh] z-20 px-5 text-center md:top-[9svh]">
            <h2 id="galeri-judul" className="text-heading font-semibold">
              Galeri
            </h2>
            <p className="mx-auto mt-4 max-w-[36ch] text-base leading-relaxed text-mute md:text-lg">
              Dokumentasi kegiatan. Terus gulir untuk melihat setiap momen.
            </p>
          </div>

          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div data-g-phone className="phone will-change-transform">
              <span data-g-btn className="phone-btn -top-[3px] left-[150px] h-[3px] w-[70px]" />
              <span data-g-btn className="phone-btn -top-[3px] left-[240px] h-[3px] w-[70px]" />
              <span data-g-btn className="phone-btn -bottom-[3px] left-[260px] h-[3px] w-[110px]" />
              <div data-g-screen className="phone-screen">
                <span data-g-island className="phone-island" />
                {gallery.map((g, i) => (
                  <div key={g.image} data-g-slide className="absolute inset-0 origin-center will-change-transform" style={{ zIndex: i + 1 }}>
                    <SafeImage
                      src={g.image}
                      alt=""
                      fill
                      sizes="100vw"
                      className="object-cover"
                      fallbackClassName="absolute inset-0"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Keterangan foto, tidak ikut diperbesar bersama ponsel */}
          <ol className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            {gallery.map((g, i) => (
              <li
                key={g.image}
                data-g-caption
                className="absolute opacity-0 inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-8 pt-24 md:px-10 md:pb-12"
              >
                <div className="mx-auto flex max-w-[1200px] items-end justify-between gap-6 text-white">
                  <div>
                    <p className="text-sm font-medium text-[#8db9e4]">{g.year}</p>
                    <p className="mt-1 max-w-[40ch] text-xl font-semibold leading-snug tracking-tight md:text-3xl">{g.caption}</p>
                  </div>
                  <p className="shrink-0 text-sm tabular-nums text-white/70">
                    {i + 1} / {n}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Versi statis untuk prefers-reduced-motion */}
      <div className="gallery-static px-5 py-28 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-heading font-semibold">Galeri</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {gallery.map((g) => (
              <li key={g.image}>
                <figure>
                  <SafeImage
                    src={g.image}
                    alt={g.caption}
                    width={1600}
                    height={900}
                    loading="lazy"
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="aspect-video w-full rounded-3xl object-cover"
                    fallbackClassName="aspect-video w-full rounded-3xl"
                  />
                  <figcaption className="mt-3 text-base">
                    <span className="text-mute">{g.year}</span> {g.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
