/** Menambahkan basePath ke path aset di /public (next/image tidak melakukannya otomatis). */
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return path.startsWith("/") ? `${base}${path}` : path;
}
