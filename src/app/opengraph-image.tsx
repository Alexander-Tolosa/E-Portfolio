import { ImageResponse } from "next/og";
import { content } from "@/data/content";
import { SITE_URL } from "@/lib/site";

export const alt = "Alexander Tolosa's portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#030712",
          color: "#f3f4f6",
        }}
      >
        <div style={{ width: 96, height: 8, background: "#fbbf24", marginBottom: 48 }} />
        <div style={{ fontSize: 84, letterSpacing: "-0.03em" }}>{content.personalInfo.name}</div>
        <div style={{ fontSize: 40, color: "#9ca3af", marginTop: 16 }}>
          {content.personalInfo.title}
        </div>
        <div style={{ fontSize: 28, color: "#9ca3af", marginTop: 72 }}>
          {SITE_URL.replace("https://", "")}
        </div>
      </div>
    ),
    size
  );
}
