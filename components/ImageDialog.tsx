"use client";

import { useEffect, useRef } from "react";
import SafeImage from "./SafeImage";
import { getLenis } from "./SmoothScroll";
import { CloseIcon } from "./Icons";
import { isRealUrl } from "@/lib/content";

export type DialogItem = {
  title: string;
  image: string;
  alt: string;
  meta?: string;
  link?: { href: string; label: string };
  width?: number;
  height?: number;
};

/**
 * Popup pratinjau gambar (halaman artikel, sertifikat, HKI) dengan <dialog> bawaan:
 * fokus terkunci di dalam, Escape menutup, fokus kembali ke tombol pemicu.
 */
export default function ImageDialog({ item, onClose }: { item: DialogItem | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  // Konten tetap ada selama transisi tutup berjalan.
  const lastRef = useRef<DialogItem | null>(null);
  if (item) lastRef.current = item;
  const current = lastRef.current;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !item) return;
    if (!dialog.open) dialog.showModal();
    getLenis()?.stop();
    const handleClose = () => {
      getLenis()?.start();
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [item, onClose]);

  return (
    <dialog
      ref={ref}
      data-theme="dark"
      aria-labelledby="dialog-judul"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="pub-dialog glass-panel m-auto max-h-[92svh] w-[min(92vw,760px)] overflow-y-auto rounded-3xl border border-line p-0 text-paper"
      data-lenis-prevent
    >
      {current ? (
        <div className="flex flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface px-5 py-3">
            <h2 id="dialog-judul" className="line-clamp-1 text-base font-semibold">
              {current.title}
            </h2>
            <button
              type="button"
              aria-label="Tutup"
              onClick={() => ref.current?.close()}
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 hover:border-line-strong hover:bg-line active:bg-ink"
            >
              <CloseIcon />
            </button>
          </div>
          <SafeImage
            src={current.image}
            alt={current.alt}
            width={current.width ?? 1240}
            height={current.height ?? 1754}
            sizes="760px"
            className="h-auto w-full bg-white"
            fallbackClassName="aspect-[4/3] w-full"
          />
          {current.meta || current.link ? (
            <div className="flex flex-col gap-4 p-5 md:p-6">
              {current.meta ? <p className="text-sm text-mute">{current.meta}</p> : null}
              {current.link && isRealUrl(current.link.href) ? (
                <a
                  href={current.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center self-start rounded-full bg-accent px-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-accent-hover active:bg-accent"
                >
                  {current.link.label}
                  <span className="sr-only"> (membuka tab baru)</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
