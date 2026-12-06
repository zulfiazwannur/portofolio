"use client";

import { useState, type CSSProperties } from "react";
import Section from "./Section";
import SafeImage from "./SafeImage";
import { skills, type Skill } from "@/content/data";

function Chip({ skill }: { skill: Skill }) {
  return (
    <span className="mr-3 inline-flex h-16 shrink-0 items-center gap-3 rounded-2xl border border-line bg-surface px-5 md:h-20 md:px-6">
      {skill.logo ? (
        <SafeImage
          src={skill.logo}
          alt=""
          width={40}
          height={40}
          loading="eager"
          className="size-8 object-contain md:size-10"
          fallbackClassName="size-8 rounded-md text-[0px] md:size-10"
        />
      ) : null}
      <span className="whitespace-nowrap text-lg font-medium tracking-tight md:text-xl">{skill.name}</span>
    </span>
  );
}

export default function Skills() {
  const [paused, setPaused] = useState(false);

  return (
    <Section
      id="keahlian"
      title="Keahlian"
      className="pb-24 pt-16 md:pb-36 md:pt-24"
      aside={
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
          className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink active:opacity-80"
        >
          {paused ? "Jalankan animasi" : "Jeda animasi"}
        </button>
      }
    >
      <div data-paused={paused} className="mt-12 flex flex-col gap-10 md:mt-16">
        {skills.map((g, gi) => (
          <div key={g.group}>
            <h3 className="text-sm font-medium text-mute">{g.group}</h3>
            <div
              className="marquee -mx-5 mt-4 md:-mx-8"
              data-dir={g.direction}
              style={{ "--marquee-dur": `${28 + gi * 6}s` } as CSSProperties}
            >
              <ul className="marquee-track px-5 md:px-8">
                {/* Isi diulang dua kali agar putarannya mulus; salinan kedua disembunyikan dari pembaca layar. */}
                {[0, 1].map((copy) =>
                  [0, 1].map((rep) =>
                    g.items.map((skill, i) => (
                      <li
                        key={`${copy}-${rep}-${i}`}
                        className={copy === 1 || rep === 1 ? "marquee-dup" : undefined}
                        aria-hidden={copy === 1 || rep === 1 ? true : undefined}
                      >
                        <Chip skill={skill} />
                      </li>
                    )),
                  ),
                )}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
