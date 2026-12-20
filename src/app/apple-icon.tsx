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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#090b0d",
          borderRadius: 38,
        }}
      >
        <svg width="132" height="132" viewBox="0 0 48 48" fill="none">
          <path d="M3 26H11L16 14L22 34L27 26H30L36 33L45 17" stroke="#a4e5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
