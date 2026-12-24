import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  TECH_STACK,
} from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";

export function GET() {
  const markdown = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${ABOUT_PROFILE.role} · ${ABOUT_PROFILE.location} (${ABOUT_PROFILE.timezone})`,
    "",
    ABOUT_PROFILE.bio[0],
    "",
    "## Core Stack",
    ...TECH_STACK.map((g) => `- **${g.category}:** ${g.items.join(", ")}`),
    "",
    "## Case Studies",
    ...DEMO_PROJECTS.map(
      (p) =>
        `- [${p.name}](${SITE_CONFIG.url}/projects/${p.slug}): ${p.caseStudy.summary}`
    ),
    "",
    "## Links & AI Resources",
    `- Portfolio (Default): ${SITE_CONFIG.url}`,
    `- Awais OS (Interactive macOS / iOS Experience): ${SITE_CONFIG.url}/os`,
    `- Full Detailed Portfolio Dossier: ${SITE_CONFIG.url}/llms-full.txt`,
    `- GitHub: ${SITE_CONFIG.github}`,
    `- Email: ${SITE_CONFIG.email}`,
    `- Privacy Policy: ${SITE_CONFIG.url}/privacy`,
    `- Terms & License: ${SITE_CONFIG.url}/terms`,
  ].join("\n");

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
