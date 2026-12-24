import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/os",
          "/skills",
          "/contact",
          "/projects/",
          "/privacy",
          "/terms",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: ["/api/"],
      },
      {
        userAgent: ["GPTBot", "PerplexityBot", "ClaudeBot", "Google-Extended"],
        allow: [
          "/",
          "/os",
          "/skills",
          "/contact",
          "/projects/",
          "/llms.txt",
          "/llms-full.txt",
        ],
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
