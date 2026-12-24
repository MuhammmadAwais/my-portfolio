"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, type CanvasProps, type RootState } from "@react-three/fiber";
import { Box, RotateCcw } from "lucide-react";
import type * as THREE from "three";
import { cn } from "@/lib/utils";

/**
 * Minimal React 19-safe `<Suspense>` fallback inside R3F `<Canvas>`.
 * Avoids `@react-three/drei`'s `<Html>` portal unmount race during React 19
 * concurrent renders while assets stream in.
 */
export function EditorialCanvasLoader() {
  return null;
}

const subscribeNoop = () => () => {};
let cachedEditorialWebGL: boolean | null = null;

function getWebGLSnapshot(): boolean {
  if (cachedEditorialWebGL !== null) return cachedEditorialWebGL;
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedEditorialWebGL = Boolean(gl);
  } catch {
    cachedEditorialWebGL = false;
  }
  return cachedEditorialWebGL;
}

function disposeThreeScene(scene: THREE.Scene) {
  scene.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (mesh.geometry && typeof mesh.geometry.dispose === "function") {
      mesh.geometry.dispose();
    }
    const materials = Array.isArray(mesh.material)
      ? mesh.material
      : mesh.material
        ? [mesh.material]
        : [];
    for (const mat of materials) {
      if (!mat) continue;
      for (const value of Object.values(mat)) {
        if (
          value &&
          typeof value === "object" &&
          "isTexture" in value &&
          typeof (value as THREE.Texture).dispose === "function"
        ) {
          (value as THREE.Texture).dispose();
        }
      }
      if (typeof mat.dispose === "function") {
        mat.dispose();
      }
    }
  });
}

interface CanvasErrorBoundaryProps {
  label: string;
  children: React.ReactNode;
}

interface CanvasErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends React.Component<
  CanvasErrorBoundaryProps,
  CanvasErrorBoundaryState
> {
  state: CanvasErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-editorial-surface text-editorial-text-600 flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg p-6 text-center">
          <Box className="size-6 opacity-70" aria-hidden="true" />
          <p className="text-xs">Unable to render {this.props.label} 3D view</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="border-editorial-muted bg-editorial-elevated text-editorial-text inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
          >
            <RotateCcw className="size-3" aria-hidden="true" />
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export interface ViewportCanvasProps extends Omit<CanvasProps, "frameloop"> {
  label: string;
  containerClassName?: string;
  /** Optional callback fired once the WebGL renderer renders its first created state. */
  onReady?: () => void;
  /** Keep mounted without waiting for internal IntersectionObserver when parent already gated visibility. */
  eagerMount?: boolean;
}

/**
 * Isolated R3F `<Canvas>` wrapper (kept strictly separate from `editorial-ui.tsx`
 * so importing `EditorialButton`/`EditorialAlert` never pulls `three` or
 * `@react-three/fiber` into initial client chunks).
 *
 * Pauses RAF (`frameloop="demand"`) whenever scrolled off-screen and explicitly
 * disposes Three.js geometries, materials, textures, and WebGL renderer state on unmount.
 */
export function ViewportCanvas({
  label,
  containerClassName,
  className,
  children,
  dpr = [1, 1.5],
  gl,
  onCreated,
  onReady,
  eagerMount = false,
  ...canvasProps
}: ViewportCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const r3fStateRef = useRef<RootState | null>(null);
  const [inView, setInView] = useState(eagerMount);
  const [everVisible, setEverVisible] = useState(eagerMount);

  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    getWebGLSnapshot,
    () => false
  );

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
        if (visible) {
          setEverVisible(true);
        }
      },
      { rootMargin: "250px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      const state = r3fStateRef.current;
      if (!state) return;
      try {
        disposeThreeScene(state.scene);
        state.gl.renderLists?.dispose();
        state.gl.dispose();
      } catch {
        // Ignore cleanup races when context is already lost
      }
      r3fStateRef.current = null;
    };
  }, []);

  const handleCreated = (state: RootState) => {
    r3fStateRef.current = state;
    onCreated?.(state);
    if (onReady) {
      window.requestAnimationFrame(() => {
        onReady();
      });
    }
  };

  return (
    <div
      ref={hostRef}
      role="region"
      aria-label={label}
      className={cn("relative h-full w-full", containerClassName)}
    >
      {!webglSupported ? (
        <div className="bg-editorial-surface text-editorial-text-600 flex h-full w-full flex-col items-center justify-center gap-2 rounded-lg p-6 text-center">
          <Box className="size-6 opacity-60" aria-hidden="true" />
          <p className="text-xs">3D {label} requires WebGL support.</p>
        </div>
      ) : everVisible ? (
        <CanvasErrorBoundary label={label}>
          <Canvas
            className={cn("h-full w-full", className)}
            dpr={dpr}
            frameloop={inView ? "always" : "demand"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              ...(typeof gl === "object" && gl !== null ? gl : {}),
            }}
            onCreated={handleCreated}
            {...canvasProps}
          >
            {children}
          </Canvas>
        </CanvasErrorBoundary>
      ) : null}
    </div>
  );
}
