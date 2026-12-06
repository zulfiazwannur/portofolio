"use client";

import { useCallback, useRef, useState } from "react";
import Section from "./Section";
import SafeImage from "./SafeImage";
import ImageDialog, { type DialogItem } from "./ImageDialog";
import { publications, type Publication } from "@/content/data";
import { gsap, MQ } from "@/lib/gsap";
import { reveal } from "@/lib/animations";
import { isRealUrl } from "@/lib/content";
import { useGsap } from "@/lib/useGsap";

const TILT_MQ = "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";
const MAX_TILT = 6;

function linkLabel(url: string) {
  return url.includes("doi.org") ? "Baca artikel (DOI)" : "Baca artikel";
}

function ArticleLink({ pub }: { pub: Publication }) {
  if (!isRealUrl(pub.url)) {
    return <p className="text-sm text-mute">{pub.status ? "Tautan tersedia setelah terbit" : "Tautan belum diisi"}</p>;
  }
  return (
    <a
      href={pub.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center self-start rounded-full bg-accent px-5 text-sm font-medium text-white transition-colors duration-300 hover:bg-accent-hover active:bg-accent"
    >
      {linkLabel(pub.url)}
      <span className="sr-only">: {pub.title} (membuka tab baru)</span>
    </a>
  );
}

function toDialog(p: Publication): DialogItem {
  return {
    title: p.title,
    image: p.image,
    alt: `Halaman pertama artikel: ${p.title}`,
    meta: `${p.venue}, ${p.year}${p.index ? `, ${p.index}` : ""}`,
    link: { href: p.url, label: linkLabel(p.url) },
  };
}

export default function Publications() {
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<DialogItem | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useGsap(listRef, (mm, root) => {
    const cards = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-tilt]"));

    mm.add(MQ.motion, () => {
      reveal(root.children, { trigger: root, stagger: 0.12 });
    });

    // Tilt 3D tipis (maks 6 derajat), hanya untuk mouse dan jika gerak diizinkan.
    mm.add(TILT_MQ, () => {
      const cleanups = cards.map((card) => {
        gsap.set(card, { transformPerspective: 900 });
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          rx(-((e.clientY - r.top) / r.height - 0.5) * 2 * MAX_TILT);
          ry(((e.clientX - r.left) / r.width - 0.5) * 2 * MAX_TILT);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        return () => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        };
      });
      return () => cleanups.forEach((fn) => fn());
    });
  });

  return (
    <Section id="publikasi" title="Publikasi" className="py-24 md:py-36">
      <ul ref={listRef} className="mt-12 grid gap-6 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
        {publications.map((pub, i) => (
          <li key={i}>
            <article
              data-tilt
              aria-labelledby={`pub-${i}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-[border-color] duration-500 hover:border-line-strong"
            >
              <button
                type="button"
                onClick={() => setOpen(toDialog(pub))}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-surface focus-visible:-outline-offset-4"
              >
                <span className="sr-only">Buka pratinjau halaman pertama: {pub.title}</span>
                <SafeImage
                  src={pub.image}
                  alt=""
                  width={1240}
                  height={1754}
                  sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                  className="fade-to-ink-soft size-full object-cover object-top transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04]"
                  fallbackClassName="size-full"
                />
              </button>
              <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                <div className="flex items-center justify-between gap-4">
                  {pub.journalLogo ? (
                    <SafeImage
                      src={pub.journalLogo.src}
                      alt={`Logo jurnal ${pub.journalLogo.name}`}
                      width={pub.journalLogo.width}
                      height={pub.journalLogo.height}
                      loading="lazy"
                      className="h-8 w-auto"
                      fallbackClassName="h-8 rounded-md px-2 text-xs"
                    />
                  ) : (
                    <span />
                  )}
                  <p className="text-right text-sm font-medium text-accent-text">
                    {[pub.index, pub.year].filter(Boolean).join(", ")}
                  </p>
                </div>
                <h3 id={`pub-${i}`} className="text-xl font-semibold leading-snug tracking-tight">
                  {pub.title}
                </h3>
                <p className="text-sm leading-relaxed text-mute">
                  {pub.authors}
                  <br />
                  {pub.venue}
                </p>
                {pub.status ? <p className="text-sm font-medium text-paper">{pub.status}</p> : null}
                <div className="mt-auto pt-2">
                  <ArticleLink pub={pub} />
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <ImageDialog item={open} onClose={close} />
    </Section>
  );
}
