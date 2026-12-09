"use client";

import dynamic from "next/dynamic";

const DynamicEditorialExperience = dynamic(
  () => import("@/features/editorial").then((m) => m.EditorialExperience),
  {
    ssr: false,
    loading: () => (
      <div className="bg-editorial-bg text-editorial-text-600 flex min-h-screen flex-col items-center justify-center gap-3 font-sans">
        <span className="border-editorial-muted border-t-editorial-text inline-block h-7 w-7 animate-spin rounded-full border-2" />
        <p className="font-mono text-xs">Loading 3D Editorial Experience...</p>
      </div>
    ),
  }
);

export function EditorialPageClient() {
  return <DynamicEditorialExperience mode="page" />;
}
