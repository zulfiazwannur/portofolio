"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out" });
  // Alamat bar HP yang muncul/hilang tidak memicu hitung ulang (mencegah lompatan saat scroll).
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * Nilai scrub bersama. Angka (bukan true) membuat animasi "menyusul" posisi scroll selama
 * sekian detik, jadi gerak terasa lembut seperti halaman Apple, tidak patah-patah mengikuti roda mouse.
 */
export const SCRUB = 0.9;

/** Satu bahasa gerak: power3.out untuk reveal, expo.out untuk momen masuk yang tegas. Tanpa efek memantul. */
export const EASE = {
  reveal: "power3.out",
  enter: "expo.out",
} as const;

/** Media query yang dipakai bersama oleh semua animasi (gsap.matchMedia). */
export const MQ = {
  /** gerak penuh: pin, scrub, parallax */
  desktop: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
  /** gerak ringan di layar kecil: tanpa pin, parallax dikurangi */
  mobile: "(prefers-reduced-motion: no-preference) and (max-width: 767px)",
  /** semua layar yang mengizinkan gerak */
  motion: "(prefers-reduced-motion: no-preference)",
} as const;

export { gsap, ScrollTrigger };
