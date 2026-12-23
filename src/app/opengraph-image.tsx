import { ImageResponse } from "next/og";
import { pipeline } from "@/content/pipeline";
import { site } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #060d1c 0%, #050a14 55%, #0a1f44 100%)",
          color: "#eef5ff",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 24, color: "#4da6ff" }}>● {site.availability}</div>
          <div style={{ display: "flex", fontSize: 22, color: "#8ea4c4" }}>{site.location}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 82, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 36, color: "#8ea4c4", marginTop: 18 }}>{site.tagline}</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {pipeline.map((s, i) => (
            <div
              key={s}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 12,
                fontSize: 22,
                border: `1.5px solid ${i === pipeline.length - 1 ? "#4da6ff" : "rgba(136,192,255,0.16)"}`,
                background: i === pipeline.length - 1 ? "rgba(29,116,232,0.18)" : "#0c172b",
                color: i === pipeline.length - 1 ? "#4da6ff" : "#8ea4c4",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
