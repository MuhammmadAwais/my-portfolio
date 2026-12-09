"use client";

import * as React from "react";
import { Suspense, useSyncExternalStore } from "react";
import { PerspectiveCamera } from "@react-three/drei";
import { calculateEditorialHeroSizes } from "@/features/editorial/data/editorial-data";
import {
  EditorialButton,
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";
import {
  FloatingCube,
  FloatingReactLogo,
  FloatingRings,
  HackerRoom,
  HeroCamera,
  LocalTargetStand,
} from "@/features/editorial/components/hero-scene-models";

function subscribeResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getViewportWidth() {
  return typeof window === "undefined" ? 1280 : window.innerWidth;
}

export function EditorialHero() {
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
      <div className="editorial-c-space mx-auto mt-20 flex w-full flex-col gap-3 sm:mt-36">
        <p className="text-editorial-text text-center text-xl font-medium sm:text-3xl">
          Hi, I am Awais <span className="waving-hand">👋</span>
        </p>
        <p className="editorial-hero-tag editorial-gray-gradient">
          Building Products &amp; Brands
        </p>
      </div>

      <div className="absolute inset-0 h-full w-full">
        <ViewportCanvas label="3D Workstation Hero">
          <Suspense fallback={<EditorialCanvasLoader />}>
            <PerspectiveCamera makeDefault position={[0, 0, 30]} />

            <HeroCamera isMobile={isMobile}>
              <HackerRoom
                scale={sizes.deskScale}
                position={sizes.deskPosition}
                rotation={[0.1, -Math.PI, 0]}
              />
            </HeroCamera>

            <group>
              <LocalTargetStand position={sizes.targetPosition} />
              <FloatingReactLogo position={sizes.reactLogoPosition} />
              <FloatingRings position={sizes.ringPosition} />
              <FloatingCube position={sizes.cubePosition} />
            </group>

            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 10]} intensity={0.5} />
          </Suspense>
        </ViewportCanvas>
      </div>

      <div className="editorial-c-space absolute right-0 bottom-7 left-0 z-10 w-full">
        <a href="#about" className="mx-auto block w-fit">
          <EditorialButton
            name="Let's work together"
            isBeam
            containerClass="w-full sm:w-fit sm:min-w-96"
          />
        </a>
      </div>
    </section>
  );
}
