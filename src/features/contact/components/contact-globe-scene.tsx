"use client";

import * as React from "react";
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useTheme } from "next-themes";
import { Vector3, type Mesh } from "three";

export interface ContactGlobeSceneProps {
  isPaused?: boolean;
}

const GLOBE_RADIUS = 1.08;
const DOT_COUNT = 950;
// Lahore / Pakistan coordinates (31.5204° N, 74.3587° E)
const HOME_LAT = 31.5204;
const HOME_LON = 74.3587;

function latLonToVector3(lat: number, lon: number, radius: number): Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new Vector3(x, y, z);
}

function GlobeContent({
  isDark,
  isPaused,
}: {
  isDark: boolean;
  isPaused: boolean;
}) {
  const beaconPulseRef = useRef<Mesh>(null);

  const dotPositions = useMemo(() => {
    const arr = new Float32Array(DOT_COUNT * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOT_COUNT; i += 1) {
      const y = 1 - (i / (DOT_COUNT - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;
      arr[i * 3] = x * (GLOBE_RADIUS + 0.02);
      arr[i * 3 + 1] = y * (GLOBE_RADIUS + 0.02);
      arr[i * 3 + 2] = z * (GLOBE_RADIUS + 0.02);
    }
    return arr;
  }, []);

  const beaconPosition = useMemo(
    () => latLonToVector3(HOME_LAT, HOME_LON, GLOBE_RADIUS + 0.045),
    []
  );

  useFrame((state) => {
    if (isPaused || !beaconPulseRef.current) return;
    const wave = (Math.sin(state.clock.elapsedTime * 3.2) + 1) * 0.5;
    const scale = 1 + wave * 0.85;
    beaconPulseRef.current.scale.setScalar(scale);
  });

  const coreColor = isDark ? "#111827" : "#dbe6fa";
  const dotColor = isDark ? "#64d2ff" : "#007aff";
  const ringColor = isDark ? "#0a84ff" : "#0066cc";
  const beaconColor = "#30d158";

  return (
    <group rotation={[0.3, -2.3, 0]}>
      {/* Metallic / Translucent Core Sphere */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <meshPhysicalMaterial
          color={coreColor}
          roughness={0.35}
          metalness={0.4}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Latitude/Longitude Dot Matrix */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dotPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={dotColor}
          size={0.024}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.85 : 0.72}
        />
      </points>

      {/* Orbital Meridian & Equatorial Arcs */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.09, 0.008, 12, 96]} />
        <meshBasicMaterial color={ringColor} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[0.45, 0.6, 0]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.14, 0.006, 12, 96]} />
        <meshBasicMaterial color={dotColor} transparent opacity={0.22} />
      </mesh>

      {/* Pulsing Beacon Pin at Pakistan (UTC+5) */}
      <group position={beaconPosition}>
        <mesh>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial
            color={beaconColor}
            emissive={beaconColor}
            emissiveIntensity={1.4}
          />
        </mesh>
        <mesh ref={beaconPulseRef}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial
            color={beaconColor}
            transparent
            opacity={0.32}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Procedural WebGL 3D Location & Timezone Globe for `ContactWindow`, loaded
 * strictly behind `next/dynamic(..., { ssr: false })` and `Scene3DBoundary`.
 */
export function ContactGlobeScene({
  isPaused = false,
}: ContactGlobeSceneProps) {
  const { resolvedTheme } = useTheme();
  const isDark = (resolvedTheme ?? "dark") === "dark";

  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={isPaused ? "demand" : "always"}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0.25, 3.05], fov: 40 }}
      className="h-full w-full"
    >
      <ambientLight intensity={isDark ? 0.9 : 1.25} />
      <directionalLight position={[4, 4, 4]} intensity={1.35} />
      <directionalLight
        position={[-4, -2, -3]}
        intensity={0.65}
        color="#64d2ff"
      />

      <GlobeContent isDark={isDark} isPaused={isPaused} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        autoRotate={!isPaused}
        autoRotateSpeed={0.6}
      />
    </Canvas>
  );
}
