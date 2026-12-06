"use client";

import { useRef, useState } from "react";
import { contact, profileLinks } from "@/content/data";
import { gsap, MQ, SCRUB } from "@/lib/gsap";
import { scaleOnScroll } from "@/lib/animations";
import { isRealEmail, isRealUrl } from "@/lib/content";
import { useGsap } from "@/lib/useGsap";

type CopyState = "idle" | "copied" | "failed";

/**
 * Satu-satunya tempat email dan profil akademik (ORCID, Google Scholar, ResearchGate, LinkedIn, GitHub).
 * Tautan yang masih placeholder tidak ditampilkan.
 */
export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [copy, setCopy] = useState<CopyState>("idle");
  const emailOk = isRealEmail(contact.email);
  const links = [...profileLinks, { label: "GitHub", url: contact.github }].filter((l) => isRealUrl(l.url));

  useGsap(ref, (mm, root) => {
    mm.add(MQ.motion, () => {
      // Heading zoom-in halus saat bagian ini masuk; cahaya biru naik mengikuti scroll.
      const heading = root.querySelector("h2");
      if (heading) scaleOnScroll(heading, { trigger: root, from: 0.8, to: 1, start: "top bottom", end: "top 25%", opacityFrom: 0.2 });
      const glow = root.querySelector("[data-contact-glow]");
      if (glow)
        gsap.fromTo(
          glow,
          { yPercent: 30, opacity: 0.4 },
          { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: SCRUB } },
        );
    });
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
    window.setTimeout(() => setCopy("idle"), 2500);
  };

  return (
    <section
      ref={ref}
      id="kontak"
      data-theme="dark"
      aria-labelledby="kontak-judul"
      className="relative scroll-mt-16 overflow-clip px-5 pb-28 pt-36 md:px-8 md:pb-40 md:pt-52"
    >
      <div
        data-contact-glow
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[45vmax] left-1/2 size-[100vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(29_78_126/0.4),rgb(29_78_126/0.12)_55%,transparent)]"
      />
      <div className="relative mx-auto flex max-w-[960px] flex-col items-center text-center">
        <h2 id="kontak-judul" className="origin-bottom text-heading font-semibold text-balance">
          {contact.closing}
        </h2>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-mute md:mt-8 md:text-2xl md:leading-snug">
          {contact.invite}
        </p>

        {emailOk ? (
          <>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 md:mt-12">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-base font-medium text-white transition-colors duration-300 hover:bg-accent-hover active:bg-accent"
              >
                Kirim email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-12 items-center rounded-full border border-line-strong px-7 text-base font-medium transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink active:opacity-80"
              >
                {copy === "copied" ? "Email tersalin" : "Salin email"}
              </button>
            </div>
            <p className="mt-5 break-all text-sm text-mute">{contact.email}</p>
            <p role="status" aria-live="polite" className="mt-1 min-h-5 text-sm text-accent-text">
              {copy === "copied" ? "Tersalin ke clipboard." : null}
              {copy === "failed" ? `Tidak bisa menyalin otomatis. Salin manual: ${contact.email}` : null}
            </p>
          </>
        ) : null}

        {links.length > 0 ? (
          <nav aria-label="Profil akademik dan profesional" className="mt-14 md:mt-20">
            <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-md px-3 text-base font-medium text-accent-text underline-offset-4 hover:underline"
                  >
                    {l.label}
                    <span className="sr-only"> (membuka tab baru)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
