import { ImageResponse } from "next/og";
import { initials, isPlaceholder } from "@/lib/content";
import { site } from "@/content/data";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon sederhana: inisial nama di atas biru almamater. Selama nama masih placeholder, tampil "[ ]".
export default function Icon() {
  const label = isPlaceholder(site.name) ? "[ ]" : initials(site.name);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#1d4e7e",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 30,
          fontWeight: 700,
          borderRadius: 14,
        }}
      >
        {label}
      </div>
    ),
    size,
  );
}
