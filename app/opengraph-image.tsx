import { ImageResponse } from "next/og";
import { site } from "@/content/data";

export const alt = `${site.name}, portofolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Gambar Open Graph dibuat saat build dari data.ts: nama besar di atas hitam, peran di bawahnya.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000",
          color: "#f5f5f7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>{site.name}</div>
        <div style={{ marginTop: 28, fontSize: 34, color: "#86868b" }}>{site.role}</div>
        <div style={{ marginTop: 40, width: 120, height: 8, background: "#1d4e7e" }} />
      </div>
    ),
    size,
  );
}
