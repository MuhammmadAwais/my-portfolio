"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LazyMotion } from "motion/react";
import { EditorialNavbar } from "@/features/editorial/sections/editorial-navbar";
import { EditorialHero } from "@/features/editorial/sections/editorial-hero";
import { EditorialAbout } from "@/features/editorial/sections/editorial-about";
import { EditorialProjects } from "@/features/editorial/sections/editorial-projects";
import { EditorialClients } from "@/features/editorial/sections/editorial-clients";
import { EditorialExperienceSection } from "@/features/editorial/sections/editorial-experience";
import { EditorialApproach } from "@/features/editorial/sections/editorial-approach";
import { EditorialFaq } from "@/features/editorial/sections/editorial-faq";
import { EditorialCta } from "@/features/editorial/sections/editorial-cta";
import { EditorialFooter } from "@/features/editorial/sections/editorial-footer";

const loadMotionFeatures = () =>
  import("@/features/editorial/components/motion-features").then(
    (mod) => mod.default
  );

export interface EditorialExperienceProps {
  /** Retained for backwards compatibility; Portfolio now renders as the default `/` route. */
  mode?: "page";
}

/**
 * Default SSR-first Portfolio experience served at `/`.
 * All 3D WebGL stages are isolated behind `next/dynamic(..., { ssr: false })`
 * boundaries so first paint renders full semantic SSR HTML with zero OS/Zustand
 * or Three.js leakage in the critical boot path.
 */
export function EditorialExperience() {
  const router = useRouter();

  const handleSwitchToOs = () => {
    router.push("/os");
  };

  return (
    <LazyMotion features={loadMotionFeatures}>
      <div
        role="region"
        aria-label="Awais Portfolio"
        className="bg-editorial-bg text-editorial-text min-h-screen w-full overflow-x-clip scroll-smooth font-sans transition-colors duration-300"
      >
        <EditorialNavbar onSwitchToOs={handleSwitchToOs} />
        <main className="relative mx-auto max-w-7xl">
          <EditorialHero />
          <EditorialAbout />
          <EditorialProjects />
          <EditorialClients />
          <EditorialExperienceSection />
          <EditorialApproach />
          <EditorialFaq />
          <EditorialCta />
          <EditorialFooter />
        </main>
      </div>
    </LazyMotion>
  );
}
