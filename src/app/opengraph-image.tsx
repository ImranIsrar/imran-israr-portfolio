import { ImageResponse } from "next/og";

/**
 * Share preview image (WhatsApp / LinkedIn / X par link share ho to ye
 * dikhti hai). Next.js isay khud Open Graph + Twitter card mein laga
 * deta hai — domain final honay par bhi yehi chalegi.
 */
export const alt = "Imran Israr — Senior Frontend Developer";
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
          padding: "80px",
          background: "#0B0B0B",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#00D563",
              color: "#000000",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            I
          </div>
          <div style={{ fontSize: 26, letterSpacing: 4, color: "#00D563" }}>
            SENIOR FRONTEND DEVELOPER
          </div>
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.05, marginTop: 36 }}>
          Imran Israr
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 34,
            color: "#CCCCCC",
            marginTop: 22,
            lineHeight: 1.4,
          }}
        >
          <span>Dashboards, e-commerce interfaces &amp; production web apps</span>
          <span>React · Next.js · TypeScript — building since 2019</span>
        </div>
        <div style={{ width: 180, height: 8, background: "#00D563", marginTop: 44 }} />
      </div>
    ),
    size,
  );
}
