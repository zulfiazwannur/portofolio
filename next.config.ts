import type { NextConfig } from "next";

// STATIC_EXPORT=1     -> hasil build berupa HTML statis di folder out/ (untuk Apache/MAMP).
//                        Optimasi gambar next/image tidak tersedia di mode ini.
// NEXT_PUBLIC_BASE_PATH -> subfolder tempat situs dipasang, misal "/portfolio" untuk htdocs/portfolio.
const isExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  images: {
    unoptimized: isExport,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
