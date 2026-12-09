const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://my-portfolio-awais.vercel.app";

export const SITE_CONFIG = {
  name: "Muhammad Awais Latif",
  title: "Muhammad Awais Latif — Portfolio",
  description:
    "Flagship adaptive macOS & iOS developer portfolio of Muhammad Awais Latif — Senior Frontend Engineer & Full-Stack AI-Assisted Web Developer.",
  url: rawSiteUrl.endsWith("/") ? rawSiteUrl.slice(0, -1) : rawSiteUrl,
  email: "awaisbusinessofficial@gmail.com",
  github: "https://github.com/MuhammmadAwais",
  version: "1.0.0",
  keywords: [
    "Muhammad Awais Latif",
    "Senior Frontend Engineer",
    "Full-Stack AI Web Developer",
    "Next.js Portfolio",
    "TypeScript",
    "React Three Fiber",
    "Supabase",
  ],
} as const;

export type SiteConfig = typeof SITE_CONFIG;
