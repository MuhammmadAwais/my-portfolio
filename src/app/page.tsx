import type { Metadata } from "next";
import {
  ABOUT_PROFILE,
  SOCIAL_LINKS,
  TECH_STACK,
} from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { EditorialExperience } from "@/features/editorial";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
};

const PORTFOLIO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/#person`,
      name: SITE_CONFIG.name,
      jobTitle: ABOUT_PROFILE.role,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.url,
      email: `mailto:${SITE_CONFIG.email}`,
      sameAs: SOCIAL_LINKS.map((s) => s.href).filter((h) =>
        h.startsWith("https://")
      ),
      knowsAbout: TECH_STACK.flatMap((group) => [...group.items]),
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_CONFIG.url}/#profile-page`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.title,
      mainEntity: {
        "@id": `${SITE_CONFIG.url}/#person`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PORTFOLIO_JSON_LD),
        }}
      />
      <EditorialExperience />
    </>
  );
}
