"use client";

import * as React from "react";
import { useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Check, ExternalLink, Flag } from "lucide-react";
import type { GitHubStatsPayload } from "@/app/api/github/route";
import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  TECH_STACK,
} from "@/config/portfolio-data";
import { WindowFrame, useWindowStore } from "@/features/window-manager";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type TerminalEntry =
  | { id: string; kind: "techstack"; command: string }
  | {
      id: string;
      kind: "text";
      command: string;
      lines: string[];
      tone?: "normal" | "accent" | "error";
    }
  | {
      id: string;
      kind: "github";
      command: string;
      payload: GitHubStatsPayload;
    };

const ALL_COMMANDS = [
  "help",
  "stack",
  "show techstack",
  "projects",
  "ls",
  "open ",
  "github",
  "github stats",
  "showreel",
  "contact",
  "resume",
  "whoami",
  "theme dark",
  "theme light",
  "clear",
] as const;

function TechStackMatrixBlock() {
  return (
    <div className="space-y-3">
      <div className="space-y-2">
        <div className="text-text-secondary grid grid-cols-[145px_1fr] gap-3 px-1 text-xs font-semibold">
          <span className="pl-5">Category</span>
          <span>Technologies</span>
        </div>

        <div className="border-divider border-t border-dashed" />

        <ul className="space-y-1.5 py-1">
          {TECH_STACK.map((group) => (
            <li
              key={group.category}
              className="grid grid-cols-[145px_1fr] items-baseline gap-3 px-1 text-xs"
            >
              <span className="text-terminal-green inline-flex items-center gap-2 font-medium">
                <Check className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{group.category}</span>
              </span>
              <span className="text-text-primary/90">
                {group.items.join(", ")}
              </span>
            </li>
          ))}
        </ul>

        <div className="border-divider border-t border-dashed" />
      </div>

      <div className="space-y-1 text-xs">
        <p className="text-terminal-green flex items-center gap-2">
          <Check className="size-3.5 shrink-0" aria-hidden="true" />
          <span>
            {TECH_STACK.length} of {TECH_STACK.length} stacks loaded
            successfully (100%)
          </span>
        </p>
        <p className="text-text-secondary flex items-center gap-2">
          <Flag className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="tabular-nums">Render time: 6ms</span>
        </p>
      </div>
    </div>
  );
}

/**
 * Interactive macOS `@awais %` CLI Terminal (`terminal`), preserving Figma's
 * initial `show techstack` matrix while adding command history (`↑`/`↓`),
 * Tab autocompletion, window launchers, theme switching, and `/api/github`.
 */
export function TerminalWindow() {
  const openWindow = useWindowStore((s) => s.openWindow);
  const openShowreel = useWindowStore((s) => s.openShowreel);
  const { setTheme } = useTheme();

  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("");
  const [isLoadingGithub, setIsLoadingGithub] = useState(false);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    { id: "init-techstack", kind: "techstack", command: "show techstack" },
  ]);

  const scrollToBottom = () => {
    window.requestAnimationFrame(() => {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    });
  };

  const pushEntry = (entry: TerminalEntry) => {
    setEntries((prev) => [...prev, entry]);
    scrollToBottom();
  };

  const runCommand = async (rawCommand: string) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const commandVerb = lower.split(/\s+/)[0] ?? "unknown";
    trackEvent("terminal_command_run", { command: commandVerb });
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setCommandHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
    setHistoryCursor(-1);
    setInput("");

    if (lower === "clear") {
      setEntries([]);
      return;
    }

    if (lower === "help") {
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        lines: [
          "Available commands:",
          "  help                Show command reference",
          "  stack               Display categorized tech stack matrix",
          "  projects | ls       List portfolio case study slugs",
          "  open <slug>         Launch project Case Study window",
          "  github              Fetch cached live GitHub stats",
          "  showreel            Launch QuickTime X Showreel player",
          "  contact | resume    Open Contact composer or Resume viewer",
          "  whoami              Developer profile summary",
          "  theme <dark|light>  Switch macOS appearance mode",
          "  clear               Clear terminal output (or Ctrl+L)",
        ],
      });
      return;
    }

    if (lower === "stack" || lower === "show techstack") {
      pushEntry({ id, kind: "techstack", command: trimmed });
      return;
    }

    if (lower === "projects" || lower === "ls") {
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        tone: "accent",
        lines: [
          ...DEMO_PROJECTS.map(
            (p) =>
              `${p.slug.padEnd(15, " ")}  [${p.year}]  ${p.shortName} — ${p.role}`
          ),
          "",
          "Tip: run 'open integri-ai' to inspect any case study.",
        ],
      });
      return;
    }

    if (lower.startsWith("open ")) {
      const slug = lower.slice(5).trim();
      const target = DEMO_PROJECTS.find((p) => p.slug === slug);
      if (!target) {
        pushEntry({
          id,
          kind: "text",
          command: trimmed,
          tone: "error",
          lines: [
            `No project found for '${slug}'.`,
            `Valid slugs: ${DEMO_PROJECTS.map((p) => p.slug).join(", ")}`,
          ],
        });
        return;
      }

      trackEvent("project_opened", {
        slug: target.slug,
        surface: "terminal",
      });
      openWindow(
        "casestudy",
        { kind: "project", slug: target.slug },
        `${target.shortName} — Case Study`
      );
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        tone: "accent",
        lines: [`Opened Case Study: ${target.name}`],
      });
      return;
    }

    if (lower === "showreel") {
      openShowreel();
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        tone: "accent",
        lines: ["Launching QuickTime X Showreel player…"],
      });
      return;
    }

    if (lower === "contact") {
      openWindow("contact");
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        tone: "accent",
        lines: ["Opened Contact Me & 3D Global Presence window."],
      });
      return;
    }

    if (lower === "resume") {
      openWindow("resume");
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        tone: "accent",
        lines: ["Opened Resume.pdf executive preview."],
      });
      return;
    }

    if (lower === "whoami") {
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        lines: [
          `${ABOUT_PROFILE.name} — ${ABOUT_PROFILE.role}`,
          `Location: ${ABOUT_PROFILE.location} · ${ABOUT_PROFILE.timezone}`,
          ABOUT_PROFILE.headline,
        ],
      });
      return;
    }

    if (lower === "theme dark" || lower === "theme light") {
      const mode = lower === "theme dark" ? "dark" : "light";
      setTheme(mode);
      pushEntry({
        id,
        kind: "text",
        command: trimmed,
        tone: "accent",
        lines: [`Switched system appearance to ${mode} mode.`],
      });
      return;
    }

    if (lower === "github" || lower === "github stats") {
      setIsLoadingGithub(true);
      scrollToBottom();
      try {
        const res = await fetch("/api/github");
        const json = (await res.json()) as { data?: GitHubStatsPayload };
        if (json.data) {
          pushEntry({
            id,
            kind: "github",
            command: trimmed,
            payload: json.data,
          });
        } else {
          pushEntry({
            id,
            kind: "text",
            command: trimmed,
            tone: "error",
            lines: ["Unable to parse GitHub response."],
          });
        }
      } catch {
        pushEntry({
          id,
          kind: "text",
          command: trimmed,
          tone: "error",
          lines: ["Network error fetching /api/github telemetry."],
        });
      } finally {
        setIsLoadingGithub(false);
        scrollToBottom();
      }
      return;
    }

    pushEntry({
      id,
      kind: "text",
      command: trimmed,
      tone: "error",
      lines: [
        `zsh: command not found: ${trimmed}`,
        "Type 'help' for available commands.",
      ],
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setEntries([]);
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIndex = Math.min(commandHistory.length - 1, historyCursor + 1);
      setHistoryCursor(nextIndex);
      setInput(commandHistory[nextIndex] ?? "");
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
        return;
      }
      const nextIndex = historyCursor - 1;
      setHistoryCursor(nextIndex);
      setInput(commandHistory[nextIndex] ?? "");
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.toLowerCase();
      if (!val) return;
      if (val.startsWith("open ")) {
        const partialSlug = val.slice(5);
        const matchSlug = DEMO_PROJECTS.find((p) =>
          p.slug.startsWith(partialSlug)
        );
        if (matchSlug) setInput(`open ${matchSlug.slug}`);
        return;
      }
      const matchCmd = ALL_COMMANDS.find((cmd) => cmd.startsWith(val));
      if (matchCmd) setInput(matchCmd);
    }
  };

  return (
    <WindowFrame
      id="terminal"
      bodyClassName="bg-window-solid/92 p-5 font-mono text-[13px] text-text-primary"
    >
      <div
        onClick={() => inputRef.current?.focus()}
        className="flex min-h-full cursor-text flex-col gap-4"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-2.5">
            <p className="text-text-primary">
              <span className="font-semibold">@awais %</span>{" "}
              <span className="text-text-secondary">{entry.command}</span>
            </p>

            {entry.kind === "techstack" ? <TechStackMatrixBlock /> : null}

            {entry.kind === "text" ? (
              <pre
                className={cn(
                  "font-mono text-xs leading-relaxed whitespace-pre-wrap",
                  entry.tone === "error"
                    ? "text-os-danger"
                    : entry.tone === "accent"
                      ? "text-terminal-green"
                      : "text-text-secondary"
                )}
              >
                {entry.lines.join("\n")}
              </pre>
            ) : null}

            {entry.kind === "github" ? (
              <div className="border-divider bg-surface-muted/60 space-y-2.5 rounded-xl border p-3.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-terminal-green font-semibold">
                    @{entry.payload.username} — {entry.payload.name}
                  </span>
                  <span className="border-divider bg-surface text-text-muted rounded-md border px-2 py-0.5 text-[10px]">
                    {entry.payload.source === "live"
                      ? "Live GitHub API"
                      : "Cached Offline Fallback"}
                  </span>
                </div>

                <p className="text-text-secondary font-mono text-[11px] tabular-nums">
                  Repos: {entry.payload.publicRepos} · Followers:{" "}
                  {entry.payload.followers} · Stars: {entry.payload.totalStars}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {entry.payload.topRepos.map((repo) => (
                    <li
                      key={repo.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-os-accent inline-flex items-center gap-1 font-medium hover:underline"
                      >
                        <span>{repo.name}</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                      <span className="text-text-muted shrink-0 tabular-nums">
                        {repo.language} · ★ {repo.stars}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ))}

        {isLoadingGithub ? (
          <p className="text-text-muted text-xs">
            Fetching GitHub telemetry for @MuhammmadAwais…
          </p>
        ) : null}

        {/* Active Live Command Prompt */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runCommand(input);
          }}
          className="flex items-center gap-2 pt-1"
        >
          <label
            htmlFor="terminal-cli-input"
            className="shrink-0 font-semibold"
          >
            @awais %
          </label>
          <input
            id="terminal-cli-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help', 'projects', or 'github'…"
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command prompt"
            className="text-text-primary placeholder:text-text-muted/65 w-full bg-transparent font-mono text-[13px] outline-none"
          />
        </form>

        <div ref={endRef} />
      </div>
    </WindowFrame>
  );
}
