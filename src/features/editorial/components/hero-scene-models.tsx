"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { Center, Float, useGLTF, useTexture } from "@react-three/drei";
import { easing } from "maath";
import type * as THREE from "three";

type GLTFNodesAndMaterials = {
  nodes: Record<string, THREE.Object3D & { geometry: THREE.BufferGeometry }>;
  materials: Record<string, THREE.Material>;
};

export function HackerRoom({
  isLight = false,
  ...props
}: ThreeElements["group"] & { isLight?: boolean }) {
  const { nodes, materials } = useGLTF(
    "/editorial/models/hacker-room.glb",
    false,
    true
  ) as unknown as GLTFNodesAndMaterials;

  const monitorTxt = useTexture("/editorial/textures/desk/monitor.webp");
  const screenTxt = useTexture("/editorial/textures/desk/screen.webp");

  const screenNode = nodes.screen_screens_0;
  const glassNode = nodes.screen_glass_glass_0;
  const tableGroup = nodes.table_table_mat_0;

  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={screenNode.geometry}
        material={materials.screens}
        position={screenNode.position}
        quaternion={screenNode.quaternion}
        scale={screenNode.scale}
      >
        <meshMatcapMaterial map={screenTxt} />
      </mesh>
      <mesh
        geometry={glassNode.geometry}
        material={materials.glass}
        position={glassNode.position}
        quaternion={glassNode.quaternion}
        scale={glassNode.scale}
      />
      <group
        position={tableGroup?.position}
        quaternion={tableGroup?.quaternion}
        scale={tableGroup?.scale}
      >
        <mesh
          geometry={nodes.table_table_mat_0_1.geometry}
          material={materials.table_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_2.geometry}
          material={materials.computer_mat}
        >
          <meshMatcapMaterial map={monitorTxt} />
        </mesh>
        <mesh
          geometry={nodes.table_table_mat_0_3.geometry}
          material={materials.server_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_4.geometry}
          material={materials.vhsPlayer_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_5.geometry}
          material={materials.stand_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_6.geometry}
          material={materials.mat_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_7.geometry}
          material={materials.arm_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_8.geometry}
          material={materials.tv_mat}
        >
          <meshMatcapMaterial map={monitorTxt} />
        </mesh>
        <mesh
          geometry={nodes.table_table_mat_0_9.geometry}
          material={materials.cables_mat}
        />
        <mesh
          geometry={nodes.table_table_mat_0_10.geometry}
          material={materials.props_mat}
        />
        {!isLight && (
          <mesh
            geometry={nodes.table_table_mat_0_11.geometry}
            material={materials.ground_mat}
          />
        )}
        <mesh
          geometry={nodes.table_table_mat_0_12.geometry}
          material={materials.key_mat}
        />
      </group>
    </group>
  );
}

export function HeroCamera({
  isMobile,
  children,
}: {
  isMobile: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    easing.damp3(state.camera.position, [0, 0, 20], 0.25, delta);

    if (!isMobile && groupRef.current) {
      easing.dampE(
        groupRef.current.rotation,
        [-state.pointer.y / 3, state.pointer.x / 5, 0],
        0.25,
        delta
      );
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

export function FloatingReactLogo(props: ThreeElements["group"]) {
  const { nodes, materials } = useGLTF(
    "/editorial/models/react.glb",
    false,
    true
  ) as unknown as GLTFNodesAndMaterials;

  const reactNode = nodes["React-Logo_Material002_0"];

  return (
    <Float floatIntensity={1}>
      <group position={[8, 8, 0]} scale={0.3} {...props} dispose={null}>
        <mesh
          geometry={reactNode.geometry}
          material={materials["Material.002"]}
          position={reactNode.position}
          quaternion={reactNode.quaternion}
          scale={reactNode.scale}
        />
      </group>
    </Float>
  );
}

export function FloatingCube(props: ThreeElements["group"]) {
  const { nodes } = useGLTF(
    "/editorial/models/cube.glb",
    false,
    true
  ) as unknown as GLTFNodesAndMaterials;
  const texture = useTexture("/editorial/textures/cube.webp");
  const cubeNode = nodes.Cube;

  const cubeRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !cubeRef.current) return;

      ctx = gsap.context(() => {
        if (!cubeRef.current) return;
        gsap
          .timeline({ repeat: -1, repeatDelay: 0.5 })
          .to(cubeRef.current.rotation, {
            y: hovered ? "+=2" : `+=${Math.PI * 2}`,
            x: hovered ? "+=2" : `-=${Math.PI * 2}`,
            duration: 2.5,
          });
      });
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [hovered]);

  return (
    <Float floatIntensity={2}>
      <group
        position={[9, -4, 0]}
        rotation={[2.6, 0.8, -1.8]}
        scale={0.74}
        dispose={null}
        {...props}
      >
        <mesh
          ref={cubeRef}
          castShadow
          receiveShadow
          geometry={cubeNode.geometry}
          position={cubeNode.position}
          quaternion={cubeNode.quaternion}
          scale={cubeNode.scale}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <meshMatcapMaterial matcap={texture} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

export function FloatingRings({
  position,
}: {
  position: [number, number, number];
}) {
  const refList = useRef<THREE.Mesh[]>([]);
  const getRef = useCallback((mesh: THREE.Mesh | null) => {
    if (mesh && !refList.current.includes(mesh)) {
      refList.current.push(mesh);
    }
  }, []);

  const texture = useTexture("/editorial/textures/rings.webp");
  const [px, py, pz] = position;

  useEffect(() => {
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || refList.current.length === 0) return;

      refList.current.forEach((mesh) => {
        mesh.position.set(px, py, pz);
      });

      ctx = gsap.context(() => {
        gsap.timeline({ repeat: -1, repeatDelay: 0.5 }).to(
          refList.current.map((r) => r.rotation),
          {
            y: `+=${Math.PI * 2}`,
            x: `-=${Math.PI * 2}`,
            duration: 2.5,
            stagger: { each: 0.15 },
          }
        );
      });
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [px, py, pz]);

  return (
    <Center>
      <group scale={0.5}>
        {Array.from({ length: 4 }, (_, index) => (
          <mesh key={index} ref={getRef}>
            <torusGeometry args={[(index + 1) * 0.5, 0.1, 16, 48]} />
            <meshMatcapMaterial matcap={texture} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </Center>
  );
}

/**
 * Local procedural 3D archery target stand replacing the dead external
 * Supabase URL in `threejs-portfolio-main/Target.jsx` (100% CSP-safe).
 */
export function LocalTargetStand(props: ThreeElements["group"]) {
  const targetRef = useRef<THREE.Group>(null);

  useEffect(() => {
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !targetRef.current) return;

      const baseY = targetRef.current.position.y;
      ctx = gsap.context(() => {
        if (!targetRef.current) return;
        gsap.to(targetRef.current.position, {
          y: baseY + 0.5,
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <group
      {...props}
      ref={targetRef}
      rotation={[0, Math.PI / 5, 0]}
      scale={1.5}
    >
      {/* Stand pole & tripod legs */}
      <mesh position={[0, -0.55, -0.15]}>
        <cylinderGeometry args={[0.06, 0.08, 2.2, 16]} />
        <meshStandardMaterial color="#8c8f99" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-0.45, -1.4, 0.25]} rotation={[0.35, 0, -0.35]}>
        <cylinderGeometry args={[0.04, 0.05, 1.3, 12]} />
        <meshStandardMaterial
          color="#70737d"
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0.45, -1.4, 0.25]} rotation={[0.35, 0, 0.35]}>
        <cylinderGeometry args={[0.04, 0.05, 1.3, 12]} />
        <meshStandardMaterial
          color="#70737d"
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, -1.4, -0.65]} rotation={[-0.4, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 1.3, 12]} />
        <meshStandardMaterial
          color="#70737d"
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>

      {/* Concentric bullseye target board */}
      <group position={[0, 0.55, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <cylinderGeometry args={[1.05, 1.05, 0.16, 40]} />
          <meshStandardMaterial color="#e63946" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.085, 0]}>
          <cylinderGeometry args={[0.76, 0.76, 0.02, 40]} />
          <meshStandardMaterial color="#f5f5f7" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.095, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.02, 40]} />
          <meshStandardMaterial color="#e63946" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.105, 0]}>
          <cylinderGeometry args={[0.22, 0.22, 0.02, 32]} />
          <meshStandardMaterial color="#f5f5f7" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}
