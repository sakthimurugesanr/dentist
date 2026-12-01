import { ImageResponse } from "next/og";
export const runtime = "nodejs";
export const alt = "RM Dental Care in Anupparpalayam Pudur, Tiruppur";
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
        background: "#e7f1ea",
        color: "#142b33",
      }}
    >
      <div style={{ fontSize: 20, letterSpacing: 5, marginBottom: 60 }}>
        RM DENTAL CARE
      </div>
      <div style={{ fontSize: 72, fontFamily: "serif", maxWidth: 900 }}>
        Dental care
      </div>
      <div
        style={{
          fontSize: 72,
          fontFamily: "serif",
          color: "#07584e",
          fontStyle: "italic",
        }}
      >
        in Tiruppur.
      </div>
      <div
        style={{
          fontSize: 20,
          marginTop: 55,
          background: "#faf8f2",
          padding: "10px 18px",
          alignSelf: "flex-start",
          borderRadius: 6,
        }}
      >
        Anupparpalayam Pudur, Tiruppur
      </div>
    </div>,
    size,
  );
}
