"use client";

import * as React from "react";
import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { LazyMotion } from "motion/react";
import { EditorialNavbar } from "@/features/editorial/sections/editorial-navbar";
import { EditorialFooter } from "@/features/editorial/sections/editorial-footer";
import { SkillsManifesto } from "@/features/editorial/components/skills-manifesto";
import { SkillsStaircase } from "@/features/editorial/components/skills-staircase";
import type { SkillDomainId } from "@/features/editorial/data/skills-data";

const loadMotionFeatures = () =>
  import("@/features/editorial/components/motion-features").then(
    (mod) => mod.default
  );

const SkillsOrbField = dynamic(
  () =>
    import("@/features/editorial/components/skills-orb-field").then(
      (mod) => mod.SkillsOrbField
    ),
  {
    ssr: false,
    loading: () => (
      <section
        aria-label="Loading 3D skill stack"
        className="editorial-c-space border-editorial-elevated border-t py-14 sm:py-20"
      >
        <div className="bg-editorial-surface/40 border-editorial-elevated flex h-[470px] w-full animate-pulse items-center justify-center rounded-2xl border sm:h-[520px] lg:h-[560px]">
          <span className="text-editorial-text-500 font-mono text-xs tracking-[0.2em] uppercase">
            Initializing 3D Physics Field...
          </span>
        </div>
      </section>
    ),
  }
);

/**
 * Dedicated `/skills` route shell pairing the luxury Swiss `SkillsManifesto`,
 * single-canvas 3D magnetic repulsion `SkillsOrbField`, and 4-column staggered
 * `SkillsStaircase` with unified `EditorialNavbar` and `EditorialFooter`.
 */
export function EditorialSkillsPage() {
  const router = useRouter();
  const [activeDomain, setActiveDomain] = useState<SkillDomainId | null>(null);

  const handleSwitchToOs = () => {
    router.push("/os");
  };

  return (
    <LazyMotion features={loadMotionFeatures}>
      <div className="bg-editorial-bg text-editorial-text min-h-screen w-full overflow-x-clip font-sans transition-colors duration-300">
        <EditorialNavbar onSwitchToOs={handleSwitchToOs} sectionPrefix="/" />
        <main className="relative mx-auto max-w-7xl pt-20 sm:pt-24">
          <SkillsManifesto />
          <SkillsOrbField activeDomain={activeDomain} />
          <SkillsStaircase
            activeDomain={activeDomain}
            onSelectDomain={setActiveDomain}
          />
          <EditorialFooter sectionPrefix="/" />
        </main>
      </div>
    </LazyMotion>
  );
}
