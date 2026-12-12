const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://my-portfolio-awais.vercel.app";

export const SITE_CONFIG = {
  name: "Awais Latif",
  title: "Awais Latif — Lead Frontend Engineer",
  description:
    "Portfolio of Awais Latif — Lead Frontend Engineer building high-performance React, Next.js, and GSAP/3D web experiences that convert. Emerging full-stack developer based in Rawalpindi/Islamabad, available for remote work.",
  url: rawSiteUrl.endsWith("/") ? rawSiteUrl.slice(0, -1) : rawSiteUrl,
  email: "awaisbusinessofficial@gmail.com",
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
