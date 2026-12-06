"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { asset } from "@/lib/asset";

/**
 * next/image dengan state error: jika file belum ada di /public, tampilkan keterangan jelas
 * berisi path yang harus disiapkan, bukan ikon gambar rusak.
 */
export default function SafeImage(props: ImageProps & { fallbackClassName?: string }) {
  const { fallbackClassName = "", ...rest } = props;
  const [failed, setFailed] = useState(false);
  const src = typeof rest.src === "string" ? rest.src : "";

  if (failed) {
    return (
      <span
        role="img"
        aria-label={`${rest.alt} (gambar belum tersedia)`}
        className={`flex items-center justify-center bg-surface p-4 text-center text-sm text-mute ${fallbackClassName}`}
      >
        Gambar belum tersedia: {src}
      </span>
    );
  }

  const finalSrc = src ? asset(src) : rest.src;
  return <Image {...rest} src={finalSrc} unoptimized={rest.unoptimized ?? src.endsWith(".svg")} onError={() => setFailed(true)} />;
}
