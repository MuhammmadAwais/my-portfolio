import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { EditorialContactPage } from "@/features/editorial";
import {
  buildSubpageJsonLd,
  PORTRAIT_ROUTES_LAST_MODIFIED,
} from "@/lib/seo/structured-data";

const CONTACT_DESCRIPTION = `Start a project or connect with ${SITE_CONFIG.name} (${SITE_CONFIG.role}) for frontend architecture, full-stack web engineering, UI/UX design craft, and 60fps 3D/motion builds worldwide.`;

export const metadata: Metadata = {
  title: "Contact",
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.url}/contact`,
    title: `Contact | ${SITE_CONFIG.name}`,
    description: CONTACT_DESCRIPTION,
    images: [
      {
        url: "/og/contact.png",
        width: 1200,
        height: 630,
        alt: `Contact ${SITE_CONFIG.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE_CONFIG.name}`,
    description: CONTACT_DESCRIPTION,
    images: ["/og/contact.png"],
  },
};

const CONTACT_JSON_LD = buildSubpageJsonLd({
  path: "/contact",
  name: `Contact | ${SITE_CONFIG.name}`,
  description: CONTACT_DESCRIPTION,
  breadcrumbName: "Contact",
  pageType: "ContactPage",
  imagePath: "/og/contact.png",
  dateModified: PORTRAIT_ROUTES_LAST_MODIFIED,
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(CONTACT_JSON_LD),
        }}
      />
      <EditorialContactPage />
    </>
  );
}
