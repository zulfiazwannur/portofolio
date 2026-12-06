"use client";

import Image from "next/image";
import { useRef } from "react";
import SplitText from "./SplitText";
import { site } from "@/content/data";
import { gsap, MQ, EASE, SCRUB } from "@/lib/gsap";
import { splitReveal } from "@/lib/animations";
import { useGsap } from "@/lib/useGsap";
import { asset } from "@/lib/asset";

/**
 * Hero dua kolom. Nama dan foto tidak pernah bertumpuk:
 * - layar besar (>= 1024px): teks di kiri, foto di kanan;
 * - layar kecil: teks di atas, foto mengisi sisa tinggi layar di bawahnya.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, (mm, root) => {
    const q = gsap.utils.selector(root);

    // Animasi masuk, total sekitar 1.6 detik.
    mm.add(MQ.motion, () => {
      gsap.set(q("[data-hero-inner]"), { visibility: "visible", animation: "none" });
      const tl = gsap.timeline();
      tl.fromTo(
        q("[data-hero-photo-intro]"),
        { opacity: 0, y: 40, scale: 1.04 },
        { opacity: 1, y: 0, scale: 1, duration: 1.6, ease: EASE.enter },
        0,
      );
      tl.from(q("[data-hero-eyebrow]"), { opacity: 0, y: 12, duration: 0.8 }, 0.1);
      tl.add(splitReveal(q("[data-hero-name] h1")[0], "chars", { duration: 1, totalStagger: 0.4 }), 0.2);
      tl.from(q("[data-hero-meta-intro] > *"), { opacity: 0, y: 16, duration: 0.9, stagger: 0.08 }, 0.75);
      tl.from(q("[data-hero-glow]"), { opacity: 0, scale: 0.8, duration: 1.6, ease: EASE.enter }, 0);
    });

    // Keluar dari hero: foto sedikit membesar dan memudar, teks naik lebih cepat (parallax).
    const scrollOut = (photoScale: number, textShift: number) => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: SCRUB },
      });
      tl.to(q("[data-hero-photo]"), { scale: photoScale, yPercent: 6, opacity: 0, transformOrigin: "50% 100%" }, 0)
        .to(q("[data-hero-text]"), { yPercent: textShift, opacity: 0 }, 0)
        .to(q("[data-hero-glow]"), { yPercent: 20, scale: 1.2, opacity: 0.3 }, 0);
    };
    mm.add(MQ.desktop, () => scrollOut(1.08, -35));
    mm.add(MQ.mobile, () => scrollOut(1.04, -20));
  });

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-name"
      className="relative h-[100svh] min-h-[600px] overflow-hidden"
    >
      <div
        data-hero-inner
        className="relative mx-auto flex h-full max-w-[1280px] flex-col px-5 md:px-8 lg:flex-row lg:items-stretch"
      >
        {/* Cahaya biru almamater di belakang foto. Bergerak hanya mengikuti scroll. */}
        <div
          data-hero-glow
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-20%] left-1/2 size-[110vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(29_78_126/0.5),rgb(29_78_126/0.14)_55%,transparent)] md:size-[70vmax] lg:left-[72%]"
        />

        {/* Teks */}
        <div
          data-hero-text
          className="relative z-20 flex shrink-0 flex-col items-center pt-28 text-center will-change-transform md:pt-32 lg:w-[54%] lg:items-start lg:justify-center lg:pt-0 lg:text-left"
        >
          <p data-hero-eyebrow className="text-sm font-medium text-mute md:text-base">
            {site.eyebrow}
          </p>
          <div data-hero-name className="mt-3 md:mt-4">
            <SplitText
              as="h1"
              id="hero-name"
              by="chars"
              text={site.name}
              className="text-hero font-semibold"
            />
          </div>
          <div data-hero-meta-intro className="flex flex-col items-center lg:items-start">
            <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-mute md:mt-6 md:text-xl">{site.role}</p>
            <div className="mt-6 hidden flex-wrap items-center gap-x-6 gap-y-3 md:mt-8 md:flex">
              <a
                href="#riset"
                className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-base font-medium text-white transition-colors duration-300 hover:bg-accent-hover active:bg-accent"
              >
                Lihat riset
              </a>
              <a
                href="#kontak"
                className="inline-flex min-h-11 items-center rounded-md text-base font-medium text-accent-text underline-offset-4 hover:underline"
              >
                Hubungi saya
              </a>
            </div>
          </div>
        </div>

        {/* Foto. Tepi bawah larut ke hitam lewat mask-image, bukan overlay warna. */}
        <div className="pointer-events-none relative z-10 flex min-h-0 flex-1 items-end justify-center lg:w-[46%] lg:justify-end">
          <div data-hero-photo className="flex h-full max-h-full items-end will-change-transform">
            <div data-hero-photo-intro className="flex h-full items-end">
              <Image
                src={asset(site.heroImage.src)}
                alt={site.heroImage.alt}
                width={site.heroImage.width}
                height={site.heroImage.height}
                priority
                sizes="(min-width: 1024px) 46vw, 90vw"
                className="fade-to-ink block h-full max-h-[88svh] w-auto max-w-none select-none object-contain object-bottom lg:max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
