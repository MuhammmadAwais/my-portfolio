"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LazyMotion } from "motion/react";
import { EditorialNavbar } from "@/features/editorial/sections/editorial-navbar";
import { EditorialFooter } from "@/features/editorial/sections/editorial-footer";
import { SkillsManifesto } from "@/features/editorial/components/skills-manifesto";
import { SkillsStaircase } from "@/features/editorial/components/skills-staircase";
import {
  SKILL_ORBS,
  type SkillDomainId,
} from "@/features/editorial/data/skills-data";
import { cn } from "@/lib/utils";

const loadMotionFeatures = () =>
  import("@/features/editorial/components/motion-features").then(
    (mod) => mod.default
  );

function SkillsOrbStaticPreview({
  activeDomain,
}: {
  activeDomain: SkillDomainId | null;
}) {
  return (
    <section
      aria-label="Interactive 3D technology stack"
      className="editorial-c-space border-editorial-elevated border-t py-14 sm:py-20"
    >
      <h2 className="text-editorial-text mb-4 text-center text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
        Tech{" "}
        <em className="font-display text-editorial-accent-bright text-[1.12em] font-normal italic">
          Stack
        </em>
      </h2>
      <div className="flex h-[470px] w-full items-center justify-center sm:h-[520px] lg:h-[560px]">
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-5 px-4 sm:grid-cols-5 md:grid-cols-7">
          {SKILL_ORBS.map((orb) => {
            const isHighlighted =
              activeDomain !== null && orb.domainId === activeDomain;
            const isDimmed =
              activeDomain !== null && orb.domainId !== activeDomain;
            return (
              <div
                key={orb.id}
                className={cn(
                  "border-editorial-elevated bg-editorial-surface mx-auto flex size-20 items-center justify-center rounded-full border p-4 transition-all duration-300",
                  isHighlighted && "border-editorial-accent-bright scale-105",
                  isDimmed && "opacity-45"
                )}
              >
                <Image
                  src={orb.icon}
                  alt={orb.name}
                  width={44}
                  height={44}
                  loading="lazy"
                  className="size-11 object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>
      <div className="mx-auto mt-2 min-h-[2.75rem] max-w-4xl pt-2" />
    </section>
  );
}

const SkillsOrbField = dynamic(
  () =>
    import("@/features/editorial/components/skills-orb-field").then(
      (mod) => mod.SkillsOrbField
    ),
  { ssr: false }
);

/**
 * Dedicated `/skills` route shell pairing the luxury Swiss `SkillsManifesto`,
 * single-canvas 3D magnetic repulsion `SkillsOrbField` (deferred until first
 * user intent on `<768px` mobile to keep TBT at 0ms), and 4-column staggered
 * `SkillsStaircase` with unified `EditorialNavbar` and `EditorialFooter`.
 */
export function EditorialSkillsPage() {
  const router = useRouter();
  const [activeDomain, setActiveDomain] = useState<SkillDomainId | null>(null);
  const [mount3DOrbs, setMount3DOrbs] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (isDesktop) {
      let idleId: number | null = null;
      let timerId: number | null = null;
      const activate = () => setMount3DOrbs(true);
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(activate, { timeout: 600 });
      } else {
        timerId = window.setTimeout(activate, 120);
      }
      return () => {
        if (
          idleId !== null &&
          typeof window.cancelIdleCallback === "function"
        ) {
          window.cancelIdleCallback(idleId);
        }
        if (timerId !== null) window.clearTimeout(timerId);
      };
    }

    // Mobile (<768px): hydrate 3D physics arena on first user intent (0ms boot TBT)
    const onIntent = () => setMount3DOrbs(true);
    const opts: AddEventListenerOptions = { once: true, passive: true };
    window.addEventListener("pointerdown", onIntent, opts);
    window.addEventListener("touchstart", onIntent, opts);
    window.addEventListener("scroll", onIntent, opts);
    window.addEventListener("keydown", onIntent, { once: true });
    return () => {
      window.removeEventListener("pointerdown", onIntent);
      window.removeEventListener("touchstart", onIntent);
      window.removeEventListener("scroll", onIntent);
      window.removeEventListener("keydown", onIntent);
    };
  }, []);

  const handleSwitchToOs = () => {
    router.push("/os");
  };

  return (
    <LazyMotion features={loadMotionFeatures}>
      <div className="bg-editorial-bg text-editorial-text min-h-screen w-full overflow-x-clip font-sans transition-colors duration-300">
        <EditorialNavbar onSwitchToOs={handleSwitchToOs} sectionPrefix="/" />
        <main className="relative mx-auto max-w-7xl pt-20 sm:pt-24">
          <SkillsManifesto />
          {mount3DOrbs ? (
            <SkillsOrbField activeDomain={activeDomain} />
          ) : (
            <SkillsOrbStaticPreview activeDomain={activeDomain} />
          )}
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
