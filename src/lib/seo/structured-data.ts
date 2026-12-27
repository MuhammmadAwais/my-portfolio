import { DEMO_PROJECTS, TECH_STACK } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import type { PortfolioProject } from "@/types";

export const SITE_LAST_MODIFIED = "2026-12-27";

export const SEO_IDS = {
  website: `${SITE_CONFIG.url}/#website`,
  person: `${SITE_CONFIG.url}/#person`,
  primaryImage: `${SITE_CONFIG.url}/#primaryimage`,
  profilePage: `${SITE_CONFIG.url}/#profilepage`,
} as const;

const PERSON_KNOWS_ABOUT: readonly string[] = Array.from(
  new Set([
    "Frontend Architecture",
    "Full Stack Web Development",
    "UI/UX Design Principles",
    "System Design",
    "Web Performance Engineering",
    "Core Web Vitals",
    "React 19",
    "Next.js 16",
    "TypeScript",
    "Tailwind CSS",
    "GSAP",
    "Three.js",
    "React Three Fiber",
    "Supabase",
    "PostgreSQL",
    "PostGIS",
    "pgvector",
    "Redux Toolkit",
    "WebSockets",
    "Socket.IO",
    "Stripe Connect",
    "Gemini Live API",
    ...TECH_STACK.flatMap((group) => [...group.items]),
  ])
);

const PRIMARY_PORTRAIT_NODE = {
  "@type": "ImageObject",
  "@id": SEO_IDS.primaryImage,
  url: `${SITE_CONFIG.url}${SITE_CONFIG.primaryPortraitJpg}`,
  contentUrl: `${SITE_CONFIG.url}${SITE_CONFIG.primaryPortraitJpg}`,
  width: SITE_CONFIG.primaryPortraitWidth,
  height: SITE_CONFIG.primaryPortraitHeight,
  caption: `${SITE_CONFIG.name} — ${SITE_CONFIG.role} studio portrait`,
  inLanguage: "en-US",
};

const WEBSITE_NODE = {
  "@type": "WebSite",
  "@id": SEO_IDS.website,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.name,
  alternateName: [...SITE_CONFIG.alternateNames],
  description: SITE_CONFIG.description,
  inLanguage: "en-US",
  publisher: {
    "@id": SEO_IDS.person,
  },
};

const FULL_PERSON_NODE = {
  "@type": "Person",
  "@id": SEO_IDS.person,
  name: SITE_CONFIG.name,
  givenName: "Awais",
  familyName: "Latif",
  alternateName: [...SITE_CONFIG.alternateNames],
  jobTitle: SITE_CONFIG.role,
  description: SITE_CONFIG.description,
  url: SITE_CONFIG.url,
  mainEntityOfPage: {
    "@id": SEO_IDS.profilePage,
  },
  email: `mailto:${SITE_CONFIG.email}`,
  image: {
    "@id": SEO_IDS.primaryImage,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rawalpindi / Islamabad",
    addressRegion: "Punjab / Islamabad Capital Territory",
    addressCountry: "PK",
  },
  homeLocation: {
    "@type": "Place",
    name: "Rawalpindi / Islamabad, Pakistan",
  },
  nationality: {
    "@type": "Country",
    name: "Pakistan",
  },
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Punjab Group of Colleges",
  },
  worksFor: {
    "@type": "Organization",
    name: "Independent Full-Stack AI & Frontend Architect",
    url: SITE_CONFIG.url,
  },
  affiliation: [
    {
      "@type": "Organization",
      name: "Nexar Solutions",
      description:
        "Former Lead Frontend Engineer (Aug 2025 – Dec 2026), directing frontend architecture across Integri AI, Ride With Pals, and AutoNexa.",
    },
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: SITE_CONFIG.role,
    occupationalCategory: "Software Developers",
    skills:
      "React 19, Next.js 16, TypeScript, UI/UX Design Systems, System Design, GSAP, Three.js, Supabase PostgreSQL, Core Web Vitals",
  },
  knowsAbout: PERSON_KNOWS_ABOUT,
  sameAs: [...SITE_CONFIG.sameAs],
};

/**
 * Compact `@id`-linked Person stub emitted on subpages so standalone
 * Rich Results checks resolve `#person` & `sameAs` cleanly on every URL.
 */
const LINKED_PERSON_STUB = {
  "@type": "Person",
  "@id": SEO_IDS.person,
  name: SITE_CONFIG.name,
  alternateName: [...SITE_CONFIG.alternateNames],
  jobTitle: SITE_CONFIG.role,
  url: SITE_CONFIG.url,
  image: `${SITE_CONFIG.url}${SITE_CONFIG.primaryPortraitJpg}`,
  sameAs: [...SITE_CONFIG.sameAs],
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

function buildBreadcrumbList(id: string, items: readonly BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": id,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item:
        item.path === "/" ? SITE_CONFIG.url : `${SITE_CONFIG.url}${item.path}`,
    })),
  };
}

/**
 * Homepage (`/`): WebSite + ImageObject + Full Disambiguated Person + ProfilePage.
 */
export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      WEBSITE_NODE,
      PRIMARY_PORTRAIT_NODE,
      FULL_PERSON_NODE,
      {
        "@type": "ProfilePage",
        "@id": SEO_IDS.profilePage,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        inLanguage: "en-US",
        dateCreated: "2026-12-01",
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: {
          "@id": SEO_IDS.website,
        },
        about: {
          "@id": SEO_IDS.person,
        },
        mainEntity: {
          "@id": SEO_IDS.person,
        },
        primaryImageOfPage: {
          "@id": SEO_IDS.primaryImage,
        },
        hasPart: DEMO_PROJECTS.map((project) => ({
          "@type": "CreativeWork",
          name: project.name,
          url: `${SITE_CONFIG.url}/projects/${project.slug}`,
        })),
      },
    ],
  };
}

export interface SubpageJsonLdOptions {
  path: string;
  name: string;
  description: string;
  breadcrumbName: string;
  pageType?: "WebPage" | "ContactPage" | "CollectionPage";
  imagePath?: string;
}

/**
 * Secondary routes (`/os`, `/skills`, `/contact`, `/privacy`, `/terms`):
 * WebPage + BreadcrumbList + linked `#person` & `#website` references.
 */
export function buildSubpageJsonLd({
  path,
  name,
  description,
  breadcrumbName,
  pageType = "WebPage",
  imagePath = SITE_CONFIG.ogImage,
}: SubpageJsonLdOptions) {
  const pageUrl = `${SITE_CONFIG.url}${path}`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const imageUrl = `${SITE_CONFIG.url}${imagePath}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      WEBSITE_NODE,
      LINKED_PERSON_STUB,
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        inLanguage: "en-US",
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: {
          "@id": SEO_IDS.website,
        },
        about: {
          "@id": SEO_IDS.person,
        },
        author: {
          "@id": SEO_IDS.person,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        breadcrumb: {
          "@id": breadcrumbId,
        },
      },
      buildBreadcrumbList(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: breadcrumbName, path },
      ]),
    ],
  };
}

function getApplicationCategory(slug: string): string {
  switch (slug) {
    case "integri-ai":
      return "BusinessApplication";
    case "ride-with-pals":
      return "SocialNetworkingApplication";
    case "zentris":
      return "EducationalApplication";
    case "autonexa":
      return "ShoppingApplication";
    default:
      return "WebApplication";
  }
}

/**
 * Project Showcase (`/projects/[slug]`):
 * WebPage + SoftwareApplication/CreativeWork (never emits empty codeRepository or invalid VideoObject) + BreadcrumbList.
 */
export function buildProjectShowcaseJsonLd(project: PortfolioProject) {
  const pageUrl = `${SITE_CONFIG.url}/projects/${project.slug}`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const softwareId = `${pageUrl}#software`;
  const imageUrl = `${SITE_CONFIG.url}${project.posterImage}`;
  const ogImageUrl = `${SITE_CONFIG.url}/og/projects/${project.slug}.png`;

  const softwareNode: Record<string, unknown> = {
    "@type": ["SoftwareApplication", "CreativeWork"],
    "@id": softwareId,
    name: project.name,
    alternateName: project.shortName,
    description: project.caseStudy.summary,
    url: project.liveUrl || pageUrl,
    mainEntityOfPage: pageUrl,
    applicationCategory: getApplicationCategory(project.slug),
    operatingSystem: "Web",
    image: [imageUrl, ogImageUrl],
    keywords: [...project.stack].join(", "),
    author: {
      "@id": SEO_IDS.person,
    },
    creator: {
      "@id": SEO_IDS.person,
    },
    dateModified: SITE_LAST_MODIFIED,
  };

  // Strictly emit codeRepository ONLY for verified public GitHub repositories
  if (project.githubUrl && project.githubUrl.startsWith("https://")) {
    softwareNode.codeRepository = project.githubUrl;
  }

  const graph: Record<string, unknown>[] = [
    WEBSITE_NODE,
    LINKED_PERSON_STUB,
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: `${project.shortName} — Project Showcase | ${SITE_CONFIG.name}`,
      description: project.tagline,
      inLanguage: "en-US",
      dateModified: SITE_LAST_MODIFIED,
      isPartOf: {
        "@id": SEO_IDS.website,
      },
      mainEntity: {
        "@id": softwareId,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: imageUrl,
      },
      breadcrumb: {
        "@id": breadcrumbId,
      },
    },
    softwareNode,
    buildBreadcrumbList(breadcrumbId, [
      { name: "Home", path: "/" },
      { name: project.shortName, path: `/projects/${project.slug}` },
    ]),
  ];

  // Emit VideoObject ONLY when a real video media URL is attached
  if (
    project.walkthroughUrl &&
    /\.(mp4|webm|m3u8)(\?.*)?$/i.test(project.walkthroughUrl)
  ) {
    graph.push({
      "@type": "VideoObject",
      name: `${project.shortName} Walkthrough Showcase`,
      description: project.tagline,
      thumbnailUrl: imageUrl,
      uploadDate: `${SITE_LAST_MODIFIED}T00:00:00.000Z`,
      contentUrl: project.walkthroughUrl,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * Technical Case Study (`/projects/[slug]/case-study`):
 * TechArticle + CreativeWork reference + BreadcrumbList + linked `#person`.
 */
export function buildCaseStudyJsonLd(project: PortfolioProject) {
  const projectUrl = `${SITE_CONFIG.url}/projects/${project.slug}`;
  const pageUrl = `${projectUrl}/case-study`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const imageUrl = `${SITE_CONFIG.url}${project.posterImage}`;
  const ogImageUrl = `${SITE_CONFIG.url}/og/projects/${project.slug}.png`;

  const aboutWork: Record<string, unknown> = {
    "@type": ["SoftwareApplication", "CreativeWork"],
    "@id": `${projectUrl}#software`,
    name: project.name,
    url: project.liveUrl || projectUrl,
    applicationCategory: getApplicationCategory(project.slug),
    operatingSystem: "Web",
    author: {
      "@id": SEO_IDS.person,
    },
  };

  if (project.githubUrl && project.githubUrl.startsWith("https://")) {
    aboutWork.codeRepository = project.githubUrl;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      WEBSITE_NODE,
      LINKED_PERSON_STUB,
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: `${project.name} — Technical Case Study`,
        description: project.caseStudy.summary,
        image: [imageUrl, ogImageUrl],
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: "en-US",
        datePublished: "2026-12-22",
        dateModified: SITE_LAST_MODIFIED,
        keywords: [...project.stack].join(", "),
        proficiencyLevel: "Expert",
        author: {
          "@id": SEO_IDS.person,
        },
        publisher: {
          "@id": SEO_IDS.person,
        },
        isPartOf: {
          "@id": SEO_IDS.website,
        },
        about: aboutWork,
      },
      buildBreadcrumbList(breadcrumbId, [
        { name: "Home", path: "/" },
        { name: project.shortName, path: `/projects/${project.slug}` },
        {
          name: "Technical Case Study",
          path: `/projects/${project.slug}/case-study`,
        },
      ]),
    ],
  };
}

/**
 * Verified project screenshot galleries (absolute public paths) for Image Sitemap discovery.
 */
export const PROJECT_SITEMAP_IMAGES: Record<string, readonly string[]> = {
  "integri-ai": [
    "/assets/projects/integri-ai/app-multichat.webp",
    "/assets/projects/integri-ai/landing-hero.webp",
    "/assets/projects/integri-ai/app-agents.webp",
    "/assets/projects/integri-ai/app-imagegen.webp",
    "/assets/projects/integri-ai/app-blogs.webp",
    "/assets/projects/integri-ai/landing-highlights.webp",
    "/assets/projects/integri-ai/landing-memory.webp",
  ],
  "ride-with-pals": [
    "/assets/projects/ride-with-pals/map-clubs.webp",
    "/assets/projects/ride-with-pals/explore-grid.webp",
    "/assets/projects/ride-with-pals/club-admin.webp",
    "/assets/projects/ride-with-pals/schedule.webp",
    "/assets/projects/ride-with-pals/stripe-payouts.webp",
    "/assets/projects/ride-with-pals/onboarding-split.webp",
    "/assets/projects/ride-with-pals/cornisas-tall.webp",
  ],
  zentris: [
    "/assets/projects/zentris/forge-whiteboard.webp",
    "/assets/projects/zentris/dashboard.webp",
    "/assets/projects/zentris/auth-glass.webp",
    "/assets/projects/zentris/career-budget.webp",
    "/assets/projects/zentris/career-risk.webp",
    "/assets/projects/zentris/viva-rubric-tall.webp",
  ],
  autonexa: [
    "/assets/projects/autonexa/hero-valuation.webp",
    "/assets/projects/autonexa/seller-dashboard.webp",
    "/assets/projects/autonexa/admin-moderation.webp",
    "/assets/projects/autonexa/trust-matrix.webp",
    "/assets/projects/autonexa/about-metrics.webp",
    "/assets/projects/autonexa/auth-split.webp",
  ],
  "conversion-motion-lab": [
    "/assets/projects/conversion-motion-lab/db10-journey.webp",
    "/assets/projects/conversion-motion-lab/db10-artist.webp",
    "/assets/projects/conversion-motion-lab/db10-nav.webp",
    "/assets/projects/conversion-motion-lab/nexar-hero.webp",
    "/assets/projects/conversion-motion-lab/nexar-highway.webp",
    "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
    "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
    "/assets/projects/conversion-motion-lab/lotessa-bento.webp",
    "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
    "/assets/projects/conversion-motion-lab/mrdentist-video.webp",
  ],
};

export const HOME_SITEMAP_IMAGES: readonly string[] = [
  SITE_CONFIG.primaryPortraitJpg,
  SITE_CONFIG.primaryPortraitWebp,
  SITE_CONFIG.ogImage,
  ...DEMO_PROJECTS.map((p) => p.posterImage),
];
