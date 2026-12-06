"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

let lenisInstance: Lenis | null = null;

/** Akses Lenis dari komponen lain (misal untuk menghentikan scroll saat modal terbuka). */
export function getLenis() {
  return lenisInstance;
}

function scrollToHash(hash: string, push: boolean) {
  const id = decodeURIComponent(hash.slice(1));
  const target = id ? document.getElementById(id) : document.body;
  if (!target) return false;

  const done = () => {
    if (target instanceof HTMLElement && target !== document.body) {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };

  if (lenisInstance) {
    lenisInstance.scrollTo(target === document.body ? 0 : target, {
      duration: 1.6,
      force: true, // tetap jalan walau Lenis sedang dihentikan (misal menu mobile baru ditutup)
      // easeInOutQuart: mulai pelan, meluncur, lalu mendarat lembut (bukan langsung melesat).
      easing: (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
      onComplete: done,
    });
  } else {
    target.scrollIntoView();
    done();
  }
  if (push) history.pushState(null, "", hash || "#");
  return true;
}

export default function SmoothScroll() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      if (reduce.matches || lenisInstance) return;
      // Rasa "berat tapi lembut" ala halaman produk Apple: lerp kecil (inersia lebih panjang),
      // roda mouse sedikit diperlambat, sentuhan tetap native agar tidak terasa licin di HP.
      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.075,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
      });
      lenis.on("scroll", ScrollTrigger.update);
      lenisInstance = lenis;
    };
    const stop = () => {
      lenisInstance?.destroy();
      lenisInstance = null;
    };

    const tick = (time: number) => lenisInstance?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    start();

    const onMotionChange = () => {
      if (reduce.matches) stop();
      else start();
      ScrollTrigger.refresh();
    };
    reduce.addEventListener("change", onMotionChange);

    // Semua link "#id" di halaman: scroll halus lalu pindahkan fokus ke bagian tujuan.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!link) return;
      const hash = link.getAttribute("href") ?? "";
      if (scrollToHash(hash, true)) e.preventDefault();
    };
    document.addEventListener("click", onClick);

    // Gambar dan font yang terlambat dimuat mengubah tinggi halaman.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("load", onLoad);
      reduce.removeEventListener("change", onMotionChange);
      gsap.ticker.remove(tick);
      stop();
    };
  }, []);

  return null;
}
