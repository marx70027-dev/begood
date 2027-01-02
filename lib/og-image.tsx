import { ImageResponse } from "next/og";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function buildOgImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          color: "#fff",
          fontFamily: "sans-serif",
          backgroundColor: "#0a0a0a",
          backgroundImage: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 55%, #2e2e2e 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 9999, backgroundColor: "#fff" }} />
          <div style={{ display: "flex", fontSize: 28, fontWeight: 900, letterSpacing: 4, textTransform: "uppercase" }}>
            WebliRev
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 900, lineHeight: 1.05, maxWidth: 980 }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.6)", maxWidth: 900 }}>
            {subtitle}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 2, textTransform: "uppercase" }}>
          weblirev.com
        </div>
      </div>
    ),
    { ...ogImageSize }
  );
}
