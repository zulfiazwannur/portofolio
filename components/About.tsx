"use client";

import { useRef } from "react";
import Section from "./Section";
import SplitText from "./SplitText";
import { about, education } from "@/content/data";
import { MQ } from "@/lib/gsap";
import { reveal, splitReveal } from "@/lib/animations";
import { useGsap } from "@/lib/useGsap";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useGsap(ref, (mm, root) => {
    mm.add(MQ.motion, () => {
      const para = root.querySelector("[data-about-text]");
      if (para) splitReveal(para, "scrub");
      root.querySelectorAll("[data-edu]").forEach((el) => reveal(el, { trigger: el }));
    });
  });

  return (
    <Section id="tentang" title="Tentang" className="pb-24 pt-28 md:pb-36 md:pt-40">
      <div ref={ref}>
        <div data-about-text className="mt-12 md:mt-20">
          <SplitText by="words" text={about} className="max-w-[26ch] text-lead font-medium" />
        </div>

        <div className="mt-16 md:mt-24">
          <h3 className="text-sm font-medium text-mute">Pendidikan</h3>
          <ol className="mt-4 border-t border-line">
            {education.map((e) => (
              <li
                key={e.school}
                data-edu
                className="grid gap-2 border-b border-line py-7 md:grid-cols-[1fr_auto] md:gap-10 md:py-9"
              >
                <div>
                  <p className="text-2xl font-semibold tracking-tight md:text-4xl">{e.school}</p>
                  <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-mute">{e.program}</p>
                </div>
                <div className="flex flex-col gap-1 md:items-end md:text-right">
                  <p className="text-base font-medium text-accent-text">{e.score}</p>
                  <p className="text-sm text-mute">
                    {e.period}, {e.place}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
