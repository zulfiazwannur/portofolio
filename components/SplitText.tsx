import type { ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "chars": tiap huruf dibungkus mask (reveal dari bawah). "words": tiap kata terpisah (highlight scrub). */
  by: "chars" | "words";
  id?: string;
};

/**
 * Memecah teks menjadi span untuk animasi, tanpa merusak aksesibilitas:
 * pembaca layar membaca teks utuh dari span sr-only, span animasi disembunyikan (aria-hidden).
 * Markup dibuat di server, jadi tidak ada lompatan layout saat hydrate.
 */
export default function SplitText({ text, as: Tag = "p", className, by, id }: Props) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={wi}>
            {by === "chars" ? (
              <span className="split-mask">
                {Array.from(word).map((ch, ci) => (
                  <span key={ci} data-split-char className="inline-block will-change-transform">
                    {ch}
                  </span>
                ))}
              </span>
            ) : (
              <span data-split-word className="inline-block">
                {word}
              </span>
            )}
            {wi < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
