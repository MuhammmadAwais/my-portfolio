import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

const PUBLIC_ALLOW_PATHS = [
  "/",
  "/os",
  "/skills",
  "/contact",
  "/projects/",
  "/assets/",
  "/og/",
  "/privacy",
  "/terms",
  "/llms.txt",
  "/llms-full.txt",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW_PATHS,
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Googlebot-Image",
          "Bingbot",
          "Applebot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Claude-SearchBot",
          "ClaudeBot",
          "GPTBot",
          "Google-Extended",
        ],
        allow: PUBLIC_ALLOW_PATHS,
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
