import type { MetadataRoute } from "next";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: new Date("2026-12-22T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_CONFIG.url}/editorial`,
      lastModified: new Date("2026-12-22T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/skills`,
      lastModified: new Date("2026-12-24T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: new Date("2026-12-22T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_CONFIG.url}/privacy`,
      lastModified: new Date("2026-12-22T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_CONFIG.url}/terms`,
      lastModified: new Date("2026-12-22T00:00:00.000Z"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = DEMO_PROJECTS.flatMap(
    (project) => [
      {
        url: `${SITE_CONFIG.url}/projects/${project.slug}`,
        lastModified: new Date("2026-12-22T00:00:00.000Z"),
        changeFrequency: "monthly",
        priority: 0.85,
      },
      {
        url: `${SITE_CONFIG.url}/projects/${project.slug}/case-study`,
        lastModified: new Date("2026-12-22T00:00:00.000Z"),
        changeFrequency: "monthly",
        priority: 0.8,
      },
    ]
  );

  return [...staticRoutes, ...projectRoutes];
}
