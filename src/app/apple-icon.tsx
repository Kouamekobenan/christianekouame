import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#14263B",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "6px solid #D1B27B",
          color: "#E6D3A8",
          fontSize: 78,
          fontFamily: "Georgia, serif",
          letterSpacing: "0.08em",
        }}
      >
        CK
      </div>
    ),
    { ...size }
  );
}
