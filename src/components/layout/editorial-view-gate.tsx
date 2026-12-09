"use client";

import dynamic from "next/dynamic";
import { useWindowStore } from "@/features/window-manager";

const DynamicEditorialExperience = dynamic(
  () => import("@/features/editorial").then((m) => m.EditorialExperience),
  {
    ssr: false,
    loading: () => (
      <div className="bg-editorial-bg text-editorial-text-600 fixed inset-0 z-[960] flex flex-col items-center justify-center gap-3 font-sans">
        <span className="border-editorial-muted border-t-editorial-text inline-block h-7 w-7 animate-spin rounded-full border-2" />
        <p className="font-mono text-xs">Loading 3D Editorial Experience...</p>
      </div>
    ),
  }
);

/**
 * Lazy-loaded gate mounting `EditorialExperience` (R3F + `.glb`/`.fbx` models)
 * strictly when the visitor activates Editorial mode — zero initial `/` bundle cost.
 */
export function EditorialViewGate() {
  const viewMode = useWindowStore((s) => s.viewMode);
  return viewMode === "editorial" ? (
    <DynamicEditorialExperience mode="overlay" />
  ) : null;
}
