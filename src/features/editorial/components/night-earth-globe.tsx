"use client";

import * as React from "react";
import { Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";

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

function NightEarthMesh() {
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
      {/* Night-earth textured globe with topological relief */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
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
        <sphereGeometry args={[2.012, 24, 16]} />
        <meshBasicMaterial
          color="#6ba8ff"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Soft atmospheric rim glow */}
      <mesh>
        <sphereGeometry args={[2.13, 48, 48]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Location beacon marker */}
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

/**
 * Self-hosted realistic Night-Earth 3D Globe replacing `react-globe.gl`
 * (zero `unpkg.com` requests, CSP-safe, native R3F).
 */
export function NightEarthGlobe() {
  return (
    <ViewportCanvas
      label="Night Earth Globe"
      camera={{ position: [0, 0, 5.6], fov: 42 }}
      containerClassName="h-[326px] w-[326px] max-w-full"
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 4, 6]} intensity={1.3} />
      <Suspense fallback={<EditorialCanvasLoader />}>
        <NightEarthMesh />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </ViewportCanvas>
  );
}
