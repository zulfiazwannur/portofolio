import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import DotField from "@/components/DotField";
import { site } from "@/content/data";
import "./globals.css";

// Inter Tight: spasi huruf bawaannya sudah rapat, cocok untuk heading 9rem tanpa tracking manual,
// dan tetap terbaca di ukuran body kecil. next/font menyimpan font secara lokal dan mem-preload-nya.
const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} | Portofolio`,
  description: site.description,
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: `${site.name} | Portofolio`,
    description: site.description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Portofolio`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={interTight.variable} suppressHydrationWarning>
      <head>
        {/* Menandai JS aktif sebelum paint pertama, supaya hero tidak berkedip sebelum animasi masuk. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="bg-ink text-paper antialiased">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-paper focus:px-4 focus:py-3 focus:text-ink"
        >
          Lewati ke konten utama
        </a>
        <SmoothScroll />
        <DotField />
        {children}
      </body>
    </html>
  );
}
