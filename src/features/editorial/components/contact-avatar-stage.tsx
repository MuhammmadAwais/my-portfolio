"use client";

import * as React from "react";
import { Suspense, useSyncExternalStore } from "react";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { useTheme } from "next-themes";
import type { DeveloperAnimationName } from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/viewport-canvas";
import {
  DeveloperAvatar,
  type AvatarReactionMood,
} from "@/features/editorial/components/developer-avatar";

export interface ContactAvatarStageProps {
  animationName: DeveloperAnimationName;
  mood: AvatarReactionMood;
  impulseKey: number;
}

const emptySubscribe = () => () => {};

/**
 * Lazy-loaded 3D Developer Avatar stage for `/contact`.
 * Adapts lighting cleanly between Light Mode studio illumination and Dark Mode
 * dramatic stage lighting while reacting live to form focus, typing, errors, and delivery.
 */
export function ContactAvatarStage({
  animationName,
  mood,
  impulseKey,
}: ContactAvatarStageProps) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  return (
    <ViewportCanvas
      label="Interactive 3D Developer Avatar"
      camera={{ position: [0, 0, 6.4], fov: 46 }}
    >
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
      <OrbitControls
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
        target={[0, -0.15, 0]}
      />

      <Suspense fallback={<EditorialCanvasLoader />}>
        <DeveloperAvatar
          position-y={-1.95}
          scale={1.85}
          animationName={animationName}
          mood={mood}
          impulseKey={impulseKey}
        />
        {isLight && (
          <ContactShadows
            position={[0, -1.98, 0]}
            opacity={0.3}
            scale={7}
            blur={2}
            far={5}
            color="#2c241d"
          />
        )}
      </Suspense>
    </ViewportCanvas>
  );
}
