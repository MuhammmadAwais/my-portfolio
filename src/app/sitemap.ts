import type { MetadataRoute } from "next";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import {
  HOME_SITEMAP_IMAGES,
  PROJECT_SITEMAP_IMAGES,
  SITE_LAST_MODIFIED,
} from "@/lib/seo/structured-data";

function toAbsoluteImages(paths: readonly string[]): string[] {
  return Array.from(new Set(paths)).map((p) =>
    p.startsWith("https://") ? p : `${SITE_CONFIG.url}${p}`
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: toAbsoluteImages(HOME_SITEMAP_IMAGES),
    },
    {
      url: `${SITE_CONFIG.url}/os`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: toAbsoluteImages([
        "/og/os.png",
        "/assets/wallpapers/wallpaper-default.webp",
      ]),
    },
    {
      url: `${SITE_CONFIG.url}/skills`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: toAbsoluteImages([
        "/og/skills.png",
        "/editorial/assets/tech-stack-dark.webp",
      ]),
    },
    {
      url: `${SITE_CONFIG.url}/contact`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: toAbsoluteImages([
        "/og/contact.png",
        SITE_CONFIG.primaryPortraitJpg,
      ]),
    },
    {
      url: `${SITE_CONFIG.url}/privacy`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_CONFIG.url}/terms`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = DEMO_PROJECTS.flatMap(
    (project) => {
      const gallery = PROJECT_SITEMAP_IMAGES[project.slug] ?? [
        project.posterImage,
      ];
      const projectImages = toAbsoluteImages([
        ...gallery,
        `/og/projects/${project.slug}.png`,
      ]);

      return [
        {
          url: `${SITE_CONFIG.url}/projects/${project.slug}`,
          lastModified: SITE_LAST_MODIFIED,
          changeFrequency: "monthly",
          priority: 0.85,
          images: projectImages,
        },
        {
          url: `${SITE_CONFIG.url}/projects/${project.slug}/case-study`,
          lastModified: SITE_LAST_MODIFIED,
          changeFrequency: "monthly",
          priority: 0.85,
          images: projectImages,
        },
      ];
    }
  );

  return [...staticRoutes, ...projectRoutes];
}
