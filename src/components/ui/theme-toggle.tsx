"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export interface ThemeToggleProps {
  className?: string;
  variant?: "pill" | "bare";
}

/**
 * Accessible light/dark theme toggle button.
 * Supports `variant="bare"` for minimal editorial chrome without a bordered circle.
 */
export function ThemeToggle({ className, variant = "pill" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "focus-visible:outline-ring inline-flex cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        variant === "bare"
          ? "text-showcase-ink-muted hover:text-showcase-ink h-8 w-8 rounded-md"
          : "border-border bg-surface text-foreground hover:bg-muted h-9 w-9 rounded-full border",
        className
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
