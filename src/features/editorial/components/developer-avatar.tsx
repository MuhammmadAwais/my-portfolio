"use client";

import * as React from "react";
import { useEffect, useMemo, useRef } from "react";
import { useGraph, type ThreeElements } from "@react-three/fiber";
import { useAnimations, useFBX, useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import type * as THREE from "three";
import type { DeveloperAnimationName } from "@/features/editorial/data/editorial-data";

export type DeveloperAvatarProps = ThreeElements["group"] & {
  animationName?: DeveloperAnimationName;
};

type SkinnedNodeMap = Record<string, THREE.SkinnedMesh>;
type MaterialMap = Record<string, THREE.Material>;

export function DeveloperAvatar({
  animationName = "idle",
  ...props
}: DeveloperAvatarProps) {
  const groupRef = useRef<THREE.Group>(null);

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
      if (clip) clip.name = name;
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
    activeAction.reset().fadeIn(0.5).play();
    return () => {
      activeAction.fadeOut(0.5);
    };
  }, [actions, animationName]);

  return (
    <group ref={groupRef} {...props} dispose={null}>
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
  );
}
