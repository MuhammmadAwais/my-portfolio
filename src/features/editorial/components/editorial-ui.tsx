"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Html, useProgress } from "@react-three/drei";
import { Box, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditorialButtonProps {
  name: string;
  isBeam?: boolean;
  containerClass?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export function EditorialButton({
  name,
  isBeam = false,
  containerClass,
  onClick,
  type = "button",
}: EditorialButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn("editorial-btn", containerClass)}
    >
      {isBeam && (
        <span className="relative flex h-3 w-3" aria-hidden="true">
          <span className="bg-terminal-green absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
          <span className="bg-terminal-green relative inline-flex h-3 w-3 rounded-full" />
        </span>
      )}
      {name}
    </button>
  );
}

export interface EditorialAlertProps {
  type: "success" | "danger";
  text: string;
}

export function EditorialAlert({ type, text }: EditorialAlertProps) {
  const isDanger = type === "danger";
  return (
    <div className="fixed right-5 bottom-5 z-50 flex items-center justify-center">
      <div
        role="alert"
        className={cn(
          "border-editorial-muted bg-editorial-surface text-editorial-text-800 flex items-center rounded-md border p-4 leading-none shadow-2xl lg:inline-flex lg:rounded-full",
          isDanger ? "border-os-danger/60" : "border-os-accent/60"
        )}
      >
        <p
          className={cn(
            "text-editorial-text mr-3 flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase",
            isDanger ? "bg-os-danger" : "bg-os-accent"
          )}
        >
          {isDanger ? "Failed" : "Success"}
        </p>
        <p className="mr-2 text-left text-sm">{text}</p>
      </div>
    </div>
  );
}

export function EditorialCanvasLoader() {
  const { progress } = useProgress();
  return (
    <Html as="div" center>
      <div className="flex flex-col items-center justify-center gap-3">
        <span className="border-editorial-muted border-t-editorial-text inline-block h-6 w-6 animate-spin rounded-full border-2" />
        <p className="text-editorial-text-800 font-mono text-xs font-semibold tabular-nums">
          {progress > 0 ? `${progress.toFixed(0)}%` : "Loading 3D..."}
        </p>
      </div>
    </Html>
  );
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

export interface ViewportCanvasProps extends Omit<
  CanvasProps,
  "frameloop" | "dpr"
> {
  label: string;
  containerClassName?: string;
}

/**
 * Viewport-aware R3F `<Canvas>` that mounts lazily within 250px of the
 * viewport and pauses its RAF loop (`frameloop="demand"`) whenever scrolled
 * off-screen so multi-section 3D editorial views stay smooth and safe.
 */
export function ViewportCanvas({
  label,
  containerClassName,
  className,
  children,
  ...canvasProps
}: ViewportCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [everVisible, setEverVisible] = useState(false);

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

  return (
    <div
      ref={hostRef}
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
            dpr={[1, 1.75]}
            frameloop={inView ? "always" : "demand"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            {...canvasProps}
          >
            {children}
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <div className="bg-editorial-surface/40 flex h-full w-full items-center justify-center rounded-lg">
          <span className="border-editorial-muted border-t-editorial-text inline-block h-6 w-6 animate-spin rounded-full border-2" />
        </div>
      )}
    </div>
  );
}
