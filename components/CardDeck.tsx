"use client";

import { type CSSProperties, type ReactNode } from "react";
import SafeImage from "./SafeImage";
import { ChevronIcon } from "./Icons";
import { useCarousel } from "@/lib/useCarousel";

export type DeckItem = { image: string; alt: string; width: number; height: number };

type Props = {
  label: string;
  items: DeckItem[];
  /** keterangan kartu aktif, tampil di bawah tumpukan */
  renderCaption: (index: number) => ReactNode;
  /** klik kartu aktif, misal membuka popup perbesar */
  onOpen?: (index: number) => void;
  /** rasio kartu, misal "3/4" */
  aspect?: string;
  heightClass?: string;
};

const arrowBtn =
  "flex size-11 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color,opacity] duration-300 hover:border-paper hover:bg-paper hover:text-ink active:opacity-80 disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:bg-transparent disabled:hover:text-paper";

/**
 * Tumpukan kartu 3D: kartu aktif di depan, kartu lain mundur ke belakang dan berputar ke samping.
 * Geser dengan drag/swipe, tombol panah, atau keyboard. Klik kartu samping untuk membawanya ke depan.
 */
export default function CardDeck({ label, items, renderCaption, onOpen, aspect = "3/4", heightClass = "h-[360px] md:h-[500px]" }: Props) {
  const n = items.length;
  const { active, go, onPointerDown, onKeyDown, wasDragged } = useCarousel(n, 0);

  return (
    <div>
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={`${label}. Gunakan panah kiri dan kanan untuk berpindah.`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        className={`deck-stage relative -mx-5 touch-pan-y select-none overflow-hidden md:-mx-8 ${heightClass}`}
      >
        {items.map((item, i) => {
          const d = i - active;
          const dist = Math.abs(d);
          const visible = dist <= 3;
          const transform =
            d === 0
              ? "translate3d(0,0,0) rotateY(0deg)"
              : `translate3d(${d * 40 + Math.sign(d) * 32}%, 0, ${-dist * 170}px) rotateY(${-Math.sign(d) * 28}deg)`;
          return (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => {
                if (wasDragged()) return;
                if (d === 0) onOpen?.(i);
                else go(i);
              }}
              className="deck-card top-4"
              style={
                {
                  transform,
                  zIndex: 50 - dist,
                  opacity: visible ? 1 - dist * 0.22 : 0,
                  pointerEvents: visible ? "auto" : "none",
                } as CSSProperties
              }
            >
              <span className="block overflow-hidden rounded-2xl border border-line bg-surface">
                <SafeImage
                  src={item.image}
                  alt=""
                  width={item.width}
                  height={item.height}
                  draggable={false}
                  loading={dist <= 2 ? "eager" : "lazy"}
                  sizes="(min-width: 768px) 340px, 240px"
                  className="w-full object-cover"
                  style={{ aspectRatio: aspect }}
                  fallbackClassName="w-full"
                />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-6 flex max-w-[720px] flex-col items-center gap-5 text-center">
        <p className="text-sm tabular-nums text-mute" aria-hidden="true">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <div aria-live="polite" className="min-h-[6rem]">
          {renderCaption(active)}
        </div>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Sebelumnya" disabled={active === 0} onClick={() => go(active - 1)} className={arrowBtn}>
            <ChevronIcon dir="left" />
          </button>
          {onOpen ? (
            <button
              type="button"
              onClick={() => onOpen(active)}
              className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-6 text-sm font-medium transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink active:opacity-80"
            >
              Perbesar
            </button>
          ) : null}
          <button type="button" aria-label="Berikutnya" disabled={active === n - 1} onClick={() => go(active + 1)} className={arrowBtn}>
            <ChevronIcon dir="right" />
          </button>
        </div>
      </div>
    </div>
  );
}
