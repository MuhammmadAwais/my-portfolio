import { ImageResponse } from "next/og";
import { ABOUT_PROFILE } from "@/config/portfolio-data";

export const alt =
  "Muhammad Awais Latif — Senior Frontend Engineer & Full-Stack AI Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px",
        background:
          "radial-gradient(circle at 20% 20%, #1e3a8a 0%, #090d1b 52%, #05070e 100%)",
        color: "#f5f5f7",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top macOS Glass Window Chrome Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#ff5f57",
            }}
          />
          <span
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#febc2e",
            }}
          />
          <span
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#28c840",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            padding: "8px 18px",
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.08)",
            fontSize: "18px",
            color: "#d4d4d8",
          }}
        >
          Interactive macOS &amp; iOS Portfolio
        </div>
      </div>

      {/* Center Hero Typography */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div
          style={{
            fontSize: "24px",
            color: "#60a5fa",
            fontWeight: 600,
            letterSpacing: "0.02em",
          }}
        >
          {ABOUT_PROFILE.role}
        </div>
        <div
          style={{
            fontSize: "72px",
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {ABOUT_PROFILE.name}
        </div>
        <div
          style={{
            fontSize: "28px",
            color: "#a1a1aa",
            maxWidth: "900px",
            lineHeight: 1.35,
          }}
        >
          {ABOUT_PROFILE.headline}
        </div>
      </div>

      {/* Bottom Stack Pills */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {[
          "Next.js 16",
          "React 19",
          "TypeScript",
          "React Three Fiber",
          "Supabase",
          "Vercel AI",
        ].map((item) => (
          <div
            key={item}
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(22,22,26,0.78)",
              fontSize: "20px",
              color: "#f5f5f7",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>,
    size
  );
}
