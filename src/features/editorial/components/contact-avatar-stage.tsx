"use client";

import * as React from "react";
import { Suspense } from "react";
import { OrbitControls } from "@react-three/drei";
import type { DeveloperAnimationName } from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";
import {
  DeveloperAvatar,
  type AvatarReactionMood,
} from "@/features/editorial/components/developer-avatar";

export interface ContactAvatarStageProps {
  animationName: DeveloperAnimationName;
  mood: AvatarReactionMood;
  impulseKey: number;
}

/**
 * Lazy-loaded 3D Developer Avatar stage for `/contact`.
 * Matches the Work Experience studio lighting while reacting live to form
 * focus, typing, messaging, validation/API errors, and successful delivery.
 */
export function ContactAvatarStage({
  animationName,
  mood,
  impulseKey,
}: ContactAvatarStageProps) {
  return (
    <ViewportCanvas
      label="Interactive 3D Developer Avatar"
      camera={{ position: [0, 0.1, 6.2], fov: 46 }}
    >
      <ambientLight intensity={7} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
      <directionalLight position={[10, 10, 10]} intensity={1} />
      <OrbitControls
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
        target={[0, -0.05, 0]}
      />

      <Suspense fallback={<EditorialCanvasLoader />}>
        <DeveloperAvatar
          position-y={-1.95}
          scale={2.15}
          animationName={animationName}
          mood={mood}
          impulseKey={impulseKey}
        />
      </Suspense>
    </ViewportCanvas>
  );
}
