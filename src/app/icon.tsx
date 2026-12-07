import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          border: "2px solid #D1B27B",
          color: "#E6D3A8",
          fontSize: 28,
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
