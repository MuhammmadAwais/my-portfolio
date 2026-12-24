"use client";

import * as React from "react";
import { Suspense } from "react";
import { Center, ContactShadows, OrbitControls } from "@react-three/drei";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/viewport-canvas";
import { DemoComputer } from "@/features/editorial/components/demo-computer";

export interface ProjectDemoStageProps {
  texture: string;
  isLight: boolean;
}

/**
 * Isolated R3F `<Canvas>` stage for the Selected Work 3D studio computer.
 * Dynamically imported with `{ ssr: false }` to keep Three.js and `@react-three/drei`
 * completely out of the `/` initial SSR and critical boot chunks.
 */
export function ProjectDemoStage({ texture, isLight }: ProjectDemoStageProps) {
  return (
    <ViewportCanvas label="3D Project Demo Monitor">
      {isLight ? (
        <>
          <ambientLight intensity={1.55} />
          <hemisphereLight args={["#ffffff", "#d8cfc2", 1.1]} />
          <directionalLight position={[8, 12, 8]} intensity={1.35} />
          <directionalLight position={[-6, 4, 6]} intensity={0.45} />
        </>
      ) : (
        <>
          <ambientLight intensity={Math.PI} />
          <directionalLight position={[10, 10, 5]} />
        </>
      )}
      <Center>
        <Suspense fallback={<EditorialCanvasLoader />}>
          <group scale={2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
            <DemoComputer texture={texture} isLight={isLight} />
          </group>
        </Suspense>
      </Center>
      {isLight && (
        <ContactShadows
          position={[0, -2.55, 0]}
          opacity={0.32}
          scale={12}
          blur={2.2}
          far={6}
          color="#2c241d"
        />
      )}
      <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
    </ViewportCanvas>
  );
}
