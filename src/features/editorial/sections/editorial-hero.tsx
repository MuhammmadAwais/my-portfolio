"use client";

import * as React from "react";
import { useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { calculateEditorialHeroSizes } from "@/features/editorial/data/editorial-data";
import { EditorialButton } from "@/features/editorial/components/editorial-ui";
import { EditorialSpotlight } from "@/features/editorial/components/editorial-spotlight";

const HeroCanvasStage = dynamic(
  () =>
    import("@/features/editorial/components/hero-canvas-stage").then(
      (mod) => mod.HeroCanvasStage
    ),
  { ssr: false }
);

function subscribeResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getViewportWidth() {
  return typeof window === "undefined" ? 1280 : window.innerWidth;
}

const emptySubscribe = () => () => {};

export function EditorialHero() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  const width = useSyncExternalStore(
    subscribeResize,
    getViewportWidth,
    () => 1280
  );

  const isSmall = width <= 440;
  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;

  const sizes = calculateEditorialHeroSizes(isSmall, isMobile, isTablet);

  return (
    <section className="relative flex min-h-screen w-full flex-col" id="home">
      {/* Full-bleed Backdrop: Volumetric Dark-Room Beams (Dark) + Daylight Architectural Studio (Light) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 overflow-hidden"
      >
        <div className="block dark:hidden">
          <div className="editorial-hero-studio-light absolute inset-0" />
          <EditorialSpotlight
            className="-top-36 -left-16 h-screen md:-top-20 md:-left-28"
            tone="daylight-sun"
          />
          <EditorialSpotlight
            className="top-12 left-full h-[78vh] w-[52vw]"
            tone="daylight-petrol"
          />
          <EditorialSpotlight
            className="top-32 left-72 h-[72vh] w-[46vw]"
            tone="daylight-petrol"
          />
        </div>
        <div className="hidden dark:block">
          <EditorialSpotlight
            className="-top-40 -left-10 h-screen md:-top-20 md:-left-32"
            tone="white"
          />
          <EditorialSpotlight
            className="top-10 left-full h-[80vh] w-[50vw]"
            tone="accent"
          />
          <EditorialSpotlight
            className="top-28 left-80 h-[80vh] w-[50vw]"
            tone="slate"
          />
        </div>
        <div className="editorial-hero-grid absolute inset-0" />
      </div>

      <div className="editorial-c-space relative z-10 mx-auto mt-24 flex w-full flex-col items-center gap-3 sm:mt-36">
        <p className="text-editorial-text-700 text-center text-xl font-medium tracking-[-0.02em] sm:text-3xl">
          Hi, I&apos;m{" "}
          <span className="text-editorial-text font-semibold">Awais</span>
        </p>
        <h1 className="editorial-hero-tag text-balance">
          Building Interfaces{" "}
          <em className="editorial-serif-accent cursor-default">
            That Convert
          </em>
        </h1>
      </div>

      <div className="absolute inset-0 z-[1] h-full w-full">
        <HeroCanvasStage isLight={isLight} isMobile={isMobile} sizes={sizes} />
      </div>

      <div className="editorial-c-space absolute right-0 bottom-7 left-0 z-20 w-full">
        <a href="#about" className="mx-auto block w-fit">
          <EditorialButton name="Let's work together" isBeam />
        </a>
      </div>
    </section>
  );
}
