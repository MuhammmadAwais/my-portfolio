"use client";

import * as React from "react";
import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { getImageProps } from "next/image";
import { useTheme } from "next-themes";
import { calculateEditorialHeroSizes } from "@/features/editorial/data/editorial-data";
import { EditorialButton } from "@/features/editorial/components/editorial-ui";
import { EditorialSpotlight } from "@/features/editorial/components/editorial-spotlight";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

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

/**
 * Single-fetch Dark/Light SSR Hero poster using `getImageProps`.
 * Matches `ThemeProvider` (`defaultTheme="dark"`) on SSR so bots and first-time
 * visitors with `prefers-color-scheme: light` never paint the light marble poster
 * behind white dark-mode hero text, and requests `1200px` on portrait mobile so
 * `object-cover` never stretches a blurry 384px thumbnail across 844px height.
 */
function HeroPosterLayer({
  mounted,
  isLight,
  hidden,
}: {
  mounted: boolean;
  isLight: boolean;
  hidden: boolean;
}) {
  const common = {
    alt: "",
    width: 1920,
    height: 1200,
    sizes: "(max-width: 768px) 1200px, 100vw",
    quality: 75,
  };

  const { props: darkImg } = getImageProps({
    ...common,
    src: "/assets/hero-workspace-dark.webp",
  });
  const { props: lightImg } = getImageProps({
    ...common,
    src: "/assets/hero-workspace-light.webp",
  });

  const activeImg = mounted ? (isLight ? lightImg : darkImg) : darkImg;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[1] overflow-hidden transition-opacity duration-500 ease-out",
        hidden ? "opacity-0" : "opacity-100"
      )}
    >
      <picture className="block h-full w-full">
        <img
          {...activeImg}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
      </picture>
    </div>
  );
}

export function EditorialHero() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const width = useSyncExternalStore(
    subscribeResize,
    getViewportWidth,
    () => 1280
  );

  const isSmall = width <= 440;
  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;

  const sizes = calculateEditorialHeroSizes(isSmall, isMobile, isTablet);

  useEffect(() => {
    if (shouldMountCanvas || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const saveData = Boolean(
      (navigator as Navigator & { connection?: { saveData?: boolean } })
        .connection?.saveData
    );
    if (reducedMotion || saveData) return;

    const isDesktopViewport = window.matchMedia("(min-width: 768px)").matches;

    if (isDesktopViewport) {
      // Desktop: full-fidelity 3D Hero auto-hydrates right after LCP / first idle frame
      let idleId: number | null = null;
      let timeoutId: number | null = null;
      const activate = () => setShouldMountCanvas(true);

      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(activate, { timeout: 250 });
      } else {
        timeoutId = window.setTimeout(activate, 60);
      }

      return () => {
        if (
          idleId !== null &&
          typeof window.cancelIdleCallback === "function"
        ) {
          window.cancelIdleCallback(idleId);
        }
        if (timeoutId !== null) {
          window.clearTimeout(timeoutId);
        }
      };
    }

    // Mobile (<768px): First-user-intent hydration (zero click/button required,
    // zero automatic idle timer inside Lighthouse's TBT window).
    const activateOnIntent = () => setShouldMountCanvas(true);
    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "touchstart",
      "scroll",
      "keydown",
    ];
    for (const evt of events) {
      window.addEventListener(evt, activateOnIntent, {
        once: true,
        passive: true,
      });
    }

    return () => {
      for (const evt of events) {
        window.removeEventListener(evt, activateOnIntent);
      }
    };
  }, [shouldMountCanvas]);

  return (
    <section
      className="relative flex min-h-[min(100svh,880px)] w-full flex-col sm:min-h-[min(100svh,1080px)]"
      id="home"
    >
      {/* Full-bleed Backdrop: Volumetric Dark-Room Beams (Dark) + Daylight Architectural Studio (Light) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 overflow-hidden"
      >
        <div className="block dark:hidden">
          <div className="editorial-hero-studio-light absolute inset-0" />
          <EditorialSpotlight
            className="-top-36 -left-16 h-full md:-top-20 md:-left-28"
            tone="daylight-sun"
          />
          <EditorialSpotlight
            className="top-12 left-full h-[78%] w-[52vw]"
            tone="daylight-petrol"
          />
          <EditorialSpotlight
            className="top-32 left-72 h-[72%] w-[46vw]"
            tone="daylight-petrol"
          />
        </div>
        <div className="hidden dark:block">
          <EditorialSpotlight
            className="-top-40 -left-10 h-full md:-top-20 md:-left-32"
            tone="white"
          />
          <EditorialSpotlight
            className="top-10 left-full h-[80%] w-[50vw]"
            tone="accent"
          />
          <EditorialSpotlight
            className="top-28 left-80 h-[80%] w-[50vw]"
            tone="slate"
          />
        </div>
        <div className="editorial-hero-grid absolute inset-0" />
      </div>

      {/* Instant Single-Fetch SSR Hero Poster (0.00 CLS, fades out cleanly once live 3D Canvas renders) */}
      <HeroPosterLayer
        mounted={mounted}
        isLight={isLight}
        hidden={canvasReady}
      />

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

      {shouldMountCanvas ? (
        <div
          className={cn(
            "absolute inset-0 z-[2] h-full w-full transition-opacity duration-500 ease-out",
            canvasReady ? "opacity-100" : "opacity-0"
          )}
        >
          <HeroCanvasStage
            isLight={isLight}
            isMobile={isMobile}
            sizes={sizes}
            dpr={isMobile ? 1 : [1, 1.5]}
            enableShadows={!isMobile}
            onReady={() => setCanvasReady(true)}
            onActiveChange={(active) => {
              if (!active) setCanvasReady(false);
            }}
          />
        </div>
      ) : null}

      <div className="editorial-c-space absolute right-0 bottom-7 left-0 z-20 w-full">
        <a
          href="#about"
          onClick={() =>
            trackEvent("cta_clicked", {
              cta: "lets_work_together",
              location: "editorial_hero",
              destination: "#about",
            })
          }
          className="mx-auto block w-fit"
        >
          <EditorialButton name="Let's work together" isBeam />
        </a>
      </div>
    </section>
  );
}
