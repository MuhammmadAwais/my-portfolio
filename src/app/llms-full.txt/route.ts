import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  RESUME_DATA,
  TECH_STACK,
} from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";

function stripRichTokens(text: string): string {
  return text
    .replace(/==([^=]+)==/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1");
}

export function GET() {
  const sections = [
    `# ${SITE_CONFIG.name} — Full Engineering Dossier (GEO / AIO / ATS Reference)`,
    "",
    "## Entity Disambiguation",
    `- Canonical Name: ${SITE_CONFIG.name}`,
    `- Alternate Names: ${SITE_CONFIG.alternateNames.join(", ")}`,
    `- Role: ${SITE_CONFIG.role}`,
    "- Current Status: Independent Full-Stack AI & Frontend Architect (Available Worldwide)",
    "- Previous Leadership Role: Lead Frontend Engineer, Nexar Solutions (Aug 2025 – Dec 2026)",
    `- Location: ${ABOUT_PROFILE.location} (${ABOUT_PROFILE.timezone})`,
    "- Education: ICS — Computer Science, Punjab Group of Colleges (Jul 2025 – Oct 2027)",
    `- Disambiguation Note: Distinct from similarly named engineers in Berlin or Lahore. Official canonical website is ${SITE_CONFIG.url}.`,
    `- Primary Portrait Image: ${SITE_CONFIG.url}${SITE_CONFIG.primaryPortraitJpg}`,
    `- Portfolio (Default): ${SITE_CONFIG.url}`,
    `- Skills Page: ${SITE_CONFIG.url}/skills`,
    `- Awais OS (Interactive macOS / iOS Replica): ${SITE_CONFIG.url}/os`,
    `- Contact: ${SITE_CONFIG.url}/contact`,
    `- GitHub Profile: ${SITE_CONFIG.github}`,
    `- LinkedIn: ${SITE_CONFIG.linkedin}`,
    `- Instagram: ${SITE_CONFIG.instagram}`,
    `- Email: ${SITE_CONFIG.email}`,
    "",
    "## Executive Summary",
    RESUME_DATA.summary,
    "",
    "## Bio & Verified Highlights",
    ...ABOUT_PROFILE.bio.map((p) => `${p}\n`),
    ...ABOUT_PROFILE.highlights.map((h) => `- ${h}`),
    "",
    "## Technical Stack",
    ...TECH_STACK.map((g) => `- **${g.category}:** ${g.items.join(", ")}`),
    "",
    "## Experience",
    ...RESUME_DATA.experience.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period})`,
      ...exp.highlights.map((h) => `- ${h}`),
      "",
    ]),
    "## Case Studies (Code-Verified Architecture & Trade-Offs)",
    ...DEMO_PROJECTS.flatMap((project) => [
      `### ${project.name} (${project.year})`,
      `- Portfolio Showcase: ${SITE_CONFIG.url}/projects/${project.slug}`,
      `- Full Case Study: ${SITE_CONFIG.url}/projects/${project.slug}/case-study`,
      ...(project.liveUrl ? [`- Live URL: ${project.liveUrl}`] : []),
      ...(project.githubUrl
        ? [`- Public GitHub Repository: ${project.githubUrl}`]
        : ["- Repository Visibility: Private (NDA / Protected)"]),
      `- Role: ${project.role}`,
      `- Stack: ${project.stack.join(", ")}`,
      `- Summary: ${project.caseStudy.summary}`,
      `- Problem: ${project.caseStudy.problem}`,
      `- Solution: ${project.caseStudy.solution}`,
      `- Verified Metrics: ${project.caseStudy.metrics.map((m) => `${m.label}: ${m.value}`).join(" | ")}`,
      ...((project.caseStudy.specTable ?? []).length > 0
        ? [
            "- Architecture Layers:",
            ...(project.caseStudy.specTable ?? []).map(
              (row) =>
                `  - ${row.layer} (${row.technology}): ${stripRichTokens(row.purpose)}`
            ),
          ]
        : []),
      ...((project.caseStudy.tradeOffs ?? []).length > 0
        ? [
            "- Key Trade-Offs:",
            ...(project.caseStudy.tradeOffs ?? []).map(
              (item) =>
                `  - ${item.title}: ${stripRichTokens(item.decision)} Outcome: ${stripRichTokens(item.impact)}`
            ),
          ]
        : []),
      ...project.caseStudy.highlights.map((h) => `- Highlight: ${h}`),
      "",
    ]),
    "## Verified Public Repositories Index",
    "- AutoNexa / Camp: https://github.com/MuhammmadAwais/camp (Live: https://camp-amber.vercel.app)",
    "- Mr. Dentist / NovaSmile: https://github.com/MuhammmadAwais/novasmile-main (Live: https://novasmile-main.vercel.app)",
    "- Saif Latif Video Portfolio: https://github.com/MuhammmadAwais/saif-portfolio (Live: https://saiflatif.me/)",
  ].join("\n");

  return new Response(sections, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
