"use client";

import { useCallback, useState } from "react";
import Section from "./Section";
import CardDeck from "./CardDeck";
import ImageDialog, { type DialogItem } from "./ImageDialog";
import { intellectualProperty } from "@/content/data";

export default function IntellectualProperty() {
  const [open, setOpen] = useState<DialogItem | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const items = intellectualProperty.filter((h) => h.image);

  return (
    <Section
      id="hki"
      title="Hak Kekayaan Intelektual"
      glow="center"
      className="py-28 md:py-40"
      aside={`${intellectualProperty.length} ciptaan tercatat di Kementerian Hukum dan HAM RI. Geser kartu untuk melihat semuanya.`}
    >
      <div className="mt-12 md:mt-16">
        <CardDeck
          label="Sertifikat HKI"
          items={items.map((h) => ({ image: h.image!, alt: `Sertifikat HKI: ${h.title}`, width: 1240, height: 1754 }))}
          aspect="1240/1754"
          heightClass="h-[360px] md:h-[500px]"
          onOpen={(i) => {
            const h = items[i];
            setOpen({ title: h.title, image: h.image!, alt: `Sertifikat HKI: ${h.title}`, meta: `${h.kind}, ${h.issuer}, ${h.year}`, width: 1240, height: 1754 });
          }}
          renderCaption={(i) => {
            const h = items[i];
            return (
              <>
                <p className="text-sm font-medium text-accent-text">
                  {h.kind}, {h.year}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{h.title}</h3>
                <p className="mt-2 text-sm text-mute">
                  {h.issuer}, nomor {h.number}
                </p>
              </>
            );
          }}
        />
      </div>
      <ImageDialog item={open} onClose={close} />
    </Section>
  );
}
