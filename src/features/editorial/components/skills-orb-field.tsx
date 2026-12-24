"use client";

import * as React from "react";
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Decal, useTexture } from "@react-three/drei";
import { AnimatePresence, m } from "motion/react";
import { useTheme } from "next-themes";
import type * as THREE from "three";
import { Scene3DBoundary } from "@/components/ui/scene-3d-boundary";
import {
  SKILL_ORBS,
  type SkillDomainId,
  type SkillOrbItem,
} from "@/features/editorial/data/skills-data";
import { cn } from "@/lib/utils";

export interface SkillsOrbFieldProps {
  /** Optional active domain selected in the staircase below to subtly highlight matching orbs. */
  activeDomain?: SkillDomainId | null;
}

interface OrbBody {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  wx: number;
  wy: number;
  wz: number;
  scale: number;
  phase: number;
}

const emptySubscribe = () => () => {};

/**
 * Computes balanced honeycomb-staggered home coordinates for the 14 skill orbs
 * based on the live 3D viewport width, leaving ample negative margin around the
 * perimeter so magnetically repelled orbs never clip off the canvas edges.
 */
function computeHomePositions(
  count: number,
  viewportWidth: number
): { positions: [number, number][]; orbRadius: number } {
  // Desktop & wide tablet: 3 staggered rows (5 - 4 - 5 = 14)
  if (viewportWidth >= 8.2) {
    const isWide = viewportWidth >= 12.2;
    const orbRadius = isWide ? 0.68 : 0.58;
    const dx = isWide ? 2.15 : Math.min(1.85, (viewportWidth - 2.4) / 4.4);
    const dy = isWide ? 1.98 : 1.72;
    const rows = [5, 4, 5];
    const positions: [number, number][] = [];

    rows.forEach((cols, rowIdx) => {
      const y = (1 - rowIdx) * dy;
      const startX = -((cols - 1) * dx) / 2;
      for (let col = 0; col < cols; col++) {
        if (positions.length < count) {
          positions.push([startX + col * dx, y]);
        }
      }
    });

    return { positions, orbRadius };
  }

  // Mobile portrait: 4 staggered rows (4 - 3 - 4 - 3 = 14)
  const orbRadius = Math.max(0.42, Math.min(0.54, viewportWidth / 12.5));
  const dx = Math.min(1.55, (viewportWidth - 1.3) / 3.2);
  const dy = 1.56;
  const rows = [4, 3, 4, 3];
  const positions: [number, number][] = [];

  rows.forEach((cols, rowIdx) => {
    const y = (1.5 - rowIdx) * dy;
    const startX = -((cols - 1) * dx) / 2;
    for (let col = 0; col < cols; col++) {
      if (positions.length < count) {
        positions.push([startX + col * dx, y]);
      }
    }
  });

  return { positions, orbRadius };
}

function SkillOrbMesh({
  orb,
  orbRadius,
  isLight,
  meshRef,
  onSelect,
}: {
  orb: SkillOrbItem;
  orbRadius: number;
  isLight: boolean;
  meshRef: (el: THREE.Mesh | null) => void;
  onSelect: (orb: SkillOrbItem) => void;
}) {
  const decalTexture = useTexture(orb.icon);

  return (
    <mesh
      ref={meshRef}
      scale={orbRadius}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(orb);
      }}
    >
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color={isLight ? "#ffffff" : "#f2eee7"}
        roughness={isLight ? 0.42 : 0.5}
        metalness={0.08}
        polygonOffset
        polygonOffsetFactor={-5}
        flatShading
      />
      <Decal
        position={[0, 0, 1]}
        rotation={[0, 0, 0]}
        scale={1.08}
        map={decalTexture}
      />
    </mesh>
  );
}

function PhysicsOrbCluster({
  isLight,
  activeDomain,
  pointerActiveRef,
  onHoverChange,
  onSelectOrb,
}: {
  isLight: boolean;
  activeDomain: SkillDomainId | null;
  pointerActiveRef: React.MutableRefObject<boolean>;
  onHoverChange: (orb: SkillOrbItem | null) => void;
  onSelectOrb: (orb: SkillOrbItem) => void;
}) {
  const viewport = useThree((s) => s.viewport);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const lastHoveredIdxRef = useRef<number>(-1);

  const { positions: homePositions, orbRadius } = useMemo(
    () => computeHomePositions(SKILL_ORBS.length, viewport.width),
    [viewport.width]
  );

  // Lazily initialized on the first animation frame (never mutating ref during render)
  const bodiesRef = useRef<OrbBody[] | null>(null);

  useFrame((state, delta) => {
    if (bodiesRef.current === null) {
      bodiesRef.current = SKILL_ORBS.map((_, idx) => {
        const home = homePositions[idx] ?? [0, 0];
        return {
          x: home[0],
          y: home[1],
          z: 0,
          vx: 0,
          vy: 0,
          vz: 0,
          rx: 0,
          ry: 0,
          rz: 0,
          wx: 0,
          wy: 0,
          wz: 0,
          scale: 1,
          phase: idx * 0.92 + 0.4,
        };
      });
    }
    const bodies = bodiesRef.current;

    const dt = Math.min(delta, 0.033);
    const t = state.clock.elapsedTime;
    const count = bodies.length;

    const pointerActive = pointerActiveRef.current;
    const px = (state.pointer.x * viewport.width) / 2;
    const py = (state.pointer.y * viewport.height) / 2;

    const magnetRadius = orbRadius * 4.5;
    const maxBoundX = viewport.width / 2 - orbRadius * 1.05;
    const maxBoundY = viewport.height / 2 - orbRadius * 1.05;

    let nearestIdx = -1;
    let nearestDist = orbRadius * 2.55;

    // 1. Apply Hooke's Law Home Springs + Cursor Magnetic Repulsion + Angular Self-Righting
    for (let i = 0; i < count; i++) {
      const b = bodies[i];
      const home = homePositions[i] ?? [0, 0];
      const orbMeta = SKILL_ORBS[i];
      const isHighlighted =
        activeDomain !== null && orbMeta.domainId === activeDomain;
      const isDimmed =
        activeDomain !== null && orbMeta.domainId !== activeDomain;

      // Gentle ambient zero-gravity drift around home anchor
      const targetX = home[0] + Math.sin(t * 0.65 + b.phase) * 0.1;
      const targetY = home[1] + Math.cos(t * 0.72 + b.phase * 1.25) * 0.12;
      const targetZ =
        (isHighlighted ? 0.65 : isDimmed ? -0.45 : 0) +
        Math.sin(t * 0.5 + b.phase * 0.8) * 0.16;

      // Critically damped spring acceleration back toward equilibrium
      const stiffness = 13.5;
      const damping = 4.6;
      let ax = (targetX - b.x) * stiffness - b.vx * damping;
      let ay = (targetY - b.y) * stiffness - b.vy * damping;
      let az = (targetZ - b.z) * stiffness - b.vz * damping;

      // Magnetic cursor repulsion field
      if (pointerActive) {
        const dx = b.x - px;
        const dy = b.y - py;
        const dist = Math.hypot(dx, dy);

        if (dist < nearestDist) {
          nearestDist = dist;
          nearestIdx = i;
        }

        if (dist < magnetRadius) {
          const safeDist = Math.max(dist, 0.12);
          const nx = dx / safeDist;
          const ny = dy / safeDist;
          const falloff = Math.pow(1 - dist / magnetRadius, 1.85);

          // Radial magnetic push + subtle Z recess
          ax += nx * falloff * 46;
          ay += ny * falloff * 46;
          az -= falloff * 9.5;

          // Organic 3D magnetic roll/tumble torque perpendicular to repulsion
          b.wy += nx * falloff * 7.2 * dt;
          b.wx -= ny * falloff * 7.2 * dt;
          b.wz += nx * ny * falloff * 2.4 * dt;
        }
      }

      // Semi-implicit Euler integration
      b.vx += ax * dt;
      b.vy += ay * dt;
      b.vz += az * dt;

      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;

      // Soft viewport boundary containment so orbs never fly off-screen
      if (b.x > maxBoundX) {
        b.x = maxBoundX;
        b.vx *= -0.45;
      } else if (b.x < -maxBoundX) {
        b.x = -maxBoundX;
        b.vx *= -0.45;
      }
      if (b.y > maxBoundY) {
        b.y = maxBoundY;
        b.vy *= -0.45;
      } else if (b.y < -maxBoundY) {
        b.y = -maxBoundY;
        b.vy *= -0.45;
      }

      // Gentle self-righting angular spring so brand decals smoothly return forward
      const idleRx = Math.sin(t * 0.7 + b.phase) * 0.12;
      const idleRy = Math.cos(t * 0.55 + b.phase * 1.1) * 0.16;
      b.wx += ((idleRx - b.rx) * 6.0 - b.wx * 3.8) * dt;
      b.wy += ((idleRy - b.ry) * 6.0 - b.wy * 3.8) * dt;
      b.wz += (-b.rz * 6.0 - b.wz * 4.2) * dt;

      b.rx += b.wx * dt;
      b.ry += b.wy * dt;
      b.rz += b.wz * dt;

      // Smooth scale feedback for hovered or domain-highlighted orbs
      const targetScale =
        nearestIdx === i ? 1.1 : isHighlighted ? 1.07 : isDimmed ? 0.9 : 1.0;
      b.scale += (targetScale - b.scale) * Math.min(1, dt * 8);
    }

    // 2. Pairwise Elastic Orb-to-Orb Sphere Collisions (Zero Clipping)
    const minDist = orbRadius * 2.16;
    const restitution = 0.55;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const a = bodies[i];
        const b = bodies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dz = b.z - a.z;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq >= minDist * minDist || distSq < 1e-6) continue;

        const dist = Math.sqrt(distSq);
        const nx = dx / dist;
        const ny = dy / dist;
        const nz = dz / dist;
        const overlap = (minDist - dist) * 0.5;

        // Positional separation
        a.x -= nx * overlap;
        a.y -= ny * overlap;
        a.z -= nz * overlap;
        b.x += nx * overlap;
        b.y += ny * overlap;
        b.z += nz * overlap;

        // Impulse exchange along collision normal
        const rvx = b.vx - a.vx;
        const rvy = b.vy - a.vy;
        const rvz = b.vz - a.vz;
        const velAlongNormal = rvx * nx + rvy * ny + rvz * nz;

        if (velAlongNormal < 0) {
          const impulse = -((1 + restitution) * velAlongNormal) * 0.5;
          a.vx -= impulse * nx;
          a.vy -= impulse * ny;
          a.vz -= impulse * nz;
          b.vx += impulse * nx;
          b.vy += impulse * ny;
          b.vz += impulse * nz;

          // Subtle collision spin kick
          a.wy -= nx * impulse * 0.35;
          b.wy += nx * impulse * 0.35;
          a.wx += ny * impulse * 0.35;
          b.wx -= ny * impulse * 0.35;
        }
      }
    }

    // 3. Commit Transforms to Meshes (Zero React State Mutations)
    for (let i = 0; i < count; i++) {
      const mesh = meshRefs.current[i];
      if (!mesh) continue;
      const b = bodies[i];
      mesh.position.set(b.x, b.y, b.z);
      mesh.rotation.set(b.rx, b.ry, b.rz);
      const s = orbRadius * b.scale;
      mesh.scale.set(s, s, s);
    }

    // 4. Notify quiet 1-line hover caption ONLY when hovered orb index actually changes
    const nextIdx = pointerActive ? nearestIdx : -1;
    if (nextIdx !== lastHoveredIdxRef.current) {
      lastHoveredIdxRef.current = nextIdx;
      onHoverChange(nextIdx >= 0 ? SKILL_ORBS[nextIdx] : null);
    }
  });

  return (
    <group>
      <ambientLight intensity={isLight ? 0.92 : 0.72} />
      <hemisphereLight
        args={[
          "#ffffff",
          isLight ? "#d6d1c8" : "#16242d",
          isLight ? 0.75 : 0.45,
        ]}
      />
      <directionalLight
        position={[5, 8, 10]}
        intensity={isLight ? 1.1 : 1.35}
      />
      <directionalLight
        position={[-7, -5, 4]}
        intensity={isLight ? 0.35 : 0.55}
        color="#4ea2be"
      />

      {SKILL_ORBS.map((orb, idx) => (
        <SkillOrbMesh
          key={orb.id}
          orb={orb}
          orbRadius={orbRadius}
          isLight={isLight}
          meshRef={(el) => {
            meshRefs.current[idx] = el;
          }}
          onSelect={onSelectOrb}
        />
      ))}
    </group>
  );
}

/**
 * Reduced-motion & no-WebGL graceful fallback showing the 14 skill emblems as
 * shadowless sculptural ceramic discs with the exact same quiet 1-line caption.
 */
function StaticOrbFallback({
  activeDomain,
  onHoverChange,
}: {
  activeDomain: SkillDomainId | null;
  onHoverChange: (orb: SkillOrbItem | null) => void;
}) {
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-3 gap-5 px-4 py-10 sm:grid-cols-5 md:grid-cols-7">
      {SKILL_ORBS.map((orb) => {
        const isHighlighted =
          activeDomain !== null && orb.domainId === activeDomain;
        const isDimmed = activeDomain !== null && orb.domainId !== activeDomain;
        return (
          <button
            key={orb.id}
            type="button"
            onMouseEnter={() => onHoverChange(orb)}
            onMouseLeave={() => onHoverChange(null)}
            onFocus={() => onHoverChange(orb)}
            onBlur={() => onHoverChange(null)}
            onClick={() => onHoverChange(orb)}
            aria-label={orb.name}
            className={cn(
              "border-editorial-elevated bg-editorial-surface hover:border-editorial-accent-bright mx-auto flex size-20 items-center justify-center rounded-full border p-4 transition-all duration-300",
              isHighlighted && "border-editorial-accent-bright scale-105",
              isDimmed && "opacity-45"
            )}
          >
            <Image
              src={orb.icon}
              alt={orb.name}
              width={44}
              height={44}
              className="size-11 object-contain"
            />
          </button>
        );
      })}
    </div>
  );
}

function SkillsOrbDisposalGuard() {
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    return () => {
      try {
        gl.renderLists.dispose();
        gl.dispose();
      } catch {
        // Context already released
      }
    };
  }, [gl]);

  return null;
}

/**
 * Single-Canvas 3D Magnetic Repulsion & Spring-Collision Skill Orbs Arena:
 * - Strictly 1 WebGL `<Canvas>` for all 14 faceted icosahedron skill orbs
 * - Pauses WebGL loop when scrolled offscreen via `IntersectionObserver` and
 *   disposes renderer resources on route unmount
 */
export function SkillsOrbField({ activeDomain = null }: SkillsOrbFieldProps) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  const stageRef = useRef<HTMLDivElement>(null);
  const pointerActiveRef = useRef(false);
  const [inView, setInView] = useState(true);
  const [hoveredOrb, setHoveredOrb] = useState<SkillOrbItem | null>(null);
  const [pinnedOrb, setPinnedOrb] = useState<SkillOrbItem | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const displayedOrb = hoveredOrb ?? pinnedOrb;

  return (
    <section
      aria-label="Interactive 3D technology stack"
      className="editorial-c-space border-editorial-elevated border-t py-14 sm:py-20"
    >
      {/* Simple, Clear Hierarchical Heading */}
      <h2 className="text-editorial-text mb-4 text-center text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
        Tech{" "}
        <em className="font-display text-editorial-accent-bright text-[1.12em] font-normal italic">
          Stack
        </em>
      </h2>

      {/* Unified Single-Canvas 3D Magnetic Repulsion Stage */}
      <div
        ref={stageRef}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            pointerActiveRef.current = true;
          }
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "mouse") {
            pointerActiveRef.current = true;
          }
        }}
        onPointerLeave={() => {
          pointerActiveRef.current = false;
          setHoveredOrb(null);
        }}
        className="relative h-[470px] w-full overflow-hidden sm:h-[520px] lg:h-[560px]"
      >
        <Scene3DBoundary
          sceneId="skills-orb-field"
          active={true}
          title="3D Magnetic Skill Orbs"
          className="h-full w-full"
          fallback={
            <div className="flex h-full items-center justify-center">
              <StaticOrbFallback
                activeDomain={activeDomain}
                onHoverChange={setHoveredOrb}
              />
            </div>
          }
        >
          <Canvas
            dpr={[1, 1.5]}
            frameloop={inView ? "always" : "demand"}
            camera={{ position: [0, 0, 14], fov: 36 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            className="h-full w-full cursor-default"
          >
            <SkillsOrbDisposalGuard />
            <Suspense fallback={null}>
              <PhysicsOrbCluster
                isLight={isLight}
                activeDomain={activeDomain}
                pointerActiveRef={pointerActiveRef}
                onHoverChange={setHoveredOrb}
                onSelectOrb={(orb) =>
                  setPinnedOrb((prev) => (prev?.id === orb.id ? null : orb))
                }
              />
            </Suspense>
          </Canvas>
        </Scene3DBoundary>
      </div>

      {/* Quiet Single-Line Hover/Click Caption (Empty Negative Space at Rest) */}
      <div
        aria-live="polite"
        className="mx-auto mt-2 flex min-h-[2.75rem] max-w-4xl items-center justify-center pt-2 text-center"
      >
        <AnimatePresence mode="wait">
          {displayedOrb ? (
            <m.p
              key={displayedOrb.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-sm"
            >
              <span className="text-editorial-accent-bright font-mono text-xs font-medium tracking-[0.18em] uppercase">
                {displayedOrb.name}
              </span>
              <span
                aria-hidden="true"
                className="text-editorial-text-500 hidden sm:inline"
              >
                &mdash;
              </span>
              <span className="text-editorial-text-600 text-sm">
                {displayedOrb.summary}
              </span>
            </m.p>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
