"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Section from "./Section";
import SafeImage from "./SafeImage";
import { getLenis } from "./SmoothScroll";
import { ChevronIcon, CloseIcon } from "./Icons";
import { achievements, intellectualProperty, recognitions } from "@/content/data";
import { gsap, MQ, SCRUB } from "@/lib/gsap";
import { useGsap } from "@/lib/useGsap";

type Category = "Prestasi" | "Pengakuan" | "HKI";
type FileItem = {
  id: string;
  name: string;
  title: string;
  year: string;
  category: Category;
  image: string;
  width: number;
  height: number;
};

const basename = (path: string) => path.split("/").pop() ?? path;

/** Semua sertifikat dari data.ts, dijadikan "file" di dalam folder. */
function buildFiles(): FileItem[] {
  const a: FileItem[] = achievements.map((x, i) => ({
    id: `p-${i}`,
    name: basename(x.certificate),
    title: x.title,
    year: x.year,
    category: "Prestasi",
    image: x.certificate,
    width: 1754,
    height: 1240,
  }));
  const r: FileItem[] = recognitions.map((x, i) => ({
    id: `r-${i}`,
    name: basename(x.image),
    title: x.title,
    year: x.year,
    category: "Pengakuan",
    image: x.image,
    width: 1754,
    height: 1240,
  }));
  const h: FileItem[] = intellectualProperty
    .filter((x) => x.image)
    .map((x, i) => ({
      id: `h-${i}`,
      name: basename(x.image as string),
      title: x.title,
      year: x.year,
      category: "HKI",
      image: x.image as string,
      width: 1240,
      height: 1754,
    }));
  return [...a, ...r, ...h];
}

const SIDEBAR: { key: "Semua" | Category; label: string }[] = [
  { key: "Semua", label: "Semua sertifikat" },
  { key: "Prestasi", label: "Prestasi" },
  { key: "Pengakuan", label: "Pengakuan" },
  { key: "HKI", label: "HKI" },
];

/** Posisi akhir file di dalam folder (persen dari lebar/tinggi folder) dan posisi awal saat "terbang". */
const FLY = [
  { left: 14, top: 8, rot: -8, fx: -340, fy: -260, frot: -24 },
  { left: 30, top: 2, rot: -3, fx: -120, fy: -340, frot: 12 },
  { left: 46, top: 4, rot: 4, fx: 160, fy: -320, frot: -10 },
  { left: 60, top: 9, rot: 9, fx: 360, fy: -240, frot: 22 },
  { left: 22, top: 14, rot: 2, fx: -420, fy: -60, frot: 16 },
  { left: 52, top: 15, rot: -5, fx: 430, fy: -40, frot: -18 },
];

/** Ikon folder bergaya macOS, dibagi dua lapis supaya file bisa "masuk" di antaranya. */
function FolderBack() {
  return (
    <svg viewBox="0 0 300 236" aria-hidden="true" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4aa3ec" />
          <stop offset="1" stopColor="#2f86d6" />
        </linearGradient>
      </defs>
      <path
        d="M18 6h86c7 0 11 2 15 7l9 11c3 4 6 5 11 5h143c10 0 18 8 18 18v171c0 10-8 18-18 18H18c-10 0-18-8-18-18V24C0 14 8 6 18 6z"
        fill="url(#fb)"
      />
    </svg>
  );
}

function FolderFront() {
  return (
    <svg viewBox="0 0 300 236" aria-hidden="true" className="folder-front absolute inset-0 z-[3] size-full">
      <defs>
        <linearGradient id="ff" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0ff" />
          <stop offset="1" stopColor="#5bb2f6" />
        </linearGradient>
      </defs>
      <path d="M0 66c0-10 8-18 18-18h264c10 0 18 8 18 18v152c0 10-8 18-18 18H18c-10 0-18-8-18-18V66z" fill="url(#ff)" />
      <path d="M18 48h264c10 0 18 8 18 18v2c0-10-8-18-18-18H18C8 50 0 58 0 68v-2c0-10 8-18 18-18z" fill="#c4e6ff" opacity="0.9" />
    </svg>
  );
}

export default function Archive() {
  const files = useMemo(buildFiles, []);
  const stageRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const folderRef = useRef<HTMLButtonElement>(null);
  const flying = files.filter((f) => f.category !== "HKI").slice(0, FLY.length);

  // File "terbang" masuk ke folder mengikuti scroll. Posisi CSS = posisi akhir (di dalam folder),
  // jadi tanpa JS atau dengan reduced motion file langsung terlihat di dalam folder.
  useGsap(stageRef, (mm, root) => {
    const build = (k: number) => {
      const els = root.querySelectorAll<HTMLElement>("[data-fly]");
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: root, start: "top 85%", end: "center 55%", scrub: SCRUB },
      });
      els.forEach((el, i) => {
        const f = FLY[i];
        tl.from(el, { x: f.fx * k, y: f.fy * k, rotation: f.frot, scale: 1.25, duration: 1 }, i * 0.12);
      });
      tl.from(root.querySelector("[data-folder-label]"), { opacity: 0, y: 10, duration: 0.4 }, ">-0.2");
    };
    mm.add(MQ.desktop, () => build(1));
    mm.add(MQ.mobile, () => build(0.45));
  });

  const close = useCallback(() => {
    setOpen(false);
    folderRef.current?.focus();
  }, []);

  return (
    <Section
      id="arsip"
      title="Arsip"
      className="py-24 md:py-36"
      aside="Semua sertifikat prestasi, pengakuan, dan HKI tersimpan di satu folder. Klik foldernya untuk membuka."
    >
      <div ref={stageRef} className="folder-stage flex flex-col items-center pt-44 md:pt-[340px]">
        <button
          ref={folderRef}
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="folder rounded-2xl focus-visible:outline-offset-8"
        >
          <span className="sr-only">Buka folder Sertifikat ({files.length} file)</span>
          <FolderBack />
          {flying.map((f, i) => (
            <span
              key={f.id}
              data-fly
              aria-hidden="true"
              className="folder-file z-[2] block w-[36%] overflow-hidden rounded-[4px] border border-black/10 bg-white"
              style={{ left: `${FLY[i].left}%`, top: `${FLY[i].top}%`, rotate: `${FLY[i].rot}deg` }}
            >
              <SafeImage
                src={f.image}
                alt=""
                width={240}
                height={170}
                loading="lazy"
                sizes="120px"
                className="block aspect-[1754/1240] w-full object-cover"
                fallbackClassName="aspect-[1754/1240] w-full text-[0px]"
              />
            </span>
          ))}
          <FolderFront />
        </button>
        <p data-folder-label className="mt-5 text-center">
          <span className="block text-lg font-semibold tracking-tight">Sertifikat</span>
          <span className="block text-sm text-mute">{files.length} file</span>
        </p>
      </div>

      <FinderWindow open={open} onClose={close} files={files} />
    </Section>
  );
}

/* ------------------------------------------------------------------ */

function FinderWindow({ open, onClose, files }: { open: boolean; onClose: () => void; files: FileItem[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [folder, setFolder] = useState<"Semua" | Category>("Semua");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"ikon" | "daftar">("ikon");
  const [selected, setSelected] = useState<string | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [maximized, setMaximized] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return files.filter(
      (f) =>
        (folder === "Semua" || f.category === folder) &&
        (!q || f.name.toLowerCase().includes(q) || f.title.toLowerCase().includes(q)),
    );
  }, [files, folder, query]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      getLenis()?.stop();
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onDialogClose = () => {
      getLenis()?.start();
      setPreview(null);
      onClose();
    };
    // Escape: tutup Quick Look dulu, baru jendela.
    const onCancel = (e: Event) => {
      if (preview !== null) {
        e.preventDefault();
        setPreview(null);
      }
    };
    d.addEventListener("close", onDialogClose);
    d.addEventListener("cancel", onCancel);
    return () => {
      d.removeEventListener("close", onDialogClose);
      d.removeEventListener("cancel", onCancel);
    };
  }, [onClose, preview]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { Semua: files.length };
    files.forEach((f) => (c[f.category] = (c[f.category] ?? 0) + 1));
    return c;
  }, [files]);

  const current = preview !== null ? shown[preview] : null;

  // Saat Quick Look ditutup, fokus kembali ke file yang tadi dibuka.
  const hadPreview = useRef(false);
  useEffect(() => {
    if (preview !== null) {
      hadPreview.current = true;
      return;
    }
    if (!hadPreview.current) return;
    hadPreview.current = false;
    const idx = shown.findIndex((f) => f.id === selected);
    const btns = gridRef.current?.querySelectorAll<HTMLButtonElement>("[data-file]");
    btns?.[Math.max(0, idx)]?.focus();
  }, [preview, selected, shown]);

  // Panah kiri/kanan (dan atas/bawah di tampilan daftar) memindahkan fokus antar file, seperti Finder.
  const onGridKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(gridRef.current?.querySelectorAll<HTMLButtonElement>("[data-file]") ?? []);
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    let next = i;
    const cols =
      view === "ikon" && items.length > 1
        ? Math.max(1, Math.round(gridRef.current!.clientWidth / items[0].getBoundingClientRect().width))
        : 1;
    if (e.key === "ArrowRight") next = i + 1;
    else if (e.key === "ArrowLeft") next = i - 1;
    else if (e.key === "ArrowDown") next = i + cols;
    else if (e.key === "ArrowUp") next = i - cols;
    else return;
    e.preventDefault();
    next = Math.max(0, Math.min(items.length - 1, next));
    items[next]?.focus();
    setSelected(shown[next]?.id ?? null);
  };

  const step = (dir: 1 | -1) =>
    setPreview((p) => (p === null || shown.length === 0 ? p : (p + dir + shown.length) % shown.length));

  return (
    <dialog
      ref={ref}
      data-theme="light"
      aria-label="Finder: Sertifikat"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className={`pub-dialog m-auto overflow-hidden border border-black/10 bg-surface p-0 text-paper ${
        maximized ? "h-[100svh] max-h-none w-screen max-w-none rounded-none" : "h-[min(86svh,720px)] w-[min(94vw,1040px)] rounded-2xl"
      }`}
    >
      {open ? (
        <div className="relative flex h-full flex-col">
          {/* Toolbar */}
          <div className="flex shrink-0 items-center gap-3 border-b border-line bg-ink/60 px-3 py-2 md:gap-5 md:px-4">
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Tutup jendela"
                onClick={() => ref.current?.close()}
                className="group flex size-11 items-center justify-center rounded-full md:size-7"
              >
                <span className="block size-3 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
              </button>
              <button
                type="button"
                aria-label="Minimalkan jendela"
                onClick={() => ref.current?.close()}
                className="hidden size-7 items-center justify-center rounded-full md:flex"
              >
                <span className="block size-3 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
              </button>
              <button
                type="button"
                aria-label={maximized ? "Kecilkan jendela" : "Perbesar jendela"}
                aria-pressed={maximized}
                onClick={() => setMaximized((m) => !m)}
                className="hidden size-7 items-center justify-center rounded-full md:flex"
              >
                <span className="block size-3 rounded-full bg-[#28c840] ring-1 ring-black/10" />
              </button>
            </div>
            <p className="min-w-0 flex-1 truncate text-sm font-semibold md:flex-none">
              {folder === "Semua" ? "Sertifikat" : folder}
            </p>
            <div className="ml-auto flex items-center gap-2">
              <div role="group" aria-label="Tampilan" className="hidden rounded-lg border border-line p-0.5 sm:flex">
                {(["ikon", "daftar"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                    className={`min-h-8 rounded-md px-3 text-xs font-medium capitalize transition-colors ${
                      view === v ? "bg-paper text-ink" : "text-mute hover:text-paper"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <label className="sr-only" htmlFor="finder-cari">
                Cari file
              </label>
              <input
                id="finder-cari"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPreview(null);
                }}
                placeholder="Cari"
                className="h-9 w-32 rounded-lg border border-line bg-surface px-3 text-sm text-paper placeholder:text-mute focus-visible:outline-2 md:w-48"
              />
            </div>
          </div>

          {/* Tab kategori untuk layar kecil (pengganti sidebar) */}
          <div className="flex shrink-0 gap-2 overflow-x-auto border-b border-line px-3 py-2 md:hidden">
            {SIDEBAR.map((s) => (
              <button
                key={s.key}
                type="button"
                aria-pressed={folder === s.key}
                onClick={() => {
                  setFolder(s.key);
                  setPreview(null);
                }}
                className={`min-h-9 shrink-0 rounded-full px-4 text-sm ${
                  folder === s.key ? "bg-accent text-white" : "border border-line text-paper"
                }`}
              >
                {s.key === "Semua" ? "Semua" : s.label} ({counts[s.key] ?? 0})
              </button>
            ))}
          </div>

          <div className="flex min-h-0 flex-1">
            {/* Sidebar */}
            <nav aria-label="Folder" className="hidden w-52 shrink-0 border-r border-line bg-ink/60 p-3 md:block">
              <p className="px-2 pb-2 pt-1 text-xs font-semibold text-mute">Favorit</p>
              <ul className="flex flex-col gap-0.5">
                {SIDEBAR.map((s) => (
                  <li key={s.key}>
                    <button
                      type="button"
                      aria-current={folder === s.key ? "true" : undefined}
                      onClick={() => {
                        setFolder(s.key);
                        setPreview(null);
                      }}
                      className={`flex min-h-9 w-full items-center justify-between rounded-md px-2 text-left text-sm transition-colors ${
                        folder === s.key ? "bg-black/[0.07] font-medium" : "hover:bg-black/[0.04]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <svg viewBox="0 0 20 16" aria-hidden="true" className="h-3.5 w-4 text-[#2f86d6]">
                          <path
                            d="M1 3a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                        </svg>
                        {s.label}
                      </span>
                      <span className="text-xs tabular-nums text-mute">{counts[s.key] ?? 0}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Isi folder */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div
                ref={gridRef}
                onKeyDown={onGridKey}
                data-lenis-prevent
                className="min-h-0 flex-1 overflow-y-auto p-3 md:p-5"
              >
                {shown.length === 0 ? (
                  <p className="p-6 text-center text-sm text-mute">Tidak ada file yang cocok dengan “{query}”.</p>
                ) : view === "ikon" ? (
                  <ul className="finder-grid">
                    {shown.map((f, i) => (
                      <li key={f.id}>
                        <button
                          type="button"
                          data-file
                          onClick={() => {
                            setSelected(f.id);
                            setPreview(i);
                          }}
                          onFocus={() => setSelected(f.id)}
                          className="group flex w-full flex-col items-center gap-2 rounded-lg p-2 focus-visible:outline-offset-0"
                        >
                          <span
                            className={`flex aspect-square w-full items-center justify-center rounded-lg p-2 transition-colors ${
                              selected === f.id ? "bg-black/[0.07]" : "group-hover:bg-black/[0.04]"
                            }`}
                          >
                            <SafeImage
                              src={f.image}
                              alt=""
                              width={f.width > f.height ? 200 : 140}
                              height={f.width > f.height ? 141 : 198}
                              loading="lazy"
                              sizes="120px"
                              className={`border border-black/10 bg-white object-contain ${
                                f.width > f.height ? "aspect-[1754/1240] h-auto w-full" : "aspect-[1240/1754] h-full w-auto"
                              }`}
                              fallbackClassName="size-full rounded text-[10px] leading-tight"
                            />
                          </span>
                          <span
                            className={`line-clamp-2 max-w-full break-all rounded px-1.5 text-center text-xs leading-snug ${
                              selected === f.id ? "bg-accent text-white" : ""
                            }`}
                          >
                            {f.name}
                          </span>
                          <span className="sr-only">
                            , {f.title}, {f.category} {f.year}. Buka pratinjau.
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div role="table" aria-label="Daftar file" className="text-sm">
                    <div role="row" className="grid grid-cols-[1fr_7rem_4rem] gap-3 border-b border-line px-2 pb-2 text-xs font-medium text-mute">
                      <span role="columnheader">Nama</span>
                      <span role="columnheader">Kategori</span>
                      <span role="columnheader">Tahun</span>
                    </div>
                    {shown.map((f, i) => (
                      <div role="row" key={f.id}>
                        <button
                          type="button"
                          data-file
                          onClick={() => {
                            setSelected(f.id);
                            setPreview(i);
                          }}
                          onFocus={() => setSelected(f.id)}
                          className={`grid min-h-10 w-full grid-cols-[1fr_7rem_4rem] items-center gap-3 rounded-md px-2 text-left ${
                            selected === f.id ? "bg-accent text-white" : i % 2 ? "bg-black/[0.025]" : ""
                          }`}
                        >
                          <span role="cell" className="truncate">
                            {f.name}
                            <span className="sr-only">, {f.title}</span>
                          </span>
                          <span role="cell" className={selected === f.id ? "" : "text-mute"}>
                            {f.category}
                          </span>
                          <span role="cell" className={`tabular-nums ${selected === f.id ? "" : "text-mute"}`}>
                            {f.year}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <p className="shrink-0 border-t border-line px-4 py-2 text-center text-xs text-mute">
                {shown.length} file
                {selected && shown.some((f) => f.id === selected)
                  ? `, 1 dipilih: ${shown.find((f) => f.id === selected)?.title}`
                  : ""}
              </p>
            </div>
          </div>

          {/* Quick Look */}
          {current ? (
            <div
              role="group"
              aria-label={`Pratinjau ${current.name}`}
              className="absolute inset-0 z-10 flex flex-col bg-surface"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") step(1);
                if (e.key === "ArrowLeft") step(-1);
              }}
            >
              <div className="flex shrink-0 items-center gap-2 border-b border-line px-3 py-2">
                <button
                  type="button"
                  aria-label="Tutup pratinjau"
                  autoFocus
                  onClick={() => setPreview(null)}
                  className="flex size-11 items-center justify-center rounded-full hover:bg-black/[0.05]"
                >
                  <CloseIcon />
                </button>
                <div className="min-w-0 flex-1 text-center">
                  <p className="truncate text-sm font-semibold">{current.name}</p>
                  <p className="truncate text-xs text-mute">
                    {current.title}, {current.year}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="File sebelumnya"
                  onClick={() => step(-1)}
                  disabled={shown.length < 2}
                  className="flex size-11 items-center justify-center rounded-full hover:bg-black/[0.05] disabled:opacity-40"
                >
                  <ChevronIcon dir="left" />
                </button>
                <button
                  type="button"
                  aria-label="File berikutnya"
                  onClick={() => step(1)}
                  disabled={shown.length < 2}
                  className="flex size-11 items-center justify-center rounded-full hover:bg-black/[0.05] disabled:opacity-40"
                >
                  <ChevronIcon dir="right" />
                </button>
              </div>
              <div
                data-lenis-prevent
                className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-ink p-4 md:p-8"
              >
                <SafeImage
                  key={current.id}
                  src={current.image}
                  alt={`Sertifikat: ${current.title}`}
                  width={current.width}
                  height={current.height}
                  sizes="(min-width: 1040px) 1000px, 94vw"
                  className="max-h-full w-auto max-w-full border border-black/10 bg-white object-contain"
                  fallbackClassName="aspect-[4/3] w-full max-w-xl rounded-xl"
                />
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </dialog>
  );
}
