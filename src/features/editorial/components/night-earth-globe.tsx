"use client";

import * as React from "react";
import { Suspense, useMemo, useRef, useSyncExternalStore } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useTheme } from "next-themes";
import type * as THREE from "three";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/viewport-canvas";

const emptySubscribe = () => () => {};

function latLngToVector3(
  lat: number,
  lng: number,
  radius: number
): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

function EarthMesh({ isLight }: { isLight: boolean }) {
  const globeRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const surfaceUrl = isLight
    ? "/editorial/textures/earth/earth-day.webp"
    : "/editorial/textures/earth/earth-night.webp";

  const [surfaceMap, topologyMap] = useTexture([
    surfaceUrl,
    "/editorial/textures/earth/earth-topology.webp",
  ]);

  // Beacon positioned over Pakistan (31.5° N, 74.3° E)
  const beaconPos = useMemo(() => latLngToVector3(31.52, 74.35, 2.04), []);

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.35;
      pulseRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={globeRef} rotation={[0.28, -2.75, 0]}>
      {/* Adaptive Globe Surface: Daylight Blue Marble Earth (Light) vs City-Lights Night Earth (Dark) */}
      <mesh>
        <sphereGeometry args={[2, 48, 48]} />
        {isLight ? (
          <meshStandardMaterial
            key="daylight-blue-marble-earth"
            map={surfaceMap}
            bumpMap={topologyMap}
            bumpScale={0.055}
            roughness={0.78}
            metalness={0.06}
          />
        ) : (
          <meshStandardMaterial
            key="night-earth"
            map={surfaceMap}
            bumpMap={topologyMap}
            bumpScale={0.04}
            roughness={0.75}
            metalness={0.12}
            emissiveMap={surfaceMap}
            emissive="#ffffff"
            emissiveIntensity={0.65}
          />
        )}
      </mesh>

      {/* Latitude/longitude graticule wireframe */}
      <mesh>
        <sphereGeometry args={[2.012, 24, 16]} />
        <meshBasicMaterial
          color={isLight ? "#ffffff" : "#4ea2be"}
          wireframe
          transparent
          opacity={isLight ? 0.08 : 0.08}
        />
      </mesh>

      {/* Location beacon marker (Pakistan) */}
      <group position={beaconPos}>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color={isLight ? "#22c55e" : "#30d158"} />
        </mesh>
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.105, 16, 16]} />
          <meshBasicMaterial
            color={isLight ? "#22c55e" : "#30d158"}
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Self-hosted 3D Globe adapting to theme:
 * - Light Mode: Daylight NASA Blue Marble satellite earth with topographic bump relief
 * - Dark Mode: Night-Earth city lights globe
 */
export function NightEarthGlobe() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  return (
    <ViewportCanvas
      label={isLight ? "Daylight Earth Globe" : "Night Earth Globe"}
      camera={{ position: [0, 0, 5.9], fov: 42 }}
      containerClassName="h-[326px] w-[326px] max-w-full"
    >
      {isLight ? (
        <>
          <ambientLight intensity={1.05} />
          <hemisphereLight args={["#ffffff", "#d0dce4", 0.7]} />
          <directionalLight position={[6, 5, 7]} intensity={1.55} />
          <directionalLight position={[-5, -3, 4]} intensity={0.4} />
        </>
      ) : (
        <>
          <ambientLight intensity={0.9} />
          <directionalLight position={[6, 4, 6]} intensity={1.3} />
        </>
      )}
      <Suspense fallback={<EditorialCanvasLoader />}>
        <EarthMesh isLight={isLight} />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </ViewportCanvas>
  );
}
