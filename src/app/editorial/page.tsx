import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { EditorialPageClient } from "./editorial-page-client";

export const metadata: Metadata = {
  title: `Editorial 3D Portfolio — ${SITE_CONFIG.name}`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/editorial",
  },
};

export default function EditorialPage() {
  return <EditorialPageClient />;
}
