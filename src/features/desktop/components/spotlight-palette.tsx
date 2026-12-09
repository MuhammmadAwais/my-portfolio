"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import {
  AppWindow,
  CornerDownLeft,
  FileText,
  FolderKanban,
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
import { cn } from "@/lib/utils";

interface SpotlightAction {
  id: string;
  label: string;
  category: string;
  keywords: string;
  icon:
    "app" | "project" | "showreel" | "theme" | "editorial" | "resume" | "ai";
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

function ActionIcon({ kind }: { kind: SpotlightAction["icon"] }) {
  switch (kind) {
    case "project":
      return (
        <FolderKanban className="text-os-accent size-4" aria-hidden="true" />
      );
    case "showreel":
      return <Play className="text-os-accent size-4" aria-hidden="true" />;
    case "theme":
      return <Sun className="text-os-warning size-4" aria-hidden="true" />;
    case "editorial":
      return (
        <ScrollText className="text-text-secondary size-4" aria-hidden="true" />
      );
    case "resume":
      return <FileText className="text-os-danger size-4" aria-hidden="true" />;
    case "ai":
      return <Sparkles className="text-os-accent size-4" aria-hidden="true" />;
    default:
      return (
        <AppWindow className="text-text-secondary size-4" aria-hidden="true" />
      );
  }
}

function SpotlightDialogContent({ onClose }: { onClose: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();
  const openWindow = useWindowStore((s) => s.openWindow);
  const openShowreel = useWindowStore((s) => s.openShowreel);
  const setViewMode = useWindowStore((s) => s.setViewMode);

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

  const baseActions: SpotlightAction[] = [
    {
      id: "app-finder",
      label: "Open Finder (Portfolio Work)",
      category: "App",
      keywords: "finder projects work portfolio folders",
      icon: "app",
      targetWindow: "finder",
    },
    {
      id: "app-terminal",
      label: "Open Terminal (@awais %)",
      category: "App",
      keywords: "terminal cli tech stack github commands",
      icon: "app",
      targetWindow: "terminal",
    },
    {
      id: "app-contact",
      label: "Open Contact Me & 3D Globe",
      category: "App",
      keywords: "contact email hire schedule call globe 3d",
      icon: "app",
      targetWindow: "contact",
    },
    {
      id: "app-resume",
      label: "Open Resume.pdf",
      category: "Document",
      keywords: "resume cv experience education pdf",
      icon: "resume",
      targetWindow: "resume",
    },
    {
      id: "app-safari",
      label: "Open Safari Developer Blog",
      category: "App",
      keywords: "safari articles blog posts reading",
      icon: "app",
      targetWindow: "safari",
    },
    {
      id: "app-photos",
      label: "Open Photos Gallery",
      category: "App",
      keywords: "photos gallery pictures showcase",
      icon: "app",
      targetWindow: "photos",
    },
    {
      id: "app-about",
      label: "Open About Me (+ 3D Pass)",
      category: "App",
      keywords: "about bio philosophy 3d pass awais",
      icon: "app",
      targetWindow: "about",
    },
    {
      id: "act-showreel",
      label: "Watch Engineering Showreel",
      category: "Media",
      keywords: "showreel video quicktime player demo",
      icon: "showreel",
      special: "showreel",
    },
    {
      id: "act-theme",
      label: `Switch to ${isDark ? "Light" : "Dark"} Appearance`,
      category: "System",
      keywords: "theme dark light appearance mode toggle",
      icon: "theme",
      special: "theme",
    },
    {
      id: "act-editorial",
      label: "Switch to Editorial Scroll View",
      category: "View",
      keywords: "editorial scroll recruiter summary mode",
      icon: "editorial",
      special: "editorial",
    },
    ...DEMO_PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: `Case Study: ${project.shortName}`,
      category: project.year,
      keywords: `${project.name} ${project.slug} ${project.stack.join(" ")}`,
      icon: "project" as const,
      projectSlug: project.slug,
    })),
  ];

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const filteredActions = baseActions.filter(
    (item) =>
      !normalizedQuery ||
      item.label.toLowerCase().includes(normalizedQuery) ||
      item.keywords.toLowerCase().includes(normalizedQuery)
  );

  const visibleActions: SpotlightAction[] = trimmedQuery
    ? [
        ...filteredActions,
        {
          id: "ask-ai-dynamic",
          label: `Ask Awais AI: "${trimmedQuery}"`,
          category: "AI",
          keywords: trimmedQuery,
          icon: "ai",
          special: "ai-query",
        },
      ]
    : filteredActions.slice(0, 8);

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
      setViewMode("editorial");
      onClose();
      return;
    }
    if (action.projectSlug) {
      const project = DEMO_PROJECTS.find((p) => p.slug === action.projectSlug);
      openWindow(
        "casestudy",
        { kind: "project", slug: action.projectSlug },
        project ? `${project.shortName} — Case Study` : "Case Study"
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
      className="bg-canvas/55 fixed inset-0 z-[980] flex items-start justify-center px-4 pt-[12vh] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search & Ask Awais AI"
      onClick={() => {
        abortRef.current?.abort();
        onClose();
      }}
    >
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.97, y: -8 }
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
        className="border-glass-highlight bg-window/92 text-text-primary shadow-window-focused w-full max-w-[620px] overflow-hidden rounded-2xl border backdrop-blur-2xl"
      >
        {/* Top Command Input Row */}
        <div className="border-divider flex items-center gap-3 border-b px-4 py-3">
          {mode === "ai" ? (
            <Sparkles
              className="text-os-accent size-4 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <Search
              className="text-text-muted size-4 shrink-0"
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
                ? "Ask anything about Awais's projects, stack, or availability…"
                : "Spotlight Search — apps, projects, actions…"
            }
            className="text-text-primary placeholder:text-text-muted flex-1 bg-transparent text-sm outline-none"
          />

          <button
            type="button"
            onClick={() => setMode((m) => (m === "search" ? "ai" : "search"))}
            className={cn(
              "focus-visible:outline-ring inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2",
              mode === "ai"
                ? "border-os-accent bg-os-accent text-os-accent-foreground"
                : "border-divider bg-surface-muted text-text-primary hover:bg-surface-elevated"
            )}
          >
            <Sparkles className="size-3" aria-hidden="true" />
            <span>{mode === "ai" ? "Ask AI Active" : "Ask Awais AI"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              abortRef.current?.abort();
              onClose();
            }}
            aria-label="Close Spotlight"
            className="text-text-muted hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search Results or AI Streaming Stage */}
        {mode === "search" ? (
          <ul
            id="spotlight-results"
            role="listbox"
            className="max-h-80 overflow-y-auto p-2"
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
                      "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs transition-colors",
                      isSelected
                        ? "bg-os-accent-soft text-text-primary"
                        : "text-text-secondary hover:bg-surface-elevated/55"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <ActionIcon kind={item.icon} />
                      <span className="text-text-primary truncate font-medium">
                        {item.label}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      <span className="text-text-muted font-mono text-[10px]">
                        {item.category}
                      </span>
                      {isSelected ? (
                        <CornerDownLeft
                          className="text-os-accent size-3"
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
          <div id="spotlight-results" className="space-y-4 p-4">
            {/* Quick Suggested Prompts */}
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_AI_PROMPTS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    void askAi(suggestion);
                  }}
                  className="border-divider bg-surface-muted/75 text-text-secondary hover:bg-surface-elevated hover:text-text-primary focus-visible:outline-ring rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2"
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
              <div className="border-divider bg-surface-muted/65 space-y-2.5 rounded-xl border p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-primary text-xs font-semibold">
                    {aiQuestion}
                  </span>
                  {aiModeBadge ? (
                    <span className="border-divider bg-surface text-os-accent shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px]">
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

        {/* Footer Hints */}
        <div className="border-divider bg-surface-muted/45 text-text-muted flex items-center justify-between border-t px-4 py-2 font-mono text-[10.5px]">
          <span className="inline-flex items-center gap-2">
            <span>↑↓ Navigate</span>
            <span>·</span>
            <span>Enter Run</span>
            <span>·</span>
            <span>Tab AI Mode</span>
          </span>
          <span className="inline-flex items-center gap-1">
            {isDark ? (
              <Moon className="size-3" aria-hidden="true" />
            ) : (
              <Sun className="size-3" aria-hidden="true" />
            )}
            <span>Cmd+K</span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Global `Cmd+K` / `Ctrl+K` macOS Spotlight command palette with fuzzy search
 * and streaming Gemini Flash "Ask Awais AI" Q&A mode.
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
    <AnimatePresence>
      {spotlightOpen ? (
        <SpotlightDialogContent onClose={closeSpotlight} />
      ) : null}
    </AnimatePresence>
  );
}
