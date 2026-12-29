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
          justifyContent: "space-between",
          background: "#f4f6ef",
          color: "#171b16",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: -1 }}>
          TM<span style={{ color: "#5f8a1d" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 22, letterSpacing: 3, color: "#5f8a1d" }}>
            SENIOR SOFTWARE ENGINEER
          </div>
          <div style={{ fontSize: 78, lineHeight: 1, letterSpacing: -2 }}>
            Thenmozhi M K
          </div>
          <div style={{ fontSize: 30, color: "#5c665c" }}>
            SaaS platforms, backend systems, and applied AI.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
