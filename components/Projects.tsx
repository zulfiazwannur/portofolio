"use client";

import { useRef, type CSSProperties } from "react";
import Section from "./Section";
import LogoRow from "./LogoRow";
import { projects } from "@/content/data";
import { gsap, MQ, SCRUB } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);

  // Kartu yang tertutup kartu berikutnya mengecil sedikit, memberi kesan mundur ke belakang.
  useGsap(ref, (mm, root) => {
    mm.add(MQ.motion, () => {
      const wraps = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(".stack-card"));
      wraps.forEach((wrap, i) => {
        const next = wraps[i + 1];
        const card = wrap.firstElementChild;
        if (!next || !card) return;
        gsap.to(card, {
          scale: 0.92,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: SCRUB },
        });
      });
    });
  });

  const total = String(projects.length).padStart(2, "0");

  return (
    <Section id="riset" title="Riset" glow="right" className="py-28 md:py-40" aside="Penelitian kolaborasi berpendanaan, 2026.">
      <div ref={ref} className="mt-14 flex flex-col gap-10 md:mt-20 md:gap-16">
        {projects.map((p, i) => (
          <div key={i} className="stack-card" style={{ "--i": i } as CSSProperties}>
            <article
              aria-labelledby={`riset-${i}`}
              className="mx-auto w-full max-w-[1000px] origin-top rounded-3xl border border-line bg-surface p-7 will-change-transform md:p-14"
            >
              <p className="text-sm tabular-nums text-mute">
                <span className="sr-only">Riset </span>
                {String(i + 1).padStart(2, "0")} / {total}
                <span aria-hidden="true">, </span>
                {p.year}
              </p>
              <h3 id={`riset-${i}`} className="mt-6 max-w-[20ch] text-3xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
                {p.title}
              </h3>
              <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-mute md:text-lg">{p.summary}</p>
              {p.detail ? <p className="mt-6 text-base font-medium text-accent-text">{p.detail}</p> : null}
              <p className="mt-3 text-base">
                <span className="text-mute">Peran saya: </span>
                <span className="font-medium text-paper">{p.role}</span>
              </p>
              <div className="mt-10 border-t border-line pt-8">
                <LogoRow logos={p.collaborators} />
              </div>
            </article>
          </div>
        ))}
      </div>
    </Section>
  );
}
