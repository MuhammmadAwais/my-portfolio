"use client";

import * as React from "react";
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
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

/**
 * Generates a theme-matched Daylight Sculpted Editorial Atlas texture directly from
 * `earth-topology.png`: pale Petrol-slate ocean basins, subtle Petrol coastlines,
 * warm architectural alabaster continents, and honed stone mountain elevation relief.
 */
function createDaylightAtlasTexture(
  sourceImage: unknown
): THREE.CanvasTexture | null {
  if (typeof document === "undefined" || !sourceImage) return null;
  if (!(sourceImage instanceof HTMLImageElement)) return null;

  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(sourceImage, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;

  for (let y = 0; y < height; y++) {
    const latAbs = Math.abs((y / height) * 2 - 1);
    const rowOffset = y * width * 4;

    for (let x = 0; x < width; x++) {
      const idx = rowOffset + x * 4;
      const v = data[idx] ?? 0;

      if (v <= 2) {
        // Pale Petrol-slate studio ocean with subtle polar bathymetry shift
        data[idx] = Math.round(208 - latAbs * 24);
        data[idx + 1] = Math.round(224 - latAbs * 18);
        data[idx + 2] = Math.round(233 - latAbs * 14);
        data[idx + 3] = 255;
      } else if (v <= 6) {
        // Crisp Petrol coastal edge contour
        data[idx] = 122;
        data[idx + 1] = 165;
        data[idx + 2] = 184;
        data[idx + 3] = 255;
      } else {
        // Warm architectural alabaster continents rising into sculpted stone mountains
        const elev = Math.min(1, (v - 7) / 145);
        const curve = Math.pow(elev, 0.72);
        data[idx] = Math.round(245 - curve * 64);
        data[idx + 1] = Math.round(240 - curve * 70);
        data[idx + 2] = Math.round(231 - curve * 76);
        data[idx + 3] = 255;
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function EarthMesh({ isLight }: { isLight: boolean }) {
  const globeRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const [nightMap, topologyMap] = useTexture([
    "/editorial/textures/earth/earth-night.jpg",
    "/editorial/textures/earth/earth-topology.png",
  ]);

  const daylightAtlasMap = useMemo(
    () => createDaylightAtlasTexture(topologyMap.image),
    [topologyMap]
  );

  useEffect(() => {
    return () => {
      daylightAtlasMap?.dispose();
    };
  }, [daylightAtlasMap]);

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
      {/* Adaptive Globe Surface: Daylight Sculpted Editorial Atlas (Light) vs City-Lights Night Earth (Dark) */}
      <mesh>
        <sphereGeometry args={[2, 64, 64]} />
        {isLight ? (
          <meshStandardMaterial
            key="daylight-atlas-earth"
            color="#ffffff"
            map={daylightAtlasMap ?? undefined}
            bumpMap={topologyMap}
            bumpScale={0.075}
            roughness={0.76}
            metalness={0.06}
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
          opacity={isLight ? 0.11 : 0.08}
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
 * - Light Mode: Daylight sculpted editorial atlas earth (petrol-slate oceans, alabaster continents & topographic relief)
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
      label={isLight ? "Daylight Editorial Atlas Globe" : "Night Earth Globe"}
      camera={{ position: [0, 0, 5.9], fov: 42 }}
      containerClassName="h-[326px] w-[326px] max-w-full"
    >
      {isLight ? (
        <>
          <ambientLight intensity={1.15} />
          <hemisphereLight args={["#ffffff", "#c8d5dc", 1.15]} />
          <directionalLight position={[6, 5, 6]} intensity={1.35} />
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
