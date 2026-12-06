import SafeImage from "./SafeImage";
import type { Logo } from "@/content/data";

/** Baris logo institusi kolaborator. Grayscale, menjadi berwarna saat hover. */
export default function LogoRow({ logos, label = "Kolaborator" }: { logos: Logo[]; label?: string }) {
  if (logos.length === 0) return null;
  return (
    <div>
      <p className="text-sm text-mute">{label}</p>
      <ul className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4">
        {logos.map((logo, i) => (
          <li key={`${logo.src}-${i}`}>
            <SafeImage
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              loading="lazy"
              className="h-10 w-auto opacity-70 grayscale transition-[filter,opacity] duration-500 hover:opacity-100 hover:grayscale-0 md:h-12"
              fallbackClassName="h-10 rounded-md md:h-12"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
