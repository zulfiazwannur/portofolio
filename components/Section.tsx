"use client";

import { useRef, type ReactNode } from "react";
import { MQ } from "@/lib/gsap";
import { reveal } from "@/lib/animations";
import { useGsap } from "@/lib/useGsap";
import Glow from "./Glow";

type Props = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
  /** isi di samping judul, misal keterangan singkat */
  aside?: ReactNode;
  /** cahaya biru di latar (hanya untuk bagian gelap) */
  glow?: "left" | "right" | "center";
};

/** Pembungkus bagian: landmark <section>, judul h2 besar, lebar konten 1200px. */
export default function Section({ id, title, children, className = "", aside, glow }: Props) {
  const headingRef = useRef<HTMLDivElement>(null);

  useGsap(headingRef, (mm, root) => {
    mm.add(MQ.motion, () => {
      reveal(root.children, { trigger: root, stagger: 0.08 });
    });
  });

  return (
    <section
      id={id}
      aria-labelledby={`${id}-judul`}
      className={`relative scroll-mt-16 px-5 md:px-8 ${glow ? "overflow-clip" : ""} ${className}`}
    >
      {glow ? <Glow position={glow} /> : null}
      <div className="relative mx-auto max-w-[1200px]">
        <div ref={headingRef} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id={`${id}-judul`} className="text-heading font-semibold">
            {title}
          </h2>
          {aside ? <div className="max-w-sm text-base leading-relaxed text-mute md:pb-3">{aside}</div> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
