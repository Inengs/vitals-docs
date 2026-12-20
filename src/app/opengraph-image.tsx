import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "88px",
          background: "#090b0d",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="76" height="76" viewBox="0 0 48 48" fill="none">
            <path d="M3 26H11L16 14L22 34L27 26H30L36 33L45 17" stroke="#a4e5e9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-2px" }}>vitals</span>
        </div>
        <div style={{ marginTop: 42, fontSize: 42, lineHeight: 1.25, color: "#c4c9ce" }}>
          Your development environment, verified.
        </div>
      </div>
    ),
    size,
  );
}
