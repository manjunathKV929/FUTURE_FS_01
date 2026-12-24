import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`;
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
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#faf9f6",
          color: "#14171a",
          padding: "72px 80px",
          border: "1px solid #e4e2dc",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 24,
            fontWeight: 600,
            color: "#163a5f",
          }}
        >
          <span>{SITE_CONFIG.brand}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 500,
              color: "#163a5f",
            }}
          >
            {SITE_CONFIG.title}
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#4a5565",
              maxWidth: "880px",
            }}
          >
            {SITE_CONFIG.heroSummary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e4e2dc",
            paddingTop: "24px",
            fontSize: 20,
            color: "#5f6b7a",
          }}
        >
          <span>Full Stack Engineering &bull; React &bull; Next.js &bull; TypeScript</span>
          <span>codewithmanjunath-mkv-cwm.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
