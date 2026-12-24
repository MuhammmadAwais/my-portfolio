"use client";

import * as React from "react";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import type * as THREE from "three";

export interface ContactGlobeSceneProps {
  isPaused?: boolean;
}

const GLOBE_RADIUS = 2;
// Lahore / Pakistan coordinates (31.5204° N, 74.3587° E)
const HOME_LAT = 31.5204;
const HOME_LON = 74.3587;

function latLonToTuple(
  lat: number,
  lon: number,
  radius: number
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

function NightEarthGlobeMesh({ isPaused }: { isPaused: boolean }) {
  const globeRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const [nightMap, topologyMap] = useTexture([
    "/editorial/textures/earth/earth-night.webp",
    "/editorial/textures/earth/earth-topology.webp",
  ]);

  const beaconPos = useMemo(
    () => latLonToTuple(HOME_LAT, HOME_LON, GLOBE_RADIUS + 0.04),
    []
  );

  useFrame((state, delta) => {
    if (isPaused) return;
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.35;
      pulseRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={globeRef} rotation={[0.25, -2.35, 0]}>
      {/* Night-earth textured globe with topological relief */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
        <meshStandardMaterial
          map={nightMap}
          bumpMap={topologyMap}
          bumpScale={0.04}
          roughness={0.75}
          metalness={0.12}
          emissiveMap={nightMap}
          emissive="#ffffff"
          emissiveIntensity={0.65}
        />
      </mesh>

      {/* Subtle latitude/longitude graticule wireframe */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS + 0.012, 24, 16]} />
        <meshBasicMaterial
          color="#4ea2be"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Pulsing Beacon Pin at Pakistan (UTC+5) */}
      <group position={beaconPos}>
        <mesh>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#30d158" />
        </mesh>
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshBasicMaterial color="#30d158" transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

function ContactGlobeDisposalGuard() {
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    return () => {
      try {
        gl.renderLists.dispose();
        gl.dispose();
        const ctx = gl.getContext?.();
        if (ctx && !ctx.isContextLost()) {
          gl.forceContextLoss?.();
        }
      } catch {
        // Context already released by browser
      }
    };
  }, [gl]);

  return null;
}

/**
 * Self-hosted realistic Night-Earth 3D Location & Timezone Globe for
 * `ContactWindow`, using optimized WebP Earth textures, capped DPR,
 * and deterministic WebGL renderer/context disposal on window close.
 */
export function ContactGlobeScene({
  isPaused = false,
}: ContactGlobeSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isPaused ? "demand" : "always"}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0, 5.9], fov: 42 }}
      className="h-full w-full"
    >
      <ContactGlobeDisposalGuard />
      <ambientLight intensity={0.95} />
      <directionalLight position={[6, 4, 6]} intensity={1.3} />

      <Suspense fallback={null}>
        <NightEarthGlobeMesh isPaused={isPaused} />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
      />
    </Canvas>
  );
}
