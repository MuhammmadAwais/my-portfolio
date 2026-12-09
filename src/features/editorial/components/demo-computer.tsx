"use client";

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";
import type { ThreeElements } from "@react-three/fiber";
import { useGLTF, useVideoTexture } from "@react-three/drei";
import * as THREE from "three";

export type DemoComputerProps = ThreeElements["group"] & {
  texture: string;
};

/**
 * Renders `/editorial/models/computer.glb` and maps each project's `.mp4`
 * video texture directly onto `monitor-screen`, matching `threejs-portfolio-main`
 * with GSAP Y-axis swing transition on project switch.
 */
export function DemoComputer({ texture, ...props }: DemoComputerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/editorial/models/computer.glb", "/draco/");

  const clonedScene = useMemo(() => scene.clone(true), [scene]);
  const videoTexture = useVideoTexture(texture, {
    muted: true,
    loop: true,
    start: true,
    crossOrigin: "Anonymous",
  });

  useEffect(() => {
    const screenMaterial = new THREE.MeshBasicMaterial({
      map: videoTexture,
      toneMapped: false,
    });
    // Ensure video frames orient right-side-up on computer.glb's monitor UV map
    const tex = screenMaterial.map;
    if (tex) {
      tex.flipY = false;
      tex.needsUpdate = true;
    }

    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.name === "monitor-screen") {
        child.material = screenMaterial;
      }
    });

    return () => {
      screenMaterial.dispose();
    };
  }, [clonedScene, videoTexture]);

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
      <primitive object={clonedScene} />
    </group>
  );
}
