import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { EditorialContactPage } from "@/features/editorial";

export const metadata: Metadata = {
  title: `Contact — ${SITE_CONFIG.name}`,
  description: `Start a project or connect with ${SITE_CONFIG.name} for lead frontend, full-stack web, and 3D/motion product engineering.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <EditorialContactPage />;
}
