"use client";

import * as React from "react";
import { useState } from "react";
import { Clock, Code2, Compass, MapPin, UserRound } from "lucide-react";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import { ABOUT_PROFILE, TECH_STACK } from "@/config/portfolio-data";
import { WindowFrame } from "@/features/window-manager";
import { cn } from "@/lib/utils";

type AboutTabId = "general" | "philosophy" | "stack";

const ABOUT_TABS = [
  { id: "general", label: "General", icon: UserRound },
  { id: "philosophy", label: "Philosophy", icon: Compass },
  { id: "stack", label: "Stack", icon: Code2 },
] as const;

/**
 * Genuine-only macOS About Me window (`about`):
 * frosted sidebar (`General`, `Philosophy`, `Stack`) + real AWAIS° identity,
 * bio, engineering highlights, and production stack — zero placeholder gimmicks.
 */
export function AboutWindow() {
  const [activeTab, setActiveTab] = useState<AboutTabId>("general");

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
          About Awais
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
        <header className="border-divider mb-5 border-b pb-5">
          <BrandWordmark size="sm" />
          <h3 className="text-text-primary mt-3 text-base font-semibold tracking-tight">
            {ABOUT_PROFILE.name}
          </h3>
          <p className="text-os-accent mt-0.5 text-xs font-medium">
            {ABOUT_PROFILE.role}
          </p>
          <div className="text-text-muted mt-2 flex flex-wrap items-center gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" aria-hidden="true" />
              {ABOUT_PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" aria-hidden="true" />
              {ABOUT_PROFILE.timezone}
            </span>
          </div>
        </header>

        {activeTab === "general" ? (
          <div className="space-y-3.5">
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
      </div>
    </WindowFrame>
  );
}
