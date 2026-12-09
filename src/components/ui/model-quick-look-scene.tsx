"use client";

import * as React from "react";
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, OrbitControls, RoundedBox, useGLTF } from "@react-three/drei";
import { useTheme } from "next-themes";
import type { Group } from "three";

export interface ModelQuickLookSceneProps {
  modelUrl?: string | null;
  isPaused?: boolean;
}

function GltfModelAsset({ url }: { url: string }) {
  const { scene } = useGLTF(url, "/draco/");
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function ProceduralDeveloperPass({
  isDark,
  isPaused,
}: {
  isDark: boolean;
  isPaused: boolean;
}) {
  const groupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (isPaused || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.45;
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.4) * 0.06;
  });

  const bodyColor = isDark ? "#1c2233" : "#e9eef8";
  const accentColor = isDark ? "#0a84ff" : "#007aff";
  const ringColor = isDark ? "#64d2ff" : "#0a84ff";

  return (
    <group ref={groupRef}>
      {/* Frosted Liquid-Glass Developer Pass Chassis */}
      <RoundedBox args={[1.85, 1.15, 0.08]} radius={0.11} smoothness={4}>
        <meshPhysicalMaterial
          color={bodyColor}
          roughness={0.22}
          metalness={0.35}
          clearcoat={0.9}
          clearcoatRoughness={0.15}
        />
      </RoundedBox>

      {/* Raised Sapphire Verification Chip */}
      <RoundedBox
        args={[0.38, 0.28, 0.03]}
        radius={0.04}
        smoothness={2}
        position={[-0.56, 0.14, 0.05]}
      >
        <meshStandardMaterial
          color={accentColor}
          roughness={0.2}
          metalness={0.7}
          emissive={accentColor}
          emissiveIntensity={0.35}
        />
      </RoundedBox>

      {/* Status Accent Bar */}
      <mesh position={[0.25, -0.3, 0.045]}>
        <boxGeometry args={[0.92, 0.055, 0.02]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Subtle Orbital Ring */}
      <mesh rotation={[Math.PI * 0.38, 0.25, 0]}>
        <torusGeometry args={[1.28, 0.014, 16, 80]} />
        <meshBasicMaterial color={ringColor} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Interactive 3D Quick Look viewer for custom `.glb` assets (`modelUrl`) or
 * a procedural 3D Liquid-Glass Developer Pass geometry when no `.glb` is set.
 */
export function ModelQuickLookScene({
  modelUrl = null,
  isPaused = false,
}: ModelQuickLookSceneProps) {
  const { resolvedTheme } = useTheme();
  const isDark = (resolvedTheme ?? "dark") === "dark";

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isPaused ? "demand" : "always"}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0.2, 3.6], fov: 38 }}
      className="h-full w-full"
    >
      <ambientLight intensity={isDark ? 0.8 : 1.15} />
      <directionalLight position={[4, 4, 4]} intensity={1.4} />
      <directionalLight
        position={[-4, -2, -3]}
        intensity={0.65}
        color="#64d2ff"
      />

      {modelUrl ? (
        <Suspense fallback={null}>
          <GltfModelAsset url={modelUrl} />
        </Suspense>
      ) : (
        <ProceduralDeveloperPass isDark={isDark} isPaused={isPaused} />
      )}

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
