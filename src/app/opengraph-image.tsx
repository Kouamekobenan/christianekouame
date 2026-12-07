import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.brandName} — ${siteConfig.baseline}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #14263B 0%, #0C1725 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          border: "12px solid #1A2E46",
          color: "#F4F1EA",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              border: "2px solid #D1B27B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Georgia, serif",
              fontSize: 34,
              color: "#E6D3A8",
              letterSpacing: "0.08em",
            }}
          >
            CK
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.28em",
              color: "#D1B27B",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.regionsLabel}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.26em",
              color: "#D1B27B",
              textTransform: "uppercase",
            }}
          >
            INTERNATIONAL PAYROLL & COMPENSATION CONSULTANT
          </div>
          <div
            style={{
              fontSize: 64,
              fontFamily: "Georgia, serif",
              lineHeight: 1.08,
              color: "#F4F1EA",
            }}
          >
            {siteConfig.brandName}
          </div>
          <div
            style={{
              fontSize: 28,
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              color: "#E6D3A8",
            }}
          >
            {siteConfig.baseline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(209, 178, 123, 0.35)",
            paddingTop: 24,
            fontSize: 15,
            letterSpacing: "0.18em",
            color: "#AFC1D4",
          }}
        >
          <span>PAYROLL STRATEGY • COMPENSATION ADVISORY • PAYROLL AUDIT</span>
          <span style={{ color: "#D1B27B" }}>{siteConfig.domain}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
