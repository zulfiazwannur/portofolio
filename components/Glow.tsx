"use client";

import { useRef } from "react";
import { gsap, MQ, SCRUB } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

const POS = {
  left: "-left-[30vmax] top-[10%]",
  right: "-right-[30vmax] top-[20%]",
  center: "left-1/2 top-[30%] -translate-x-1/2",
  bottom: "-bottom-[40vmax] left-1/2 -translate-x-1/2",
} as const;

/**
 * Cahaya biru almamater di latar bagian gelap (pilihan pemilik).
 * Pusatnya 35% opak, sehingga teks sekunder #86868b di atasnya tetap 4.8:1 (AA).
 * Hanya bergerak mengikuti scroll, tidak pernah berulang sendiri.
 */
export default function Glow({ position = "center" }: { position?: keyof typeof POS }) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, (mm, el) => {
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        el,
        { yPercent: 18, opacity: 0.5 },
        {
          yPercent: -18,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: SCRUB },
        },
      );
    });
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute size-[90vmax] rounded-full bg-[radial-gradient(closest-side,rgb(29_78_126/0.35),rgb(29_78_126/0.1)_55%,transparent)] ${POS[position]}`}
    />
  );
}
