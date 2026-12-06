import type { NavItem } from "./Nav";
import { site } from "@/content/data";

/** Footer kecil bergaya halaman Apple: navigasi ringkas dan baris hak cipta. */
export default function Footer({ items }: { items: NavItem[] }) {
  return (
    <footer data-theme="dark" className="relative z-[1] px-5 pb-8 md:px-8">
      <div className="mx-auto max-w-[1200px] border-t border-line pt-6 text-xs text-mute">
        <nav aria-label="Navigasi footer">
          <ul className="flex flex-wrap gap-x-1 gap-y-0">
            {items.map((item, i) => (
              <li key={item.id} className="flex items-center">
                <a
                  href={`#${item.id}`}
                  className="inline-flex min-h-11 items-center rounded-sm px-2 transition-colors duration-300 hover:text-paper active:text-paper"
                >
                  {item.label}
                </a>
                {i < items.length - 1 ? (
                  <span aria-hidden="true" className="text-line-strong">
                    |
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-3 flex flex-col gap-1 border-t border-line pt-4 md:flex-row md:items-center md:justify-between">
          <p className="px-2">
            Hak cipta © {new Date().getFullYear()} {site.name}. {site.city}.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center self-start rounded-md px-2 transition-colors duration-300 hover:text-paper active:text-paper"
          >
            Kembali ke atas
          </a>
        </div>
      </div>
    </footer>
  );
}
