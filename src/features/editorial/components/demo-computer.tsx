"use client";

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { useGLTF, useTexture, useVideoTexture } from "@react-three/drei";
import * as THREE from "three";

export type DemoComputerProps = ThreeElements["group"] & {
  texture: string;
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

function VideoMonitorMesh({
  clonedScene,
  texture,
}: {
  clonedScene: THREE.Object3D;
  texture: string;
}) {
  const videoTexture = useVideoTexture(texture, {
    muted: true,
    loop: true,
    start: true,
    crossOrigin: "Anonymous",
  });

  useEffect(() => {
    return applyMonitorTexture(clonedScene, videoTexture, false);
  }, [clonedScene, videoTexture]);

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
 * Renders `/editorial/models/computer.glb` and maps each project's `.webp`
 * screenshot or `.mp4` walkthrough video onto `monitor-screen`, with GSAP
 * Y-axis swing transition on project switch.
 */
export function DemoComputer({ texture, ...props }: DemoComputerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/editorial/models/computer.glb", "/draco/");

  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const isVideo = /\.(mp4|webm|mov)(\?|$)/i.test(texture);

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
