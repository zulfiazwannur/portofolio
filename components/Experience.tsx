"use client";

import { useRef } from "react";
import Section from "./Section";
import SafeImage from "./SafeImage";
import { experiences } from "@/content/data";
import { gsap, MQ, SCRUB } from "@/lib/gsap";
import { reveal } from "@/lib/animations";
import { useGsap } from "@/lib/useGsap";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, (mm, root) => {
    const q = gsap.utils.selector(root);
    mm.add(MQ.motion, () => {
      // Garis progres terisi sesuai scroll; tiap item fade + naik saat masuk.
      gsap.fromTo(
        q("[data-progress]"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: SCRUB } },
      );
      q("[data-exp-item]").forEach((item) => reveal(item, { trigger: item }));
    });
  });

  return (
    <Section id="pengalaman" title="Pengalaman & Organisasi" glow="left" className="py-28 md:py-40">
      <div ref={ref} className="relative mt-14 md:mt-24">
        <div aria-hidden="true" className="absolute bottom-0 left-[23px] top-6 w-0.5 bg-line">
          <div data-progress className="h-full w-full origin-top bg-accent-line" />
        </div>
        <ol className="flex flex-col gap-12 md:gap-16">
          {experiences.map((x, i) => (
            <li key={i} data-exp-item className="relative grid grid-cols-[48px_1fr] gap-5 md:grid-cols-[48px_200px_1fr] md:gap-8">
              <div className="relative z-10 size-12 overflow-hidden rounded-xl border border-line bg-white">
                {x.logo ? (
                  <SafeImage
                    src={x.logo.src}
                    alt={`Logo ${x.logo.name}`}
                    width={x.logo.width}
                    height={x.logo.height}
                    loading="lazy"
                    className="size-full object-contain p-1"
                    fallbackClassName="size-full text-[0px]"
                  />
                ) : null}
              </div>
              <p className="col-start-2 pt-0.5 text-sm text-mute md:col-start-2 md:pt-3 md:text-base">{x.period}</p>
              <div className="col-start-2 md:col-start-3 md:row-start-1">
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{x.role}</h3>
                <p className="mt-1 text-base font-medium text-paper md:text-lg">
                  {x.organization}
                  <span className="text-mute">, {x.place}</span>
                </p>
                <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-mute">{x.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
