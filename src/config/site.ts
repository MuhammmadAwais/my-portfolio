const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://awais-latif.dev";

export const SITE_CONFIG = {
  name: "Awais Latif",
  title:
    "Awais Latif — Lead Frontend Engineer & AI-Assisted Full-Stack Developer",
  description:
    "Portfolio of Awais Latif — Lead Frontend Engineer & AI-Assisted Full-Stack Developer uniting UI/UX design craft, scalable system design, 60fps GSAP/Three.js motion, and Supabase PostgreSQL architectures built for 95+ Core Web Vitals.",
  url: rawSiteUrl.endsWith("/") ? rawSiteUrl.slice(0, -1) : rawSiteUrl,
  email: "contact@awais-latif.dev",
  github: "https://github.com/MuhammmadAwais",
  linkedin: "https://www.linkedin.com/in/awais-latif-05893b381",
  instagram: "https://www.instagram.com/awaisbusinessofficial/",
  whatsapp: "https://wa.me/923331505972",
  version: "1.0.0",
  keywords: [
    "Awais Latif",
    "Lead Frontend Engineer",
    "AI-Assisted Full-Stack Developer",
    "UI/UX Design Systems",
    "System Design",
    "Web Performance & Core Web Vitals",
    "React 19",
    "Next.js 16",
    "TypeScript",
    "GSAP Animation",
    "React Three Fiber",
    "Supabase",
  ],
} as const;

export type SiteConfig = typeof SITE_CONFIG;
