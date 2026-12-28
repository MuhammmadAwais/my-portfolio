"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
} from "motion/react";
import { useTheme } from "next-themes";
import {
  CornerDownLeft,
  Info,
  Moon,
  Play,
  ScrollText,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { APPLE_SPRING, useWindowStore } from "@/features/window-manager";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface SpotlightAction {
  id: string;
  label: string;
  subtitle?: string;
  category: string;
  keywords: string;
  iconSrc?: string;
  iconKind?: "showreel" | "theme" | "editorial" | "about" | "ai";
  targetWindow?:
    | "finder"
    | "terminal"
    | "contact"
    | "resume"
    | "safari"
    | "photos"
    | "about";
  projectSlug?: string;
  special?: "showreel" | "theme" | "editorial" | "ai-query";
}

const SUGGESTED_AI_PROMPTS = [
  "What is Awais's core engineering stack?",
  "Summarize Awais's flagship projects.",
  "Is Awais available for remote roles?",
  "How is this macOS portfolio engineered?",
] as const;

function SpotlightRowIcon({
  action,
  isSelected,
  isDark,
}: {
  action: SpotlightAction;
  isSelected: boolean;
  isDark: boolean;
}) {
  if (action.iconSrc) {
    return (
      <span className="flex size-6 shrink-0 items-center justify-center">
        <Image
          src={action.iconSrc}
          alt=""
          width={22}
          height={22}
          className="h-[22px] w-[22px] object-contain drop-shadow-xs"
        />
      </span>
    );
  }

  const glyphWrap = cn(
    "flex size-6 shrink-0 items-center justify-center rounded-md transition-colors",
    isSelected
      ? "bg-os-accent-foreground/20 text-os-accent-foreground"
      : "bg-surface-muted/85 text-text-secondary"
  );

  switch (action.iconKind) {
    case "showreel":
      return (
        <span className={glyphWrap}>
          <Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
        </span>
      );
    case "theme":
      return (
        <span className={glyphWrap}>
          {isDark ? (
            <Sun className="size-3.5" aria-hidden="true" />
          ) : (
            <Moon className="size-3.5" aria-hidden="true" />
          )}
        </span>
      );
    case "editorial":
      return (
        <span className={glyphWrap}>
          <ScrollText className="size-3.5" aria-hidden="true" />
        </span>
      );
    case "about":
      return (
        <span className={glyphWrap}>
          <Info className="size-3.5" aria-hidden="true" />
        </span>
      );
    default:
      return (
        <span className={glyphWrap}>
          <Sparkles className="size-3.5" aria-hidden="true" />
        </span>
      );
  }
}

function SpotlightDialogContent({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();
  const openWindow = useWindowStore((s) => s.openWindow);
  const openShowreel = useWindowStore((s) => s.openShowreel);

  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [mode, setMode] = useState<"search" | "ai">("search");
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiModeBadge, setAiModeBadge] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    inputRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        abortRef.current?.abort();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      abortRef.current?.abort();
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [onClose]);

  const askAi = async (promptText: string) => {
    const cleanPrompt = promptText.trim();
    if (cleanPrompt.length < 2) {
      setAiError("Please type a question (at least 2 characters).");
      return;
    }

    trackEvent("ai_prompt_sent", {
      surface: "spotlight",
      promptLength: cleanPrompt.length,
      isSuggested: (SUGGESTED_AI_PROMPTS as readonly string[]).includes(
        cleanPrompt
      ),
    });

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setMode("ai");
    setAiQuestion(cleanPrompt);
    setAiAnswer("");
    setAiError(null);
    setAiModeBadge(null);
    setIsStreaming(true);

    try {
      const response = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: cleanPrompt }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errJson = (await response.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        setAiError(
          errJson?.error?.message ?? "Unable to get an AI response right now."
        );
        setIsStreaming(false);
        return;
      }

      const modeHeader = response.headers.get("X-AI-Mode");
      setAiModeBadge(
        modeHeader === "gemini-live"
          ? "Gemini 2.5 Flash · Live"
          : "Grounded Portfolio Preview"
      );

      if (!response.body) {
        setAiAnswer(await response.text());
        setIsStreaming(false);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        if (chunk) {
          setAiAnswer((prev) => prev + chunk);
        }
      }
      setIsStreaming(false);
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setAiError("Network error while streaming response.");
      setIsStreaming(false);
    }
  };

  const isDark = (resolvedTheme ?? "dark") === "dark";

  const baseActions = useMemo<SpotlightAction[]>(
    () => [
      {
        id: "app-finder",
        label: "Finder",
        subtitle: "Portfolio Work & Project Folders",
        category: "Application",
        keywords: "finder projects work portfolio folders ui mockups",
        iconSrc: "/assets/apps/finder.png",
        targetWindow: "finder",
      },
      {
        id: "app-safari",
        label: "Safari",
        subtitle: "Engineering Case Studies",
        category: "Application",
        keywords: "safari case studies architecture reading articles",
        iconSrc: "/assets/apps/safari.png",
        targetWindow: "safari",
      },
      {
        id: "app-photos",
        label: "Photos",
        subtitle: "Project Screens, Highlights & Favorites",
        category: "Application",
        keywords: "photos gallery screens mockups favorites albums",
        iconSrc: "/assets/apps/photos.png",
        targetWindow: "photos",
      },
      {
        id: "app-resume",
        label: "Resume.pdf",
        subtitle: "Preview Document",
        category: "Document",
        keywords: "resume cv experience education pdf download",
        iconSrc: "/assets/apps/pdf.png",
        targetWindow: "resume",
      },
      {
        id: "app-contact",
        label: "Contact",
        subtitle: "Direct Composer & 3D Globe",
        category: "Application",
        keywords: "contact email hire schedule call globe 3d message",
        iconSrc: "/assets/apps/contact.png",
        targetWindow: "contact",
      },
      {
        id: "app-terminal",
        label: "Terminal",
        subtitle: "@awais % Interactive CLI",
        category: "Application",
        keywords: "terminal cli tech stack github commands",
        iconSrc: "/assets/apps/terminal.png",
        targetWindow: "terminal",
      },
      {
        id: "app-about",
        label: "About Me",
        subtitle: "General, Philosophy & Core Stack",
        category: "System",
        keywords: "about bio philosophy stack awais profile",
        iconKind: "about",
        targetWindow: "about",
      },
      {
        id: "act-showreel",
        label: "Showreel.mov",
        subtitle: "QuickTime Player · 0:40",
        category: "Media",
        keywords: "showreel video quicktime player demo",
        iconKind: "showreel",
        special: "showreel",
      },
      {
        id: "act-theme",
        label: `Switch to ${isDark ? "Light" : "Dark"} Appearance`,
        subtitle: "macOS System Appearance",
        category: "System",
        keywords: "theme dark light appearance mode toggle",
        iconKind: "theme",
        special: "theme",
      },
      {
        id: "act-editorial",
        label: "Portfolio View",
        subtitle: "Default Web Portfolio Experience",
        category: "View",
        keywords: "portfolio editorial scroll recruiter summary mode",
        iconKind: "editorial",
        special: "editorial",
      },
      ...DEMO_PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        label: project.shortName,
        subtitle: `Open Case Study in Safari · ${project.year}`,
        category: "Case Study",
        keywords: `${project.name} ${project.slug} ${project.stack.join(" ")}`,
        iconSrc: project.icon,
        projectSlug: project.slug,
      })),
    ],
    [isDark]
  );

  const trimmedQuery = query.trim();

  const visibleActions = useMemo<SpotlightAction[]>(() => {
    const normalizedQuery = trimmedQuery.toLowerCase();
    const filteredActions = normalizedQuery
      ? baseActions.filter(
          (item) =>
            item.label.toLowerCase().includes(normalizedQuery) ||
            (item.subtitle?.toLowerCase().includes(normalizedQuery) ?? false) ||
            item.keywords.toLowerCase().includes(normalizedQuery)
        )
      : baseActions;

    return trimmedQuery
      ? [
          ...filteredActions,
          {
            id: "ask-ai-dynamic",
            label: `Ask Awais AI: "${trimmedQuery}"`,
            subtitle: "Stream grounded portfolio answer",
            category: "AI",
            keywords: trimmedQuery,
            iconKind: "ai",
            special: "ai-query",
          },
        ]
      : filteredActions.slice(0, 8);
  }, [baseActions, trimmedQuery]);

  const safeIndex =
    visibleActions.length > 0
      ? Math.min(activeIndex, visibleActions.length - 1)
      : 0;

  const executeAction = (action: SpotlightAction) => {
    if (action.special === "ai-query") {
      void askAi(trimmedQuery);
      return;
    }
    if (action.special === "showreel") {
      onClose();
      openShowreel();
      return;
    }
    if (action.special === "theme") {
      setTheme(isDark ? "light" : "dark");
      onClose();
      return;
    }
    if (action.special === "editorial") {
      onClose();
      trackEvent("mode_switched", {
        from: "os",
        to: "editorial",
        surface: "spotlight",
      });
      router.push("/");
      return;
    }
    if (action.projectSlug) {
      trackEvent("project_opened", {
        slug: action.projectSlug,
        surface: "spotlight",
      });
      openWindow(
        "safari",
        { kind: "project", slug: action.projectSlug },
        "Safari — Case Studies"
      );
      onClose();
      return;
    }
    if (action.targetWindow) {
      if (action.targetWindow === "finder") {
        openWindow("finder", { kind: "finder-location", location: "work" });
      } else {
        openWindow(action.targetWindow);
      }
      onClose();
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      setMode((prev) => (prev === "search" ? "ai" : "search"));
      return;
    }

    if (mode === "search") {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) =>
          visibleActions.length ? (i + 1) % visibleActions.length : 0
        );
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          visibleActions.length
            ? (i - 1 + visibleActions.length) % visibleActions.length
            : 0
        );
        return;
      }
      if (e.key === "Enter" && visibleActions[safeIndex]) {
        e.preventDefault();
        executeAction(visibleActions[safeIndex]);
      }
      return;
    }

    if (mode === "ai" && e.key === "Enter") {
      e.preventDefault();
      void askAi(query);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[980] flex items-start justify-center bg-transparent px-4 pt-[13vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search & Ask Awais AI"
      onClick={() => {
        abortRef.current?.abort();
        onClose();
      }}
    >
      <m.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.96, y: -10 }
        }
        animate={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
        }
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.97, y: -6 }
        }
        transition={prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING}
        onClick={(e) => e.stopPropagation()}
        className="macos-spotlight-shell border-glass-border bg-surface/90 dark:bg-window/88 text-text-primary shadow-window-focused w-full max-w-[640px] overflow-hidden rounded-[18px] border backdrop-blur-3xl backdrop-saturate-200"
      >
        {/* Authentic macOS Sequoia Spotlight Search Bar */}
        <div className="border-divider flex items-center gap-3 border-b px-4 py-3.5">
          {mode === "ai" ? (
            <Sparkles
              className="text-os-accent size-5 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Search
              className="text-text-secondary/75 size-5 shrink-0"
              aria-hidden="true"
            />
          )}

          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="spotlight-results"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder={
              mode === "ai"
                ? "Ask Awais AI about stack, systems, or availability…"
                : "Spotlight Search"
            }
            className="text-text-primary placeholder:text-text-muted/85 flex-1 bg-transparent text-[17px] font-normal tracking-[-0.015em] outline-none"
          />

          <button
            type="button"
            onClick={() => setMode((m) => (m === "search" ? "ai" : "search"))}
            className={cn(
              "focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2",
              mode === "ai"
                ? "border-os-accent bg-os-accent text-os-accent-foreground"
                : "border-divider bg-surface/65 text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
            )}
          >
            <Sparkles className="size-3" aria-hidden="true" />
            <span>{mode === "ai" ? "Ask AI" : "Ask Awais AI"}</span>
          </button>

          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="text-text-muted hover:text-text-primary focus-visible:outline-ring rounded-full p-1 transition-colors focus-visible:outline-2"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {/* Clean Single-Column macOS Results or AI Streaming Panel */}
        {mode === "search" ? (
          <ul
            id="spotlight-results"
            role="listbox"
            className="macos-scroll-subtle max-h-[440px] [scrollbar-width:none] space-y-0.5 overflow-y-auto p-2 [&::-webkit-scrollbar]:hidden"
          >
            {visibleActions.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => executeAction(item)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-[10px] px-2.5 py-1.5 text-left transition-colors duration-75",
                      isSelected
                        ? "bg-os-accent text-os-accent-foreground"
                        : "text-text-primary hover:bg-surface-elevated/45"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <SpotlightRowIcon
                        action={item}
                        isSelected={isSelected}
                        isDark={isDark}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] font-medium tracking-[-0.01em]">
                          {item.label}
                        </span>
                        {item.subtitle ? (
                          <span
                            className={cn(
                              "block truncate text-[11px]",
                              isSelected
                                ? "text-os-accent-foreground/80"
                                : "text-text-muted"
                            )}
                          >
                            {item.subtitle}
                          </span>
                        ) : null}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      <span
                        className={cn(
                          "text-[11px] font-medium",
                          isSelected
                            ? "text-os-accent-foreground/85"
                            : "text-text-muted"
                        )}
                      >
                        {item.category}
                      </span>
                      {isSelected ? (
                        <CornerDownLeft
                          className="text-os-accent-foreground size-3.5"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div id="spotlight-results" className="space-y-3.5 p-4">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_AI_PROMPTS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    void askAi(suggestion);
                  }}
                  className="border-divider bg-surface/65 text-text-secondary hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-ring rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {aiError ? (
              <p
                role="alert"
                className="border-divider bg-os-accent-soft text-os-danger rounded-xl border p-3 text-xs font-medium"
              >
                {aiError}
              </p>
            ) : null}

            {aiQuestion ? (
              <div className="border-divider bg-surface/65 space-y-2.5 rounded-xl border p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-primary text-xs font-semibold">
                    {aiQuestion}
                  </span>
                  {aiModeBadge ? (
                    <span className="border-divider bg-surface-muted text-os-accent shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px]">
                      {aiModeBadge}
                    </span>
                  ) : null}
                </div>

                <div className="text-text-secondary text-xs leading-relaxed whitespace-pre-wrap">
                  {aiAnswer || (isStreaming ? "Thinking…" : "")}
                  {isStreaming ? (
                    <span
                      aria-hidden="true"
                      className="bg-os-accent ml-1 inline-block h-3.5 w-1.5 animate-pulse align-middle"
                    />
                  ) : null}
                </div>
              </div>
            ) : (
              <p className="text-text-muted px-1 text-xs">
                Press <kbd className="font-mono">Enter</kbd> to ask about Awais
                or pick a prompt above.
              </p>
            )}
          </div>
        )}

        {/* Minimal macOS Spotlight Footer */}
        <div className="border-divider text-text-muted flex items-center justify-between border-t px-4 py-2 text-[11px]">
          <span className="inline-flex items-center gap-2.5">
            <span>↑↓ Select</span>
            <span>↵ Open</span>
            <span>Tab AI</span>
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px]">
            <span>⌘K</span>
          </span>
        </div>
      </m.div>
    </div>
  );
}

/**
 * Global `Cmd+K` / `Ctrl+K` macOS Sequoia Spotlight command palette floating
 * cleanly over the live desktop with real app icons, solid System Blue selection,
 * and streaming Gemini Flash "Ask Awais AI" mode.
 */
export function SpotlightPalette() {
  const spotlightOpen = useWindowStore((s) => s.spotlightOpen);
  const toggleSpotlight = useWindowStore((s) => s.toggleSpotlight);
  const closeSpotlight = useWindowStore((s) => s.closeSpotlight);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleSpotlight();
      }
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [toggleSpotlight]);

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {spotlightOpen ? (
          <SpotlightDialogContent onClose={closeSpotlight} />
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
