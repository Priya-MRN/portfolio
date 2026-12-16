import { ImageResponse } from "next/og";
import { highlights, person } from "@/content/profile";

// Served as /og.png. A route handler (rather than opengraph-image.tsx) keeps the
// .png extension in the static export, so static hosts send the right content type.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0a0b",
          color: "#ededee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#a1a1a9" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              border: "2px solid #34343a",
              borderRadius: 10,
              color: "#5fd3b8",
              fontSize: 22,
            }}
          >
            {person.initials}
          </div>
          {person.designation}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{person.name}</div>
          <div style={{ fontSize: 34, color: "#a1a1a9", lineHeight: 1.3, maxWidth: 980 }}>{person.headline}</div>
        </div>
        <div style={{ display: "flex", gap: 56, borderTop: "2px solid #232327", paddingTop: 28 }}>
          {highlights.map((h) => (
            <div key={h.label} style={{ display: "flex", flexDirection: "column", gap: 6, maxWidth: 320 }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: "#5fd3b8" }}>{h.value}</div>
              <div style={{ fontSize: 20, color: "#a1a1a9" }}>{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
