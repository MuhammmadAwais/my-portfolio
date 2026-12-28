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
  ChevronRight,
  Moon,
  Play,
  ScrollText,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { DEMO_PROJECTS } from "@/config/portfolio-data";
import { APPLE_SPRING } from "@/features/window-manager";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export type IosSpotlightTarget =
  | {
      kind: "app";
      app:
        | "projects"
        | "about"
        | "skills"
        | "photos"
        | "safari"
        | "resume"
        | "contact";
      contactTab?: "message" | "schedule";
    }
  | { kind: "safari"; slug: string }
  | { kind: "showreel" }
  | { kind: "editorial" }
  | { kind: "theme" };

interface SpotlightItem {
  id: string;
  label: string;
  subtitle: string;
  category: string;
  keywords: string;
  iconSrc?: string;
  glyph?: "showreel" | "theme" | "editorial";
  target: IosSpotlightTarget;
}

const SUGGESTED_AI_PROMPTS = [
  "What is Awais's core stack?",
  "Summarize flagship projects.",
  "Is Awais open to remote roles?",
] as const;

export interface IosSpotlightProps {
  open: boolean;
  onClose: () => void;
  onSelectTarget: (target: IosSpotlightTarget) => void;
}

/**
 * Authentic mobile iOS Spotlight Search & streaming "Ask Awais AI" modal:
 * instant filtering across every iOS app, all 5 Case Studies, Resume.pdf,
 * Showreel, Appearance, and Editorial view.
 */
export function IosSpotlight({
  open,
  onClose,
  onSelectTarget,
}: IosSpotlightProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme, setTheme } = useTheme();

  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [mode, setMode] = useState<"search" | "ai">("search");
  const [query, setQuery] = useState("");
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiError, setAiError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        abortRef.current?.abort();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey, true);
    return () => {
      window.clearTimeout(timer);
      abortRef.current?.abort();
      window.removeEventListener("keydown", handleKey, true);
    };
  }, [open, onClose]);

  const isDark = (resolvedTheme ?? "dark") === "dark";

  const askAi = async (promptText: string) => {
    const cleanPrompt = promptText.trim();
    if (cleanPrompt.length < 2) {
      setAiError("Enter at least 2 characters.");
      return;
    }

    trackEvent("ai_prompt_sent", {
      surface: "ios_spotlight",
      promptLength: cleanPrompt.length,
      isSuggested: false,
    });

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setMode("ai");
    setAiQuestion(cleanPrompt);
    setAiAnswer("");
    setAiError(null);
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
          errJson?.error?.message ?? "Unable to reach Ask Awais AI right now."
        );
        setIsStreaming(false);
        return;
      }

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
        if (chunk) setAiAnswer((prev) => prev + chunk);
      }
      setIsStreaming(false);
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setAiError("Network error while streaming answer.");
      setIsStreaming(false);
    }
  };

  const allItems = useMemo<SpotlightItem[]>(
    () => [
      {
        id: "ios-files",
        label: "Work (Files)",
        subtitle: "Projects, UI & Mockups, TLDRs",
        category: "App",
        keywords: "files work projects folders mockups",
        iconSrc: "/assets/ios/files.svg",
        target: { kind: "app", app: "projects" },
      },
      {
        id: "ios-safari",
        label: "Safari — Case Studies",
        subtitle: "5 Flagship Engineering Monographs",
        category: "App",
        keywords: "safari case studies architecture projects",
        iconSrc: "/assets/ios/safari.svg",
        target: { kind: "app", app: "safari" },
      },
      {
        id: "ios-photos",
        label: "Photos",
        subtitle: "36 Screens, Albums & Favorites",
        category: "App",
        keywords: "photos gallery images mockups favorites",
        iconSrc: "/assets/ios/photos.svg",
        target: { kind: "app", app: "photos" },
      },
      {
        id: "ios-resume",
        label: "Resume.pdf",
        subtitle: "Live PDF Viewer & Download",
        category: "Document",
        keywords: "resume cv pdf download experience",
        iconSrc: "/assets/apps/pdf.png",
        target: { kind: "app", app: "resume" },
      },
      {
        id: "ios-contact",
        label: "Contact & Schedule",
        subtitle: "Direct Message, WhatsApp & PKT Hours",
        category: "App",
        keywords: "contact mail message calendar schedule call",
        iconSrc: "/assets/ios/contacts.svg",
        target: { kind: "app", app: "contact", contactTab: "message" },
      },
      {
        id: "ios-skills",
        label: "Skills & Terminal",
        subtitle: "@awais % Interactive Stack Explorer",
        category: "App",
        keywords: "skills stack terminal cli tech github",
        iconSrc: "/assets/ios/settings.svg",
        target: { kind: "app", app: "skills" },
      },
      {
        id: "ios-about",
        label: "About Me",
        subtitle: "General, Philosophy & Core Stack",
        category: "App",
        keywords: "about bio philosophy awais profile",
        iconSrc: "/assets/ios/clock.svg",
        target: { kind: "app", app: "about" },
      },
      {
        id: "ios-showreel",
        label: "Showreel.mov",
        subtitle: "Watch Engineering Showreel",
        category: "Media",
        keywords: "showreel video player demo",
        glyph: "showreel",
        target: { kind: "showreel" },
      },
      {
        id: "ios-theme",
        label: `Switch to ${isDark ? "Light" : "Dark"} Mode`,
        subtitle: "iOS System Appearance",
        category: "System",
        keywords: "theme light dark appearance",
        glyph: "theme",
        target: { kind: "theme" },
      },
      {
        id: "ios-editorial",
        label: "Portfolio",
        subtitle: "Switch to Default Portfolio",
        category: "View",
        keywords: "portfolio editorial scroll website mode",
        glyph: "editorial",
        target: { kind: "editorial" },
      },
      ...DEMO_PROJECTS.map((project) => ({
        id: `ios-proj-${project.id}`,
        label: project.shortName,
        subtitle: `${project.role} · ${project.year}`,
        category: "Case Study",
        keywords: `${project.name} ${project.slug} ${project.stack.join(" ")}`,
        iconSrc: project.icon,
        target: { kind: "safari" as const, slug: project.slug },
      })),
    ],
    [isDark]
  );

  const trimmed = query.trim();
  const filtered = useMemo(() => {
    const q = trimmed.toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [allItems, trimmed]);

  const runTarget = (target: IosSpotlightTarget) => {
    abortRef.current?.abort();
    onClose();
    if (target.kind === "theme") {
      setTheme(isDark ? "light" : "dark");
      return;
    }
    if (target.kind === "editorial") {
      router.push("/");
      return;
    }
    onSelectTarget(target);
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="iOS Spotlight Search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => {
              abortRef.current?.abort();
              onClose();
            }}
            className="bg-foreground/35 dark:bg-canvas/55 fixed inset-0 z-[975] flex flex-col px-3.5 pt-14 pb-6 backdrop-blur-2xl"
          >
            <m.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -16, scale: 0.98 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, scale: 0.98 }
              }
              transition={
                prefersReducedMotion ? { duration: 0.14 } : APPLE_SPRING
              }
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex max-h-full w-full max-w-[420px] flex-col gap-3"
            >
              {/* Top Search Bar + Cancel */}
              <div className="flex items-center gap-2.5">
                <div className="macos-spotlight-shell border-glass-border bg-surface/92 dark:bg-window/90 text-text-primary shadow-window-focused flex h-11 flex-1 items-center gap-2 rounded-[14px] border px-3 backdrop-blur-3xl">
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
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        if (mode === "ai") {
                          void askAi(query);
                        } else if (filtered[0]) {
                          runTarget(filtered[0].target);
                        } else if (trimmed) {
                          void askAi(trimmed);
                        }
                      }
                    }}
                    placeholder={
                      mode === "ai"
                        ? "Ask Awais AI anything…"
                        : "Search apps, case studies…"
                    }
                    className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent text-[15px] outline-none"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="bg-surface-muted text-text-muted flex size-5 items-center justify-center rounded-full"
                    >
                      <X className="size-3" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    abortRef.current?.abort();
                    onClose();
                  }}
                  className="text-os-accent-foreground text-[15px] font-medium drop-shadow-sm active:opacity-70"
                >
                  Cancel
                </button>
              </div>

              {/* Search / Ask AI Mode Switcher */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMode("search")}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[12px] font-semibold backdrop-blur-xl transition-colors",
                    mode === "search"
                      ? "border-os-accent bg-os-accent text-os-accent-foreground"
                      : "border-glass-border bg-surface/85 dark:bg-window/85 text-text-primary"
                  )}
                >
                  Spotlight
                </button>
                <button
                  type="button"
                  onClick={() => setMode("ai")}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-semibold backdrop-blur-xl transition-colors",
                    mode === "ai"
                      ? "border-os-accent bg-os-accent text-os-accent-foreground"
                      : "border-glass-border bg-surface/85 dark:bg-window/85 text-text-primary"
                  )}
                >
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  Ask Awais AI
                </button>
              </div>

              {/* Results / AI Streaming Card */}
              <div className="macos-spotlight-shell border-glass-border bg-surface/92 dark:bg-window/90 text-text-primary shadow-window-focused min-h-0 flex-1 [scrollbar-width:none] overflow-y-auto rounded-[20px] border backdrop-blur-3xl [&::-webkit-scrollbar]:hidden">
                {mode === "search" ? (
                  <div className="divide-divider divide-y p-1.5">
                    {filtered.slice(0, 10).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => runTarget(item.target)}
                        className="hover:bg-surface-muted/75 active:bg-os-accent active:text-os-accent-foreground flex w-full items-center gap-3 rounded-[14px] px-2.5 py-2.5 text-left transition-colors"
                      >
                        {item.iconSrc ? (
                          <Image
                            src={item.iconSrc}
                            alt=""
                            width={32}
                            height={32}
                            className="size-8 shrink-0 rounded-[8px] object-contain"
                          />
                        ) : (
                          <span className="bg-surface-muted text-os-accent flex size-8 shrink-0 items-center justify-center rounded-[8px]">
                            {item.glyph === "showreel" ? (
                              <Play
                                className="ml-0.5 size-4 fill-current"
                                aria-hidden="true"
                              />
                            ) : item.glyph === "theme" ? (
                              isDark ? (
                                <Sun className="size-4" aria-hidden="true" />
                              ) : (
                                <Moon className="size-4" aria-hidden="true" />
                              )
                            ) : (
                              <ScrollText
                                className="size-4"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        )}

                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-semibold">
                            {item.label}
                          </span>
                          <span className="text-text-muted block truncate text-[12px]">
                            {item.subtitle}
                          </span>
                        </span>

                        <span className="text-text-muted shrink-0 text-[11px]">
                          {item.category}
                        </span>
                        <ChevronRight
                          className="text-text-muted size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </button>
                    ))}

                    {trimmed ? (
                      <button
                        type="button"
                        onClick={() => void askAi(trimmed)}
                        className="flex w-full items-center gap-3 rounded-[14px] px-2.5 py-3 text-left active:opacity-70"
                      >
                        <span className="bg-os-accent/15 text-os-accent flex size-8 shrink-0 items-center justify-center rounded-[8px]">
                          <Sparkles className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="text-os-accent block truncate text-[14px] font-semibold">
                            Ask Awais AI: &ldquo;{trimmed}&rdquo;
                          </span>
                          <span className="text-text-muted block text-[12px]">
                            Stream grounded engineering answer
                          </span>
                        </span>
                      </button>
                    ) : null}
                  </div>
                ) : (
                  <div className="space-y-3.5 p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {SUGGESTED_AI_PROMPTS.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => {
                            setQuery(chip);
                            void askAi(chip);
                          }}
                          className="border-divider bg-surface-muted/80 text-text-secondary hover:text-text-primary rounded-full border px-3 py-1.5 text-[12px] font-medium active:scale-95"
                        >
                          {chip}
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
                      <div className="border-divider bg-surface-muted/65 space-y-2 rounded-2xl border p-3.5">
                        <p className="text-text-primary text-[13px] font-semibold">
                          {aiQuestion}
                        </p>
                        <div className="text-text-secondary text-[13px] leading-relaxed whitespace-pre-wrap">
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
                      <p className="text-text-muted text-[13px]">
                        Tap a prompt above or type a question and press Return.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}
