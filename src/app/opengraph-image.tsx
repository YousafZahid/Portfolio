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
          background: "#111111",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#eeebe4",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8f8e87" }}>
          <span style={{ display: "flex" }}>
            <span style={{ color: "#f1b33c" }}>[</span>yousaf<span style={{ color: "#f1b33c" }}>]</span>
          </span>
          <span>full stack developer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>I build products</div>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>
            and keep them&nbsp;<span style={{ color: "#f1b33c", fontStyle: "italic" }}>growing.</span>
          </div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 32, maxWidth: 1000, color: "#c4c1b9" }}>
            Sole developer of four products. Lead developer on a translation platform whose revenue grew 3x.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#8f8e87" }}>Yousaf Zahid · Lahore, Pakistan</div>
      </div>
    ),
    { ...size }
  );
}
