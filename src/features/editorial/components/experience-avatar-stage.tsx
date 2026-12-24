"use client";

import * as React from "react";
import { Suspense } from "react";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import type { DeveloperAnimationName } from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/viewport-canvas";
import { DeveloperAvatar } from "@/features/editorial/components/developer-avatar";

export interface ExperienceAvatarStageProps {
  isLight: boolean;
  animationName: DeveloperAnimationName;
}

/**
 * Isolated R3F `<Canvas>` stage for the Work Experience 3D Developer Avatar.
 * Dynamically imported with `{ ssr: false }` to keep Three.js and FBX/GLB loaders
 * out of the `/` initial SSR and critical boot chunks.
 */
export function ExperienceAvatarStage({
  isLight,
  animationName,
}: ExperienceAvatarStageProps) {
  return (
    <ViewportCanvas label="3D Developer Avatar">
      {isLight ? (
        <>
          <ambientLight intensity={1.75} />
          <hemisphereLight args={["#ffffff", "#dcd3c6", 1.05]} />
          <directionalLight position={[6, 10, 8]} intensity={1.45} />
          <directionalLight position={[-6, 4, -4]} intensity={0.5} />
        </>
      ) : (
        <>
          <ambientLight intensity={7} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
          <directionalLight position={[10, 10, 10]} intensity={1} />
        </>
      )}
      <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

      <Suspense fallback={<EditorialCanvasLoader />}>
        <DeveloperAvatar
          position-y={-3}
          scale={3}
          animationName={animationName}
        />
        {isLight && (
          <ContactShadows
            position={[0, -3.02, 0]}
            opacity={0.32}
            scale={8}
            blur={2.1}
            far={6}
            color="#2c241d"
          />
        )}
      </Suspense>
    </ViewportCanvas>
  );
}
