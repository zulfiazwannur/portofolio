"use client";

import { useEffect, useLayoutEffect, type RefObject } from "react";
import { gsap } from "./gsap";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Menjalankan animasi di dalam gsap.context + gsap.matchMedia.
 * Saat komponen unmount, semua tween dan ScrollTrigger dibersihkan (revert).
 * Jika pengguna memilih prefers-reduced-motion, cukup tidak mendaftarkan apa pun
 * untuk query tersebut: konten tampil statis.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, root: HTMLElement) => void,
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => setup(mm, root), root);
    return () => {
      mm.revert();
      ctx.revert();
    };
    // setup sengaja tidak masuk deps: animasi dibangun sekali per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
