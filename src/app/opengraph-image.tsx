import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0f1c",
          padding: "72px",
          color: "#f8fafc",
          border: "1px solid #1e293b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            color: "#60a5fa",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              border: "1px solid rgba(59,130,246,0.4)",
              backgroundColor: "rgba(59,130,246,0.12)",
              fontWeight: 700,
            }}
          >
            AJ
          </span>
          <span>{siteConfig.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: "36px", fontWeight: 500, color: "#60a5fa" }}>
            {siteConfig.title}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#94a3b8",
              maxWidth: "920px",
              lineHeight: 1.45,
            }}
          >
            {siteConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#64748b",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
          }}
        >
          <span>React · Next.js · TypeScript · Node.js · Python</span>
          <span>{siteConfig.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
