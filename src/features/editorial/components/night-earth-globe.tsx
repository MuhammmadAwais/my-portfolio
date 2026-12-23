"use client";

import * as React from "react";
import { Suspense, useMemo, useRef, useSyncExternalStore } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";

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

  const [nightMap, topologyMap] = useTexture([
    "/editorial/textures/earth/earth-night.jpg",
    "/editorial/textures/earth/earth-topology.png",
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
    <group ref={globeRef} rotation={[0.25, -2.35, 0]}>
      {/* Adaptive Globe Surface: Daylight Sculpted Ceramic (Light) vs City-Lights Night Earth (Dark) */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        {isLight ? (
          <meshStandardMaterial
            key="daylight-ceramic-earth"
            color="#d8e2e8"
            bumpMap={topologyMap}
            bumpScale={0.085}
            roughnessMap={topologyMap}
            roughness={0.8}
            metalness={0.08}
          />
        ) : (
          <meshStandardMaterial
            key="night-earth"
            map={nightMap}
            bumpMap={topologyMap}
            bumpScale={0.04}
            roughness={0.75}
            metalness={0.12}
            emissiveMap={nightMap}
            emissive="#ffffff"
            emissiveIntensity={0.65}
          />
        )}
      </mesh>

      {/* Latitude/longitude graticule wireframe */}
      <mesh>
        <sphereGeometry args={[2.012, 24, 16]} />
        <meshBasicMaterial
          color={isLight ? "#246179" : "#4ea2be"}
          wireframe
          transparent
          opacity={isLight ? 0.15 : 0.08}
        />
      </mesh>

      {/* Location beacon marker (Pakistan) */}
      <group position={beaconPos}>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color={isLight ? "#1f8a3d" : "#30d158"} />
        </mesh>
        <mesh ref={pulseRef}>
          <sphereGeometry args={[0.105, 16, 16]} />
          <meshBasicMaterial
            color={isLight ? "#1f8a3d" : "#30d158"}
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Self-hosted 3D Globe adapting to theme:
 * - Light Mode: Daylight sculpted ceramic earth with topological relief & petrol graticule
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
      label={isLight ? "Daylight Studio Globe" : "Night Earth Globe"}
      camera={{ position: [0, 0, 5.9], fov: 42 }}
      containerClassName="h-[326px] w-[326px] max-w-full"
    >
      {isLight ? (
        <>
          <ambientLight intensity={1.1} />
          <hemisphereLight args={["#ffffff", "#c5d2da", 1.2]} />
          <directionalLight position={[6, 5, 6]} intensity={1.5} />
          <directionalLight position={[-5, -3, 4]} intensity={0.45} />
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
