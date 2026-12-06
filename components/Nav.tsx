"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis } from "./SmoothScroll";

export type NavItem = { id: string; label: string };

export default function Nav({ brand, items }: { brand: string; items: NavItem[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Transparan di atas hero, blur setelah scroll. Sembunyi saat scroll turun, muncul saat scroll naik.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // Tema navbar mengikuti bagian yang sedang berada di bawahnya.
        const probe = document.elementsFromPoint(window.innerWidth / 2, 32);
        const under = probe.find((el) => !headerRef.current?.contains(el))?.closest("[data-theme]");
        setTheme(under?.getAttribute("data-theme") === "light" ? "light" : "dark");
        const focusInside = headerRef.current?.contains(document.activeElement) ?? false;
        if (y < 120 || focusInside) {
          setHidden(false);
          lastY = y;
        } else if (Math.abs(y - lastY) > 8) {
          setHidden(y > lastY);
          lastY = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Menu mobile: Escape menutup dan mengembalikan fokus ke tombol; scroll halaman dikunci selama terbuka.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      lenis?.start();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      ref={headerRef}
      data-theme={open ? "dark" : theme}
      onFocus={() => setHidden(false)}
      className={[
        "fixed inset-x-0 top-0 z-50 text-paper transition-[transform,background-color,border-color,color] duration-500 ease-out-expo",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
        solid
          ? "border-b border-line bg-ink/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <nav aria-label="Navigasi utama" className="px-5 md:px-8">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between">
        <a
          href="#top"
          className="-ml-2 flex min-h-11 items-center rounded-md px-2 text-[15px] font-semibold tracking-tight transition-opacity duration-300 hover:opacity-70 active:opacity-50"
        >
          {brand}
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="flex min-h-11 items-center rounded-md px-2.5 text-sm text-paper decoration-1 underline-offset-[6px] hover:underline active:opacity-70"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 flex size-11 items-center justify-center rounded-md transition-opacity duration-300 hover:opacity-70 active:opacity-50 xl:hidden"
        >
          <span aria-hidden="true" className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-px w-5 bg-paper transition-transform duration-500 ease-out-expo ${
                open ? "top-1.5 rotate-45" : "top-0.5"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-5 bg-paper transition-transform duration-500 ease-out-expo ${
                open ? "top-1.5 -rotate-45" : "top-2.5"
              }`}
            />
          </span>
        </button>
        </div>
      </nav>

      <div
        id="menu-mobile"
        hidden={!open}
        className="h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-ink px-5 pb-10 pt-6 xl:hidden"
        data-lenis-prevent
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.id} className="border-b border-line">
              <a
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center rounded-md text-3xl font-semibold tracking-tight transition-opacity duration-300 hover:opacity-70 active:opacity-50"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
