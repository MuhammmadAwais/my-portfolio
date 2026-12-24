"use client";

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import * as THREE from "three";

export type DemoComputerProps = ThreeElements["group"] & {
  texture: string;
  isLight?: boolean;
};

function applyMonitorTexture(
  clonedScene: THREE.Object3D,
  map: THREE.Texture,
  flipY: boolean
) {
  const screenMaterial = new THREE.MeshBasicMaterial({
    map,
    toneMapped: false,
  });

  if (screenMaterial.map) {
    screenMaterial.map.flipY = flipY;
    screenMaterial.map.colorSpace = THREE.SRGBColorSpace;
    screenMaterial.map.needsUpdate = true;
  }

  clonedScene.traverse((child) => {
    if (child instanceof THREE.Mesh && child.name === "monitor-screen") {
      child.material = screenMaterial;
    }
  });

  return () => {
    screenMaterial.dispose();
  };
}

/**
 * Lightweight native HTML5 `THREE.VideoTexture` replacing `@react-three/drei`'s
 * `useVideoTexture` (which unconditionally bundles `hls.js` ~176 KB compressed).
 */
function VideoMonitorMesh({
  clonedScene,
  texture,
}: {
  clonedScene: THREE.Object3D;
  texture: string;
}) {
  useEffect(() => {
    const video = document.createElement("video");
    video.src = texture;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.crossOrigin = "anonymous";
    video.preload = "metadata";

    const videoTexture = new THREE.VideoTexture(video);
    videoTexture.colorSpace = THREE.SRGBColorSpace;
    videoTexture.minFilter = THREE.LinearFilter;
    videoTexture.magFilter = THREE.LinearFilter;

    const cleanupMaterial = applyMonitorTexture(
      clonedScene,
      videoTexture,
      false
    );

    void video.play().catch(() => {
      // Autoplay blocked or aborted during unmount — safe no-op
    });

    return () => {
      cleanupMaterial();
      videoTexture.dispose();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [clonedScene, texture]);

  return <primitive object={clonedScene} />;
}

function ImageMonitorMesh({
  clonedScene,
  texture,
}: {
  clonedScene: THREE.Object3D;
  texture: string;
}) {
  const imageTexture = useTexture(texture);

  useEffect(() => {
    return applyMonitorTexture(clonedScene, imageTexture, false);
  }, [clonedScene, imageTexture]);

  return <primitive object={clonedScene} />;
}

/**
 * Renders `/editorial/models/computer.glb`, maps each project's `.webp`
 * screenshot or `.mp4` walkthrough video onto `monitor-screen`, and upgrades
 * the flat black `base__0` desk slab into a theme-adaptive textured stone
 * studio desk (honed marble in Light Mode, carved basalt slate in Dark Mode).
 */
export function DemoComputer({
  texture,
  isLight = false,
  ...props
}: DemoComputerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/editorial/models/computer.glb", false, true);
  const deskTextureUrl = isLight
    ? "/assets/textures/marble-texture-3-1.webp"
    : "/assets/textures/download.webp";
  const deskSourceMap = useTexture(deskTextureUrl);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(texture);

  // Replace the flat [0,0,0] black `base__0` slab with honed stone / carved basalt
  useEffect(() => {
    const activeMap = deskSourceMap.clone();
    activeMap.wrapS = THREE.RepeatWrapping;
    activeMap.wrapT = THREE.RepeatWrapping;
    activeMap.repeat.set(2, 2);
    activeMap.colorSpace = THREE.SRGBColorSpace;
    activeMap.needsUpdate = true;

    const deskMaterial = new THREE.MeshStandardMaterial({
      name: "base__0",
      map: activeMap,
      bumpMap: activeMap,
      bumpScale: isLight ? 0.015 : 0.025,
      color: isLight ? "#e6dfd4" : "#262b36",
      roughness: isLight ? 0.68 : 0.56,
      metalness: isLight ? 0.04 : 0.16,
      side: THREE.DoubleSide,
    });

    const ensurePlanarUvs = (geom: THREE.BufferGeometry) => {
      if (geom.attributes.uv || !geom.attributes.position) return;
      geom.computeBoundingBox();
      const bb = geom.boundingBox;
      if (!bb) return;
      const pos = geom.attributes.position;
      const uvs = new Float32Array(pos.count * 2);
      const sizeX = Math.max(1e-4, bb.max.x - bb.min.x);
      const sizeY = Math.max(1e-4, bb.max.y - bb.min.y);
      const sizeZ = Math.max(1e-4, bb.max.z - bb.min.z);
      const useXY = sizeZ < sizeY && sizeZ < sizeX;

      for (let i = 0; i < pos.count; i++) {
        uvs[i * 2] = (pos.getX(i) - bb.min.x) / sizeX;
        uvs[i * 2 + 1] = useXY
          ? (pos.getY(i) - bb.min.y) / sizeY
          : (pos.getZ(i) - bb.min.z) / sizeZ;
      }
      geom.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    };

    clonedScene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (Array.isArray(child.material)) {
        const hasBase = child.material.some((m) => m.name === "base__0");
        if (hasBase) {
          ensurePlanarUvs(child.geometry);
          child.material = child.material.map((m) =>
            m.name === "base__0" ? deskMaterial : m
          );
        }
      } else if (child.material?.name === "base__0") {
        ensurePlanarUvs(child.geometry);
        child.material = deskMaterial;
      }
    });

    return () => {
      deskMaterial.dispose();
      activeMap.dispose();
    };
  }, [clonedScene, deskSourceMap, isLight]);

  useEffect(() => {
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !groupRef.current) return;

      ctx = gsap.context(() => {
        if (!groupRef.current) return;
        gsap.from(groupRef.current.rotation, {
          y: Math.PI / 2,
          duration: 1,
          ease: "power3.out",
        });
      });
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [texture]);

  return (
    <group ref={groupRef} {...props} dispose={null}>
      {isVideo ? (
        <VideoMonitorMesh clonedScene={clonedScene} texture={texture} />
      ) : (
        <ImageMonitorMesh clonedScene={clonedScene} texture={texture} />
      )}
    </group>
  );
}
