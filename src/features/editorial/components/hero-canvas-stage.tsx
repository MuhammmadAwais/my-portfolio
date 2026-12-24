"use client";

import * as React from "react";
import { Suspense } from "react";
import { ContactShadows, PerspectiveCamera } from "@react-three/drei";
import type { calculateEditorialHeroSizes } from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/viewport-canvas";
import {
  FloatingCube,
  FloatingReactLogo,
  FloatingRings,
  HackerRoom,
  HeroCamera,
  LocalTargetStand,
} from "@/features/editorial/components/hero-scene-models";

export interface HeroCanvasStageProps {
  isLight: boolean;
  isMobile: boolean;
  sizes: ReturnType<typeof calculateEditorialHeroSizes>;
  onReady?: () => void;
  onActiveChange?: (active: boolean) => void;
  dpr?: [number, number] | number;
  enableShadows?: boolean;
}

/**
 * Isolated R3F `<Canvas>` stage for the Hero 3D workstation, dynamically
 * imported with `{ ssr: false }` so the `/` Hero SSR HTML paints immediately
 * with zero Three.js in the critical SSR/LCP shell.
 */
export function HeroCanvasStage({
  isLight,
  isMobile,
  sizes,
  onReady,
  onActiveChange,
  dpr = isMobile ? 1 : [1, 1.5],
  enableShadows = !isMobile,
}: HeroCanvasStageProps) {
  return (
    <ViewportCanvas
      label="3D Workstation Hero"
      dpr={dpr}
      onReady={onReady}
      onActiveChange={onActiveChange}
      eagerMount
    >
      <Suspense fallback={<EditorialCanvasLoader />}>
        <PerspectiveCamera makeDefault position={[0, 0, 30]} />

        <HeroCamera isMobile={isMobile}>
          <HackerRoom
            isLight={isLight}
            scale={sizes.deskScale}
            position={sizes.deskPosition}
            rotation={[0.1, -Math.PI, 0]}
          />
          {isLight && enableShadows && (
            <ContactShadows
              position={[
                sizes.deskPosition[0],
                sizes.deskPosition[1] - 0.12,
                0,
              ]}
              opacity={0.32}
              scale={22}
              blur={2.4}
              far={12}
              color="#2c241d"
            />
          )}
        </HeroCamera>

        <group>
          <LocalTargetStand position={sizes.targetPosition} />
          <FloatingReactLogo position={sizes.reactLogoPosition} />
          <FloatingRings position={sizes.ringPosition} />
          <FloatingCube position={sizes.cubePosition} />
        </group>

        {isLight ? (
          <>
            <ambientLight intensity={1.75} />
            <hemisphereLight args={["#ffffff", "#e5dcd1", 1.15]} />
            <directionalLight position={[10, 14, 12]} intensity={1.25} />
            <directionalLight position={[-8, 6, 8]} intensity={0.45} />
          </>
        ) : (
          <>
            <ambientLight intensity={1} />
            <directionalLight position={[10, 10, 10]} intensity={0.5} />
          </>
        )}
      </Suspense>
    </ViewportCanvas>
  );
}
