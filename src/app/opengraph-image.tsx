import { ImageResponse } from "next/og";
export const runtime = "nodejs";
export const alt = "RM Dental Care — Your smile deserves exceptional care";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#d8effc",
        color: "#193749",
      }}
    >
      <div style={{ fontSize: 20, letterSpacing: 5, marginBottom: 60 }}>
        RM DENTAL CARE
      </div>
      <div style={{ fontSize: 72, fontFamily: "serif", maxWidth: 900 }}>
        Your smile deserves
      </div>
      <div
        style={{
          fontSize: 72,
          fontFamily: "serif",
          color: "#185a82",
          fontStyle: "italic",
        }}
      >
        exceptional care.
      </div>
      <div
        style={{
          fontSize: 20,
          marginTop: 55,
          background: "#eaf5ff",
          padding: "10px 18px",
          alignSelf: "flex-start",
          borderRadius: 6,
        }}
      >
        Thoughtful dentistry. Personal care.
      </div>
    </div>,
    size,
  );
}
