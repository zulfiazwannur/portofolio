"use client";

import { useCallback, useRef, useState } from "react";
import Section from "./Section";
import SafeImage from "./SafeImage";
import ImageDialog, { type DialogItem } from "./ImageDialog";
import { recognitions } from "@/content/data";
import { MQ } from "@/lib/gsap";
import { reveal } from "@/lib/animations";
import { useGsap } from "@/lib/useGsap";

export default function Recognitions() {
  const ref = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<DialogItem | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useGsap(ref, (mm, root) => {
    mm.add(MQ.motion, () => reveal(root.children, { trigger: root, stagger: 0.1 }));
  });

  return (
    <Section id="pengakuan" title="Pengakuan & Sertifikasi" className="pb-12 pt-24 md:pb-16 md:pt-36">
      <ul ref={ref} className="mt-12 grid gap-6 md:mt-20 md:grid-cols-2">
        {recognitions.map((r, i) => (
          <li key={i}>
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface">
              <button
                type="button"
                onClick={() =>
                  setOpen({ title: r.title, image: r.image, alt: `Sertifikat: ${r.title}`, meta: `${r.detail}, ${r.year}`, width: 1754, height: 1240 })
                }
                className="relative block aspect-[1754/1240] w-full overflow-hidden bg-surface focus-visible:-outline-offset-4"
              >
                <span className="sr-only">Perbesar sertifikat: {r.title}</span>
                <SafeImage
                  src={r.image}
                  alt=""
                  width={1754}
                  height={1240}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="size-full object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.03]"
                  fallbackClassName="size-full"
                />
              </button>
              <div className="flex flex-1 items-start gap-4 p-6 md:p-7">
                <SafeImage
                  src={r.issuerLogo.src}
                  alt={`Logo ${r.issuerLogo.name}`}
                  width={r.issuerLogo.width}
                  height={r.issuerLogo.height}
                  loading="lazy"
                  className="size-12 shrink-0 rounded-xl border border-line bg-white object-contain p-1"
                  fallbackClassName="size-12 shrink-0 rounded-xl text-[0px]"
                />
                <div>
                  <p className="text-sm text-mute">{r.year}</p>
                  <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight md:text-xl">{r.title}</h3>
                  <p className="mt-1 text-sm text-mute">{r.detail}</p>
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
