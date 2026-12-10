"use client";

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useGraph, type ThreeElements } from "@react-three/fiber";
import { useAnimations, useFBX, useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import * as THREE from "three";
import type { DeveloperAnimationName } from "@/features/editorial/data/editorial-data";

export type AvatarReactionMood =
  "idle" | "focused" | "typing" | "messaging" | "sending" | "error" | "success";

export type DeveloperAvatarProps = ThreeElements["group"] & {
  animationName?: DeveloperAnimationName;
  /** Optional reactive state for the `/contact` 3D stage */
  mood?: AvatarReactionMood;
  /** Incremented on validation/API errors or keystroke bursts to trigger impulses */
  impulseKey?: number;
};

type SkinnedNodeMap = Record<string, THREE.SkinnedMesh>;
type MaterialMap = Record<string, THREE.Material>;

const MOOD_TIMESCALE: Record<AvatarReactionMood, number> = {
  idle: 1,
  focused: 1,
  typing: 1.12,
  messaging: 1.06,
  sending: 1.22,
  error: 0.68,
  success: 1.06,
};

export function DeveloperAvatar({
  animationName = "idle",
  mood,
  impulseKey = 0,
  ...props
}: DeveloperAvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const proceduralRef = useRef<THREE.Group>(null);
  const headMeshRef = useRef<THREE.SkinnedMesh>(null);
  const impulseStartRef = useRef<number>(0);
  const lastImpulseKeyRef = useRef<number>(impulseKey);

  const { scene } = useGLTF(
    "/editorial/models/animations/developer.glb",
    "/draco/"
  );
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const graph = useGraph(clone);
  const nodes = graph.nodes as unknown as SkinnedNodeMap & {
    Hips: THREE.Object3D;
  };
  const materials = graph.materials as unknown as MaterialMap;

  const { animations: idleRaw } = useFBX(
    "/editorial/models/animations/idle.fbx"
  );
  const { animations: saluteRaw } = useFBX(
    "/editorial/models/animations/salute.fbx"
  );
  const { animations: clappingRaw } = useFBX(
    "/editorial/models/animations/clapping.fbx"
  );
  const { animations: victoryRaw } = useFBX(
    "/editorial/models/animations/victory.fbx"
  );

  const clips = useMemo(() => {
    const rename = (
      list: THREE.AnimationClip[],
      name: DeveloperAnimationName
    ) => {
      const clip = list[0]?.clone();
      if (!clip) return undefined;
      clip.name = name;
      // ReadyPlayerMe skeletons root directly at `Hips` without an `Armature` wrapper
      clip.tracks = clip.tracks.filter(
        (track) => !track.name.startsWith("Armature.")
      );
      return clip;
    };

    return [
      rename(idleRaw, "idle"),
      rename(saluteRaw, "salute"),
      rename(clappingRaw, "clapping"),
      rename(victoryRaw, "victory"),
    ].filter((c): c is THREE.AnimationClip => Boolean(c));
  }, [idleRaw, saluteRaw, clappingRaw, victoryRaw]);

  const { actions } = useAnimations(clips, groupRef);

  useEffect(() => {
    const activeAction = actions[animationName];
    if (!activeAction) return;
    activeAction
      .reset()
      .setEffectiveTimeScale(mood ? MOOD_TIMESCALE[mood] : 1)
      .fadeIn(0.35)
      .play();
    return () => {
      activeAction.fadeOut(0.35);
    };
  }, [actions, animationName, mood]);

  useFrame((state, delta) => {
    if (!mood || !proceduralRef.current) return;

    const now = state.clock.elapsedTime;
    if (lastImpulseKeyRef.current !== impulseKey) {
      lastImpulseKeyRef.current = impulseKey;
      impulseStartRef.current = now;
    }

    const sinceImpulse = Math.max(0, now - impulseStartRef.current);
    const damp = 1 - Math.exp(-6 * Math.min(delta, 0.1));

    // Base yaw turns character slightly right toward the Contact form
    let targetYaw = 0.14;
    let targetPitch = 0;
    let targetLift = 0;

    if (
      mood === "focused" ||
      mood === "typing" ||
      mood === "messaging" ||
      mood === "sending"
    ) {
      targetYaw = 0.25;
      if (mood === "typing" || mood === "messaging") {
        // Subtle attentive rhythmic nod while user actively types
        targetPitch = Math.sin(now * 8.5) * 0.028;
        targetLift = Math.max(0, Math.sin(now * 8.5)) * 0.015;
      }
    } else if (mood === "error") {
      // Damped "uh-oh / check field" head-and-torso shake + slight forward tilt
      const shakeEnvelope = Math.exp(-sinceImpulse * 2.3);
      targetYaw = 0.08 + Math.sin(sinceImpulse * 17) * 0.28 * shakeEnvelope;
      targetPitch = 0.055 * shakeEnvelope + 0.02;
    } else if (mood === "success") {
      // Face forward to celebrate with the visitor
      targetYaw = 0;
      targetLift = Math.abs(Math.sin(now * 5.2)) * 0.025;
    }

    proceduralRef.current.rotation.y = THREE.MathUtils.lerp(
      proceduralRef.current.rotation.y,
      targetYaw,
      mood === "error" ? Math.min(1, damp * 2.6) : damp
    );
    proceduralRef.current.rotation.x = THREE.MathUtils.lerp(
      proceduralRef.current.rotation.x,
      targetPitch,
      damp
    );
    proceduralRef.current.position.y = THREE.MathUtils.lerp(
      proceduralRef.current.position.y,
      targetLift,
      damp
    );

    // Optional facial morph target expression via mesh ref if present on head
    const headMesh = headMeshRef.current;
    const headDict = headMesh?.morphTargetDictionary;
    const headInf = headMesh?.morphTargetInfluences;
    if (headDict && headInf) {
      const smileIdx = headDict.mouthSmile;
      if (typeof smileIdx === "number") {
        const targetSmile =
          mood === "success"
            ? 0.72
            : mood === "typing" || mood === "messaging"
              ? 0.42
              : mood === "error"
                ? 0
                : 0.15;
        headInf[smileIdx] = THREE.MathUtils.lerp(
          headInf[smileIdx] ?? 0,
          targetSmile,
          damp
        );
      }
    }
  });

  return (
    <group {...props} dispose={null}>
      <group ref={proceduralRef}>
        <group ref={groupRef}>
          <primitive object={nodes.Hips} />
          <skinnedMesh
            geometry={nodes.Wolf3D_Hair.geometry}
            material={materials.Wolf3D_Hair}
            skeleton={nodes.Wolf3D_Hair.skeleton}
          />
          <skinnedMesh
            geometry={nodes.Wolf3D_Glasses.geometry}
            material={materials.Wolf3D_Glasses}
            skeleton={nodes.Wolf3D_Glasses.skeleton}
          />
          <skinnedMesh
            geometry={nodes.Wolf3D_Body.geometry}
            material={materials.Wolf3D_Body}
            skeleton={nodes.Wolf3D_Body.skeleton}
          />
          <skinnedMesh
            geometry={nodes.Wolf3D_Outfit_Bottom.geometry}
            material={materials.Wolf3D_Outfit_Bottom}
            skeleton={nodes.Wolf3D_Outfit_Bottom.skeleton}
          />
          <skinnedMesh
            geometry={nodes.Wolf3D_Outfit_Footwear.geometry}
            material={materials.Wolf3D_Outfit_Footwear}
            skeleton={nodes.Wolf3D_Outfit_Footwear.skeleton}
          />
          <skinnedMesh
            geometry={nodes.Wolf3D_Outfit_Top.geometry}
            material={materials.Wolf3D_Outfit_Top}
            skeleton={nodes.Wolf3D_Outfit_Top.skeleton}
          />
          <skinnedMesh
            name="EyeLeft"
            geometry={nodes.EyeLeft.geometry}
            material={materials.Wolf3D_Eye}
            skeleton={nodes.EyeLeft.skeleton}
            morphTargetDictionary={nodes.EyeLeft.morphTargetDictionary}
            morphTargetInfluences={nodes.EyeLeft.morphTargetInfluences}
          />
          <skinnedMesh
            name="EyeRight"
            geometry={nodes.EyeRight.geometry}
            material={materials.Wolf3D_Eye}
            skeleton={nodes.EyeRight.skeleton}
            morphTargetDictionary={nodes.EyeRight.morphTargetDictionary}
            morphTargetInfluences={nodes.EyeRight.morphTargetInfluences}
          />
          <skinnedMesh
            ref={headMeshRef}
            name="Wolf3D_Head"
            geometry={nodes.Wolf3D_Head.geometry}
            material={materials.Wolf3D_Skin}
            skeleton={nodes.Wolf3D_Head.skeleton}
            morphTargetDictionary={nodes.Wolf3D_Head.morphTargetDictionary}
            morphTargetInfluences={nodes.Wolf3D_Head.morphTargetInfluences}
          />
          <skinnedMesh
            name="Wolf3D_Teeth"
            geometry={nodes.Wolf3D_Teeth.geometry}
            material={materials.Wolf3D_Teeth}
            skeleton={nodes.Wolf3D_Teeth.skeleton}
            morphTargetDictionary={nodes.Wolf3D_Teeth.morphTargetDictionary}
            morphTargetInfluences={nodes.Wolf3D_Teeth.morphTargetInfluences}
          />
        </group>
      </group>
    </group>
  );
}
