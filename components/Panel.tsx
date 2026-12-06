"use client";

import { useRef, type ReactNode } from "react";
import { MQ } from "@/lib/gsap";
import { scaleOnScroll } from "@/lib/animations";
import { useGsap } from "@/lib/useGsap";

/**
 * Panel terang yang "mendekat" saat digulir: mulai sedikit mengecil lalu membesar penuh,
 * sehingga perpindahan dari bagian gelap ke terang terasa seperti zoom ke halaman berikutnya.
 */
export default function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, (mm, root) => {
    mm.add(MQ.desktop, () => {
      scaleOnScroll(root, { trigger: root, from: 0.9, to: 1, start: "top bottom", end: "top 15%" });
    });
    mm.add(MQ.mobile, () => {
      scaleOnScroll(root, { trigger: root, from: 0.95, to: 1, start: "top bottom", end: "top 30%" });
    });
  });

  return (
    <div
      ref={ref}
      data-theme="light"
      className={`mx-2 origin-top overflow-clip rounded-[28px] bg-ink text-paper will-change-transform md:mx-3 md:rounded-[40px] ${className}`}
    >
      {children}
    </div>
  );
}
