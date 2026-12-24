import type { Metadata } from "next";
import { EditorialSkillsPage } from "@/features/editorial";

export const metadata: Metadata = {
  title: "Skills & Architecture Stack",
  description:
    "Interactive 3D technical stack, frontend architecture, WebGL/GSAP motion engineering, and full-stack capabilities by Muhammad Awais Latif.",
  alternates: {
    canonical: "/skills",
  },
};

export default function SkillsPage() {
  return <EditorialSkillsPage />;
}
