"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

/**
 * State bersama untuk carousel (busur prestasi, tumpukan kartu galeri/HKI):
 * - geser dengan drag mouse / swipe jari (sentuhan vertikal tetap menggulir halaman)
 * - tombol panah kiri/kanan, Home, End saat area carousel difokus
 * - membedakan klik dari drag, supaya drag tidak ikut membuka popup
 */
export function useCarousel(count: number, start = 0) {
  const [active, setActive] = useState(start);
  const activeRef = useRef(start);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const draggedAt = useRef(0);

  const go = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(count - 1, i));
      activeRef.current = next;
      setActive(next);
    },
    [count],
  );

  useEffect(() => {
    const move = (e: globalThis.PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > 56) {
        go(activeRef.current + (dx < 0 ? 1 : -1));
        d.x = e.clientX;
        d.moved = true;
      }
    };
    const up = () => {
      if (drag.current?.moved) draggedAt.current = Date.now();
      drag.current = null;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [go]);

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { x: e.clientX, moved: false };
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowRight: activeRef.current + 1,
      ArrowLeft: activeRef.current - 1,
      Home: 0,
      End: count - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
    }
  };

  /** true jika pointer baru saja dipakai untuk drag (abaikan klik yang menyusul). */
  const wasDragged = () => Date.now() - draggedAt.current < 250;

  return { active, go, onPointerDown, onKeyDown, wasDragged };
}
