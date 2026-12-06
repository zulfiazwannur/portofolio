"use client";

import { gsap, EASE, SCRUB } from "./gsap";

type Targets = gsap.TweenTarget;

/**
 * Helper 1: reveal (fade + naik 40px) saat masuk viewport.
 * Hanya opacity dan transform. Elemen tetap bisa difokus keyboard selama tersembunyi,
 * dan fokus akan menggulir elemen ke viewport sehingga reveal terpicu.
 */
export function reveal(
  targets: Targets,
  {
    trigger,
    stagger = 0,
    y = 40,
    start = "top 85%",
    duration = 0.9,
  }: { trigger: Element; stagger?: number; y?: number; start?: string; duration?: number },
) {
  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    ease: EASE.reveal,
    stagger,
    scrollTrigger: { trigger, start, once: true },
  });
}

/** Helper 2: scale yang mengikuti scroll (scrub). */
export function scaleOnScroll(
  target: Targets,
  {
    trigger,
    from = 0.9,
    to = 1,
    start = "top bottom",
    end = "top 40%",
    opacityFrom,
  }: {
    trigger: Element;
    from?: number;
    to?: number;
    start?: string;
    end?: string;
    opacityFrom?: number;
  },
) {
  const fromVars: gsap.TweenVars = { scale: from };
  const toVars: gsap.TweenVars = {
    scale: to,
    ease: "none",
    scrollTrigger: { trigger, start, end, scrub: SCRUB },
  };
  if (opacityFrom !== undefined) {
    fromVars.opacity = opacityFrom;
    toVars.opacity = 1;
  }
  return gsap.fromTo(target, fromVars, toVars);
}

/**
 * Helper 3: text-split reveal. Bekerja di atas markup dari komponen <SplitText>.
 * - mode "chars": huruf naik dari bawah garis mask (untuk intro).
 * - mode "scrub": kata menyala dari redup ke penuh mengikuti scroll.
 */
export function splitReveal(
  root: Element,
  mode: "chars" | "scrub",
  opts: { delay?: number; duration?: number; totalStagger?: number; start?: string; end?: string } = {},
) {
  if (mode === "chars") {
    const chars = root.querySelectorAll("[data-split-char]");
    const total = opts.totalStagger ?? 0.4;
    return gsap.from(chars, {
      yPercent: 110,
      duration: opts.duration ?? 0.9,
      delay: opts.delay ?? 0,
      ease: EASE.enter,
      stagger: chars.length > 1 ? total / (chars.length - 1) : 0,
    });
  }

  const words = root.querySelectorAll("[data-split-word]");
  return gsap.fromTo(
    words,
    { opacity: 0.45 },
    {
      opacity: 1,
      ease: "none",
      stagger: 0.1,
      scrollTrigger: {
        trigger: root,
        start: opts.start ?? "top 75%",
        end: opts.end ?? "bottom 45%",
        scrub: SCRUB,
      },
    },
  );
}
