import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/config/portfolio-data";

export const alt = "Case Study Preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.name ?? "Engineering Case Study";
  const summary =
    project?.caseStudy.summary ??
    "Full-stack architecture and design engineering case study.";
  const roleLabel = project
    ? `${project.role} · ${project.year}`
    : "Muhammad Awais Latif";
  const badges = project
    ? project.caseStudy.metrics.map((m) => `${m.label}: ${m.value}`)
    : ["Next.js 16", "TypeScript", "Production"];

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
          "radial-gradient(circle at 80% 18%, #1d4ed8 0%, #0b1120 55%, #05070e 100%)",
        color: "#f5f5f7",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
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
          {roleLabel}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "20px",
            color: "#60a5fa",
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Case Study
        </div>
        <div
          style={{
            fontSize: "58px",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: "26px",
            color: "#a1a1aa",
            maxWidth: "960px",
            lineHeight: 1.38,
          }}
        >
          {summary}
        </div>
      </div>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {badges.slice(0, 3).map((badge) => (
          <div
            key={badge}
            style={{
              display: "flex",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid rgba(96,165,250,0.45)",
              background: "rgba(10,132,255,0.16)",
              fontSize: "20px",
              color: "#f5f5f7",
            }}
          >
            {badge}
          </div>
        ))}
      </div>
    </div>,
    size
  );
}
