import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Yousaf Zahid, full stack developer";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(125deg, #d0b7fb 0%, #a9bdf7 50%, #98bdf7 100%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#0e0b2e",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#3d3a72" }}>
          <span>Full stack developer</span>
          <span>yousafz.com</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 600, lineHeight: 0.9, letterSpacing: -4, textTransform: "uppercase" }}>Yousaf Zahid</div>
          <div style={{ display: "flex", fontSize: 34, marginTop: 28, maxWidth: 1000 }}>
            Sole developer of four products. Lead developer on a translation platform whose revenue grew 3x.
          </div>
        </div>
        <div style={{ display: "flex", height: 10, background: "#0e0b2e", width: 220 }} />
      </div>
    ),
    { ...size }
  );
}
