import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { EditorialSkillsPage } from "@/features/editorial";
import { buildSubpageJsonLd } from "@/lib/seo/structured-data";

const SKILLS_DESCRIPTION =
  "Interactive 3D technical stack, UI/UX design systems, scalable system design, WebGL/GSAP motion engineering, Supabase PostgreSQL, and 95+ Core Web Vitals capabilities by Awais Latif (Muhammad Awais Latif).";

export const metadata: Metadata = {
  title: "Skills & Architecture Stack",
  description: SKILLS_DESCRIPTION,
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.url}/skills`,
    title: `Skills & Architecture Stack | ${SITE_CONFIG.name}`,
    description: SKILLS_DESCRIPTION,
    images: [
      {
        url: "/og/skills.png",
        width: 1200,
        height: 630,
        alt: `Skills & Architecture Stack — ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Skills & Architecture Stack | ${SITE_CONFIG.name}`,
    description: SKILLS_DESCRIPTION,
    images: ["/og/skills.png"],
  },
};

const SKILLS_JSON_LD = buildSubpageJsonLd({
  path: "/skills",
  name: `Skills & Architecture Stack | ${SITE_CONFIG.name}`,
  description: SKILLS_DESCRIPTION,
  breadcrumbName: "Skills",
  pageType: "CollectionPage",
  imagePath: "/og/skills.png",
});

export default function SkillsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SKILLS_JSON_LD),
        }}
      />
      <EditorialSkillsPage />
    </>
  );
}
