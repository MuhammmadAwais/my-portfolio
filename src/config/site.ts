const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://awais-latif.dev";

export const SITE_CONFIG = {
  name: "Awais Latif",
  title: "Awais Latif — Lead Frontend Engineer & Full-Stack AI Builder",
  description:
    "Portfolio of Awais Latif — Lead Frontend Engineer & Full-Stack AI Builder crafting high-performance React 19, Next.js 16, Supabase, and 60fps GSAP/3D web experiences that convert. Based in Rawalpindi/Islamabad, available for global remote roles.",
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
    "React Developer Pakistan",
    "Next.js Developer",
    "GSAP Animation",
    "TypeScript",
    "React Three Fiber",
    "Supabase",
  ],
} as const;

export type SiteConfig = typeof SITE_CONFIG;
