/** Teks dianggap belum diisi jika masih memuat penanda placeholder "[ISI" atau "[NAMA". */
export function isPlaceholder(value: string): boolean {
  return /\[(ISI|NAMA|JURUSAN)/.test(value);
}

/** Hanya URL http(s) asli yang boleh menjadi link. */
export function isRealUrl(value: string): boolean {
  if (isPlaceholder(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function isRealEmail(value: string): boolean {
  return !isPlaceholder(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Inisial untuk favicon dan Open Graph, misal "Andi Pratama" menjadi "AP". */
export function initials(name: string): string {
  const clean = name.replace(/[\[\]]/g, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}
