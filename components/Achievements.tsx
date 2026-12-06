"use client";

import { useCallback, useRef, useState, type CSSProperties } from "react";
import Section from "./Section";
import SafeImage from "./SafeImage";
import ImageDialog, { type DialogItem } from "./ImageDialog";
import { ChevronIcon } from "./Icons";
import { achievements, type Achievement } from "@/content/data";
import { MQ } from "@/lib/gsap";
import { reveal } from "@/lib/animations";
import { useCarousel } from "@/lib/useCarousel";
import { useGsap } from "@/lib/useGsap";

function toDialog(a: Achievement): DialogItem {
  return {
    title: a.title,
    image: a.certificate,
    alt: `Sertifikat ${a.title}, ${a.event} ${a.year}`,
    meta: [a.event, a.organizer, a.level ? `Tingkat ${a.level}` : null, a.year].filter(Boolean).join(", "),
    width: 1754,
    height: 1240,
  };
}

const arrowBtn =
  "flex size-11 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color,opacity] duration-300 hover:border-paper hover:bg-paper hover:text-ink active:opacity-80 disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:bg-transparent disabled:hover:text-paper";

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<DialogItem | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const n = achievements.length;
  const { active, go, onPointerDown, onKeyDown, wasDragged } = useCarousel(n, 0);
  const current = achievements[active];

  useGsap(ref, (mm, root) => {
    mm.add(MQ.motion, () => {
      reveal(root, { trigger: root, y: 60 });
    });
  });

  return (
    <Section
      id="prestasi"
      title="Prestasi"
      className="py-24 md:py-36"
      aside="Geser atau klik sertifikat. Yang di tengah atas adalah yang sedang dibuka."
    >
      <div ref={ref} className="mt-10 md:mt-16">
        {/* Busur sertifikat */}
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Sertifikat prestasi. Gunakan panah kiri dan kanan untuk berpindah."
          tabIndex={0}
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          className="arc-stage relative -mx-5 h-[300px] touch-pan-y select-none overflow-hidden md:-mx-8 md:h-[440px]"
        >
          {achievements.map((a, i) => {
            const d = i - active;
            const dist = Math.abs(d);
            const visible = dist <= 3;
            return (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => {
                  if (wasDragged()) return;
                  if (d === 0) setOpen(toDialog(a));
                  else go(i);
                }}
                className="arc-card"
                style={
                  {
                    "--d": d,
                    zIndex: 50 - dist,
                    opacity: visible ? 1 - dist * 0.2 : 0,
                    pointerEvents: visible ? "auto" : "none",
                  } as CSSProperties
                }
              >
                <span
                  className="arc-face block overflow-hidden rounded-2xl border border-line bg-surface"
                  style={{ transform: `scale(${d === 0 ? 1.12 : 0.86})` }}
                >
                  <SafeImage
                    src={a.certificate}
                    alt=""
                    width={1754}
                    height={1240}
                    draggable={false}
                    loading="eager"
                    sizes="(min-width: 768px) 380px, 250px"
                    className="aspect-[1754/1240] w-full object-cover"
                    fallbackClassName="aspect-[1754/1240] w-full"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Keterangan sertifikat yang sedang menonjol */}
        <div className="mx-auto mt-4 flex max-w-[760px] flex-col items-center gap-5 text-center md:mt-2">
          <p className="text-sm tabular-nums text-mute" aria-hidden="true">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
          <div aria-live="polite" className="min-h-[7.5rem]">
            <p className="text-sm font-medium text-accent-text">
              {current.year}
              {current.level ? `, Tingkat ${current.level}` : ""}
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight md:text-4xl">{current.title}</h3>
            <p className="mt-2 text-base text-mute">
              {current.event}, {current.organizer}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Prestasi sebelumnya" disabled={active === 0} onClick={() => go(active - 1)} className={arrowBtn}>
              <ChevronIcon dir="left" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(toDialog(current))}
              className="inline-flex min-h-11 items-center rounded-full bg-accent px-6 text-sm font-medium text-white transition-colors duration-300 hover:bg-accent-hover active:bg-accent"
            >
              Perbesar sertifikat
            </button>
            <button type="button" aria-label="Prestasi berikutnya" disabled={active === n - 1} onClick={() => go(active + 1)} className={arrowBtn}>
              <ChevronIcon dir="right" />
            </button>
          </div>
        </div>
      </div>
      <ImageDialog item={open} onClose={close} />
    </Section>
  );
}
