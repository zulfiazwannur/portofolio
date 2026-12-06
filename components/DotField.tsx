"use client";

import { useEffect, useRef } from "react";

/**
 * Latar titik untuk bagian gelap (permintaan pemilik: latar tidak flat).
 *
 * - Grid titik bergeser pelan dan ikut bergerak saat halaman digulir (parallax 0.12).
 * - Kursor: titik di sekitarnya membesar, menyala biru almamater, dan terdorong menjauh.
 * - Klik: gelombang melingkar menyebar dari titik klik.
 * - Sesekali satu garis tipis "berjalan" menyusuri baris atau kolom grid.
 *
 * Satu <canvas> fixed di belakang konten. Panel terang menutupinya, jadi efek hanya terlihat di
 * bagian gelap. Prefers-reduced-motion: grid digambar statis tanpa gerak. Berhenti saat tab tersembunyi.
 */

const BASE_ALPHA = 0.14;
const ACCENT = [141, 185, 228] as const; // #8db9e4, varian terang biru almamater
const MAX_RIPPLES = 3;

type Ripple = { x: number; y: number; t0: number };
type Streak = { horizontal: boolean; line: number; t0: number; dur: number; dir: 1 | -1 };

export default function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let gap = 28;
    let raf = 0;
    let running = false;
    let lastStreak = 0;

    // Posisi kursor: target (asli) dan posisi yang dihaluskan supaya efek ikut "mengalir".
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999, strength: 0, target: 0 };
    const ripples: Ripple[] = [];
    const streaks: Streak[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      gap = w < 768 ? 24 : 30;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw(performance.now());
    };

    const draw = (now: number) => {
      const t = now / 1000;
      const still = reduce.matches;
      ctx.clearRect(0, 0, w, h);

      // Geser grid: drift pelan + parallax scroll.
      const ox = still ? 0 : (t * 5) % gap;
      const oy = still ? 0 : ((t * 3 - window.scrollY * 0.12) % gap + gap) % gap;

      mouse.sx += (mouse.x - mouse.sx) * 0.14;
      mouse.sy += (mouse.y - mouse.sy) * 0.14;
      mouse.strength += (mouse.target - mouse.strength) * 0.08;

      const R = w < 768 ? 110 : 160;
      const R2 = R * R;
      const live = ripples.filter((r) => t - r.t0 < 1.6);
      ripples.length = 0;
      ripples.push(...live);

      // Garis berjalan (dua sekaligus maksimal).
      if (!still) {
        if (t - lastStreak > 2.6 && streaks.length < 2) {
          lastStreak = t;
          const horizontal = Math.random() > 0.5;
          const count = Math.floor((horizontal ? h : w) / gap);
          streaks.push({
            horizontal,
            line: 1 + Math.floor(Math.random() * Math.max(1, count - 1)),
            t0: t,
            dur: 3.2 + Math.random() * 1.6,
            dir: Math.random() > 0.5 ? 1 : -1,
          });
        }
        for (let i = streaks.length - 1; i >= 0; i--) {
          const s = streaks[i];
          const p = (t - s.t0) / s.dur;
          if (p >= 1) {
            streaks.splice(i, 1);
            continue;
          }
          const span = s.horizontal ? w : h;
          const len = Math.min(260, span * 0.3);
          const head = (s.dir === 1 ? p : 1 - p) * (span + len) - len / 2;
          const fade = Math.sin(p * Math.PI);
          const pos = s.line * gap + (s.horizontal ? oy : ox);
          const g = s.horizontal
            ? ctx.createLinearGradient(head - len / 2, 0, head + len / 2, 0)
            : ctx.createLinearGradient(0, head - len / 2, 0, head + len / 2);
          const c = `${ACCENT[0]},${ACCENT[1]},${ACCENT[2]}`;
          g.addColorStop(0, `rgba(${c},0)`);
          g.addColorStop(s.dir === 1 ? 0.85 : 0.15, `rgba(${c},${0.55 * fade})`);
          g.addColorStop(1, `rgba(${c},0)`);
          ctx.fillStyle = g;
          if (s.horizontal) ctx.fillRect(head - len / 2, pos - 0.5, len, 1);
          else ctx.fillRect(pos - 0.5, head - len / 2, 1, len);
        }
      }

      for (let y = -gap + oy; y < h + gap; y += gap) {
        for (let x = -gap + ox; x < w + gap; x += gap) {
          let f = 0;
          let px = x;
          let py = y;

          if (!still && mouse.strength > 0.01) {
            const dx = x - mouse.sx;
            const dy = y - mouse.sy;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2) {
              const d = Math.sqrt(d2) || 1;
              const k = 1 - d / R;
              f = k * k * (3 - 2 * k) * mouse.strength; // smoothstep
              px += (dx / d) * f * 12;
              py += (dy / d) * f * 12;
            }
          }

          for (const r of ripples) {
            const age = t - r.t0;
            const radius = age * 520;
            const dx = x - r.x;
            const dy = y - r.y;
            const band = Math.abs(Math.sqrt(dx * dx + dy * dy) - radius);
            if (band < 40) f = Math.max(f, (1 - band / 40) * (1 - age / 1.6));
          }

          if (f < 0.02) {
            ctx.fillStyle = `rgba(245,245,247,${BASE_ALPHA})`;
            ctx.fillRect(px - 0.8, py - 0.8, 1.6, 1.6);
          } else {
            const a = BASE_ALPHA + f * 0.8;
            ctx.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${a})`;
            ctx.beginPath();
            ctx.arc(px, py, 0.9 + f * 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce.matches || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !finePointer.matches) return;
      if (mouse.x < -999) {
        mouse.sx = e.clientX;
        mouse.sy = e.clientY;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.target = e.pointerType === "mouse" ? 1 : 0.7;
    };
    const onLeave = () => (mouse.target = 0);
    const onDown = (e: PointerEvent) => {
      if (reduce.matches) return;
      ripples.push({ x: e.clientX, y: e.clientY, t0: performance.now() / 1000 });
      if (ripples.length > MAX_RIPPLES) ripples.shift();
    };
    const onTouchEnd = () => (mouse.target = 0);
    const onVisibility = () => (document.hidden ? stop() : start());
    const onMotion = () => {
      if (reduce.matches) {
        stop();
        draw(0);
      } else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", onMotion);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("touchend", onTouchEnd);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", onMotion);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 block" />;
}
