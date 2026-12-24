import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  RESUME_DATA,
  TECH_STACK,
} from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";

export function GET() {
  const sections = [
    `# ${SITE_CONFIG.name} — Full Engineering Dossier`,
    "",
    `Role: ${ABOUT_PROFILE.role}`,
    `Location: ${ABOUT_PROFILE.location} (${ABOUT_PROFILE.timezone})`,
    `Availability: Available for Global Remote Roles`,
    `Website (Portfolio): ${SITE_CONFIG.url}`,
    `Awais OS (Interactive macOS / iOS Replica): ${SITE_CONFIG.url}/os`,
    `GitHub: ${SITE_CONFIG.github}`,
    `Email: ${SITE_CONFIG.email}`,
    "",
    "## Summary",
    RESUME_DATA.summary,
    "",
    "## Bio & Highlights",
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
    "## Case Studies",
    ...DEMO_PROJECTS.flatMap((project) => [
      `### ${project.name} (${project.year})`,
      `- URL: ${SITE_CONFIG.url}/projects/${project.slug}`,
      `- Role: ${project.role}`,
      `- Stack: ${project.stack.join(", ")}`,
      `- Summary: ${project.caseStudy.summary}`,
      `- Problem: ${project.caseStudy.problem}`,
      `- Solution: ${project.caseStudy.solution}`,
      `- Outcomes: ${project.caseStudy.metrics.map((m) => `${m.label}: ${m.value}`).join(" | ")}`,
      ...project.caseStudy.highlights.map((h) => `- Highlight: ${h}`),
      "",
    ]),
  ].join("\n");

  return new Response(sections, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
