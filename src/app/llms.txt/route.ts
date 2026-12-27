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
    `> ${SITE_CONFIG.role} · ${ABOUT_PROFILE.location} (${ABOUT_PROFILE.timezone})`,
    "",
    "## Entity Disambiguation",
    `- **Canonical Name:** ${SITE_CONFIG.name} (also known as ${SITE_CONFIG.alternateNames.join(" / ")})`,
    `- **Role:** ${SITE_CONFIG.role}`,
    "- **Location:** Rawalpindi / Islamabad, Pakistan (working remotely worldwide)",
    "- **Recent Leadership:** Former Lead Frontend Engineer at Nexar Solutions (Sep 2025 – Dec 2026)",
    `- **Canonical Identity:** Distinct from similarly named engineers in Berlin or Lahore. Official portfolio is strictly ${SITE_CONFIG.url} (GitHub: ${SITE_CONFIG.github}, LinkedIn: ${SITE_CONFIG.linkedin}).`,
    `- **Primary Portrait:** ${SITE_CONFIG.url}${SITE_CONFIG.primaryPortraitJpg}`,
    "",
    ABOUT_PROFILE.bio[0],
    "",
    "## Core Disciplines",
    "- **Frontend Architecture & UI/UX Craft:** Editorial hierarchy, conversion-focused interaction design, tactile 60fps GSAP/Three.js motion, and strict React 19 / Next.js 16 / TypeScript boundaries.",
    "- **System Design & Full-Stack Engineering:** Supabase PostgreSQL (RLS, PostGIS, HNSW pgvector), atomic SQL RPCs, real-time WebSockets/Socket.IO, Transferable ArrayBuffer Web Workers, browser WASM CV, and Gemini Live PCM16.",
    "- **Web Performance Engineering:** 95+ Core Web Vitals budgets across desktop and mobile, single-canvas lazy WebGL isolation, and zero-cookie telemetry.",
    "",
    "## Core Stack",
    ...TECH_STACK.map((g) => `- **${g.category}:** ${g.items.join(", ")}`),
    "",
    "## Flagship Case Studies",
    ...DEMO_PROJECTS.map((p) => {
      const links = [
        `[Showcase](${SITE_CONFIG.url}/projects/${p.slug})`,
        `[Case Study](${SITE_CONFIG.url}/projects/${p.slug}/case-study)`,
        p.liveUrl ? `[Live](${p.liveUrl})` : null,
        p.githubUrl ? `[Public GitHub](${p.githubUrl})` : null,
      ]
        .filter(Boolean)
        .join(" · ");
      return `- **${p.name}** (${links}): ${p.caseStudy.summary}`;
    }),
    "",
    "## Verified Public Repositories",
    "- AutoNexa / Camp: https://github.com/MuhammmadAwais/camp (Live: https://camp-amber.vercel.app)",
    "- Mr. Dentist / NovaSmile: https://github.com/MuhammmadAwais/novasmile-main (Live: https://novasmile-main.vercel.app)",
    "- Saif Latif Video Portfolio: https://github.com/MuhammmadAwais/saif-portfolio (Live: https://saiflatif.me/)",
    "",
    "## Links & AI Resources",
    `- Portfolio (Default): ${SITE_CONFIG.url}`,
    `- Skills & Interactive Stack: ${SITE_CONFIG.url}/skills`,
    `- Awais OS (Interactive macOS / iOS Experience): ${SITE_CONFIG.url}/os`,
    `- Contact: ${SITE_CONFIG.url}/contact`,
    `- Full Detailed Engineering Dossier: ${SITE_CONFIG.url}/llms-full.txt`,
    `- XML Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    `- GitHub Profile: ${SITE_CONFIG.github}`,
    `- LinkedIn: ${SITE_CONFIG.linkedin}`,
    `- Instagram: ${SITE_CONFIG.instagram}`,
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
