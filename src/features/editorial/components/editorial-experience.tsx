"use client";

import * as React from "react";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useWindowStore } from "@/features/window-manager";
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

export interface EditorialExperienceProps {
  mode?: "overlay" | "page";
}

/**
 * Full 3D Interactive Editorial Portfolio experience ported 1:1 from
 * `threejs-portfolio-main` into Next.js 16 + React Three Fiber + @theme tokens.
 * Always rendered in its native Obsidian Dark palette and lazy-loaded strictly
 * on demand (`viewMode === "editorial"` or `/editorial`).
 */
export function EditorialExperience({
  mode = "overlay",
}: EditorialExperienceProps) {
  const router = useRouter();
  const setViewMode = useWindowStore((s) => s.setViewMode);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSwitchToOs = () => {
    setViewMode("os");
    if (mode === "page") {
      router.push("/");
    }
  };

  const wrapperClass =
    mode === "overlay"
      ? "bg-editorial-bg text-editorial-text fixed inset-0 z-[960] overflow-x-clip overflow-y-auto scroll-smooth font-sans transition-colors duration-300"
      : "bg-editorial-bg text-editorial-text min-h-screen w-full overflow-x-clip scroll-smooth font-sans transition-colors duration-300";

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="3D Editorial Portfolio View"
      className={wrapperClass}
    >
      <EditorialNavbar
        onSwitchToOs={handleSwitchToOs}
        scrollContainerRef={mode === "overlay" ? containerRef : undefined}
      />
      <main className="relative mx-auto max-w-7xl">
        <EditorialHero />
        <EditorialAbout
          scrollContainerRef={mode === "overlay" ? containerRef : undefined}
        />
        <EditorialProjects />
        <EditorialClients />
        <EditorialExperienceSection />
        <EditorialApproach />
        <EditorialFaq />
        <EditorialCta />
        <EditorialFooter />
      </main>
    </div>
  );
}
