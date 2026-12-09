"use client";

import * as React from "react";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Box,
  Clock,
  Code2,
  Compass,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  Scene3DBoundary,
  Scene3DSkeleton,
} from "@/components/ui/scene-3d-boundary";
import { ABOUT_PROFILE, TECH_STACK } from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const DynamicModelQuickLookScene = dynamic(
  () =>
    import("@/components/ui/model-quick-look-scene").then(
      (m) => m.ModelQuickLookScene
    ),
  {
    ssr: false,
    loading: () => <Scene3DSkeleton className="h-44 w-full rounded-xl" />,
  }
);

type AboutTabId = "general" | "philosophy" | "stack" | "beyond";

const ABOUT_TABS = [
  { id: "general", label: "General", icon: UserRound },
  { id: "philosophy", label: "Philosophy", icon: Compass },
  { id: "stack", label: "Stack", icon: Code2 },
  { id: "beyond", label: "Beyond Code", icon: Sparkles },
] as const;

/**
 * macOS About Me window (`about`), matching Figma screen 06:
 * frosted left sidebar + circular avatar & developer profile narrative.
 */
export function AboutWindow() {
  const [activeTab, setActiveTab] = useState<AboutTabId>("general");
  const [show3DPass, setShow3DPass] = useState(false);
  const win = useWindowStore((s) => s.windows.about);
  const isFocused = useWindowStore((s) => s.activeWindowId === "about");

  return (
    <WindowFrame
      id="about"
      bodyClassName="flex flex-col overflow-hidden sm:flex-row"
    >
      <aside
        aria-label="About sections"
        className="border-divider bg-sidebar flex shrink-0 gap-1 overflow-x-auto border-b p-3 sm:w-44 sm:flex-col sm:overflow-y-auto sm:border-r sm:border-b-0"
      >
        <p className="text-text-muted mb-1 hidden px-2.5 text-[11px] font-semibold tracking-wider uppercase sm:block">
          Favorites
        </p>
        <ul className="flex gap-1 sm:flex-col">
          {ABOUT_TABS.map(({ id, label, icon: Icon }) => {
            const isSelected = activeTab === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={cn(
                    "focus-visible:outline-ring flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors focus-visible:outline-2",
                    isSelected
                      ? "bg-os-accent-soft text-os-accent font-medium"
                      : "text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary"
                  )}
                >
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <div className="bg-window-solid/75 flex-1 overflow-y-auto p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="border-glass-highlight bg-surface-elevated shadow-window relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border p-2.5">
              <Image
                src={ABOUT_PROFILE.avatarImage}
                alt={ABOUT_PROFILE.name}
                width={48}
                height={48}
                className="size-10 object-contain"
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-text-primary text-base font-semibold tracking-tight">
                {ABOUT_PROFILE.name}
              </h3>
              <p className="text-os-accent text-xs font-medium">
                {ABOUT_PROFILE.role}
              </p>
              <div className="text-text-muted mt-1 flex flex-wrap items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3" aria-hidden="true" />
                  {ABOUT_PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-3" aria-hidden="true" />
                  {ABOUT_PROFILE.timezone}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShow3DPass((v) => !v)}
            aria-pressed={show3DPass}
            className={cn(
              "focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2",
              show3DPass
                ? "border-os-accent bg-os-accent text-os-accent-foreground"
                : "border-divider bg-surface-muted text-text-primary hover:bg-surface-elevated"
            )}
          >
            <Box className="size-3.5" aria-hidden="true" />
            <span>{show3DPass ? "Hide 3D Pass" : "3D Pass"}</span>
          </button>
        </div>

        {show3DPass ? (
          <div className="border-divider bg-surface-muted/60 relative mb-5 h-44 overflow-hidden rounded-2xl border">
            <Scene3DBoundary
              sceneId="about-3d-pass"
              active={win.isOpen && !win.isMinimized && show3DPass}
              title="3D Developer Pass"
              fallback={
                <div className="text-text-secondary flex h-full items-center justify-center text-xs font-medium">
                  {ABOUT_PROFILE.name} · Developer Pass
                </div>
              }
            >
              <DynamicModelQuickLookScene isPaused={!isFocused} />
            </Scene3DBoundary>
            <span className="border-glass-border bg-window/75 text-text-secondary pointer-events-none absolute bottom-2 left-2.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md">
              Interactive 3D Pass · Drag to rotate
            </span>
          </div>
        ) : null}

        {activeTab === "general" ? (
          <div className="space-y-3.5">
            <h4 className="text-text-primary text-sm font-semibold">
              Meet the Developer Behind the Code
            </h4>
            {ABOUT_PROFILE.bio.map((paragraph) => (
              <p
                key={paragraph}
                className="text-text-secondary text-sm leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        ) : null}

        {activeTab === "philosophy" ? (
          <div className="space-y-3.5">
            <h4 className="text-text-primary text-sm font-semibold">
              {ABOUT_PROFILE.headline}
            </h4>
            <ul className="space-y-2.5">
              {ABOUT_PROFILE.highlights.map((item) => (
                <li
                  key={item}
                  className="border-divider bg-surface-muted/70 text-text-primary rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {activeTab === "stack" ? (
          <div className="space-y-3">
            <h4 className="text-text-primary text-sm font-semibold">
              Core Engineering Stack
            </h4>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {TECH_STACK.map((group) => (
                <div
                  key={group.category}
                  className="border-divider bg-surface-muted/65 rounded-xl border p-3"
                >
                  <p className="text-text-primary text-xs font-semibold">
                    {group.category}
                  </p>
                  <p className="text-text-secondary mt-1 text-xs leading-relaxed">
                    {group.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {activeTab === "beyond" ? (
          <div className="space-y-3">
            <h4 className="text-text-primary text-sm font-semibold">
              Design Systems, Motion &amp; Craft
            </h4>
            <p className="text-text-secondary text-sm leading-relaxed">
              Outside day-to-day product engineering, I obsess over
              micro-interactions, spring physics, typography rhythm, and
              building developer tooling that keeps ambitious interfaces fast
              and maintainable.
            </p>
          </div>
        ) : null}
      </div>
    </WindowFrame>
  );
}
