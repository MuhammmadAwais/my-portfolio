"use client";

import * as React from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { create } from "zustand";
import { cn } from "@/lib/utils";

export type ContextMenuEntry =
  | {
      kind: "item";
      id: string;
      label: string;
      shortcut?: string;
      icon?: React.ReactNode;
      disabled?: boolean;
      onSelect: () => void;
    }
  | {
      kind: "separator";
      id: string;
    };

export interface MacosInfoRow {
  label: string;
  value: string;
}

export interface MacosInfoPayload {
  title: string;
  kind: string;
  icon: string;
  subtitle?: string;
  rows: readonly MacosInfoRow[];
  summary?: string;
  primaryAction?: {
    label: string;
    onClick: () => void;
  };
  copyUrl?: string;
}

interface MacosMenuStoreState {
  menu: {
    x: number;
    y: number;
    items: readonly ContextMenuEntry[];
  } | null;
  info: MacosInfoPayload | null;
  openMenu: (x: number, y: number, items: readonly ContextMenuEntry[]) => void;
  closeMenu: () => void;
  openInfo: (info: MacosInfoPayload) => void;
  closeInfo: () => void;
}

export const useMacosMenuStore = create<MacosMenuStoreState>((set) => ({
  menu: null,
  info: null,
  openMenu: (x, y, items) => set({ menu: { x, y, items } }),
  closeMenu: () => set({ menu: null }),
  openInfo: (info) => set({ menu: null, info }),
  closeInfo: () => set({ info: null }),
}));

const MENU_BAR_SAFE_TOP = 42;
const VIEWPORT_EDGE_GAP = 10;

/**
 * Global single-instance macOS Sequoia Liquid-Glass Context Menu & floating
 * "Get Info" inspector panel shared across Desktop icons, wallpaper, Showreel,
 * and Finder files/folders.
 */
export function MacosContextMenuHost() {
  const menu = useMacosMenuStore((s) => s.menu);
  const info = useMacosMenuStore((s) => s.info);
  const closeMenu = useMacosMenuStore((s) => s.closeMenu);
  const closeInfo = useMacosMenuStore((s) => s.closeInfo);

  const prefersReducedMotion = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const [focusedState, setFocusedState] = useState<{
    menuRef: MacosMenuStoreState["menu"];
    index: number;
  }>({ menuRef: null, index: -1 });
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const focusedIndex = focusedState.menuRef === menu ? focusedState.index : -1;
  const copiedLink = Boolean(info && copiedTitle === info.title);

  // Measure menu and clamp inside viewport (below 36px Menu Bar) directly on the DOM node
  useLayoutEffect(() => {
    const el = menuRef.current;
    if (!menu || !el) return;

    const width = el.offsetWidth || 224;
    const height = el.offsetHeight || 240;

    const maxLeft = Math.max(
      VIEWPORT_EDGE_GAP,
      window.innerWidth - width - VIEWPORT_EDGE_GAP
    );
    const maxTop = Math.max(
      MENU_BAR_SAFE_TOP,
      window.innerHeight - height - VIEWPORT_EDGE_GAP
    );

    const left = Math.min(Math.max(VIEWPORT_EDGE_GAP, menu.x), maxLeft);
    const top = Math.min(Math.max(MENU_BAR_SAFE_TOP, menu.y), maxTop);
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }, [menu]);

  // Dismiss context menu on outside click, Escape, scroll, resize, or blur
  useEffect(() => {
    if (!menu) return;

    const actionableItems = menu.items.filter(
      (entry): entry is Extract<ContextMenuEntry, { kind: "item" }> =>
        entry.kind === "item" && !entry.disabled
    );

    const handlePointerDown = (e: PointerEvent) => {
      if (menuRef.current?.contains(e.target as Node)) return;
      closeMenu();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }

      if (actionableItems.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedState((prev) => {
          const cur = prev.menuRef === menu ? prev.index : -1;
          return {
            menuRef: menu,
            index: cur < 0 ? 0 : (cur + 1) % actionableItems.length,
          };
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedState((prev) => {
          const cur = prev.menuRef === menu ? prev.index : -1;
          return {
            menuRef: menu,
            index: cur <= 0 ? actionableItems.length - 1 : cur - 1,
          };
        });
      } else if (e.key === "Enter" && focusedIndex >= 0) {
        e.preventDefault();
        const chosen = actionableItems[focusedIndex];
        if (chosen) {
          closeMenu();
          chosen.onSelect();
        }
      }
    };

    const handleDismiss = () => closeMenu();

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleDismiss);
    window.addEventListener("blur", handleDismiss);
    window.addEventListener("wheel", handleDismiss, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleDismiss);
      window.removeEventListener("blur", handleDismiss);
      window.removeEventListener("wheel", handleDismiss);
    };
  }, [menu, closeMenu, focusedIndex]);

  // Escape closes floating Get Info inspector before closing underlying windows
  useEffect(() => {
    if (!info) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        e.preventDefault();
        closeInfo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [info, closeInfo]);

  const handleCopyInfoLink = () => {
    if (!info?.copyUrl) return;
    const titleSnap = info.title;
    void navigator.clipboard.writeText(info.copyUrl).then(() => {
      setCopiedTitle(titleSnap);
      window.setTimeout(() => {
        setCopiedTitle((cur) => (cur === titleSnap ? null : cur));
      }, 1800);
    });
  };

  const actionableItems = menu
    ? menu.items.filter(
        (entry): entry is Extract<ContextMenuEntry, { kind: "item" }> =>
          entry.kind === "item" && !entry.disabled
      )
    : [];
  const focusedItemId =
    focusedIndex >= 0 ? (actionableItems[focusedIndex]?.id ?? null) : null;

  return (
    <>
      {/* Native-feeling macOS Sequoia Context Menu */}
      <AnimatePresence>
        {menu ? (
          <motion.div
            ref={menuRef}
            key={`${menu.x}-${menu.y}`}
            role="menu"
            aria-label="Context menu"
            onContextMenu={(e) => e.preventDefault()}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            animate={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97 }
            }
            transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: menu.x,
              top: menu.y,
            }}
            className="macos-popover-vibrancy border-glass-border bg-surface/90 dark:bg-window/88 text-text-primary shadow-window-focused fixed z-[975] min-w-[216px] origin-top-left rounded-[10px] border p-1.5 backdrop-blur-3xl backdrop-saturate-200 select-none"
          >
            {menu.items.map((entry) => {
              if (entry.kind === "separator") {
                return (
                  <div
                    key={entry.id}
                    role="separator"
                    className="bg-divider mx-2 my-1 h-px"
                  />
                );
              }

              const isKeyboardFocused =
                !entry.disabled && focusedItemId === entry.id;

              return (
                <button
                  key={entry.id}
                  type="button"
                  role="menuitem"
                  disabled={entry.disabled}
                  onMouseEnter={() => {
                    if (!entry.disabled) {
                      setFocusedState({ menuRef: menu, index: -1 });
                    }
                  }}
                  onClick={() => {
                    closeMenu();
                    entry.onSelect();
                  }}
                  className={cn(
                    "group/item flex w-full cursor-default items-center justify-between gap-4 rounded-[6px] px-2.5 py-1.5 text-left text-[12.5px] leading-tight font-medium transition-colors duration-75 disabled:pointer-events-none disabled:opacity-40",
                    isKeyboardFocused
                      ? "bg-os-accent text-os-accent-foreground"
                      : "text-text-primary hover:bg-os-accent hover:text-os-accent-foreground"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {entry.icon ? (
                      <span
                        className={cn(
                          "shrink-0 opacity-75 transition-opacity group-hover/item:opacity-100",
                          isKeyboardFocused && "opacity-100"
                        )}
                        aria-hidden="true"
                      >
                        {entry.icon}
                      </span>
                    ) : null}
                    <span className="truncate">{entry.label}</span>
                  </span>

                  {entry.shortcut ? (
                    <span
                      className={cn(
                        "shrink-0 font-mono text-[11px] opacity-55 group-hover/item:opacity-85",
                        isKeyboardFocused && "opacity-85"
                      )}
                    >
                      {entry.shortcut}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Floating macOS Sequoia "Get Info" Inspector Panel */}
      <AnimatePresence>
        {info ? (
          <motion.aside
            key={info.title}
            role="dialog"
            aria-label={`${info.title} Info`}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 8 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 6 }
            }
            transition={{ type: "spring", bounce: 0, duration: 0.28 }}
            className="rounded-window macos-popover-vibrancy border-glass-border bg-surface/90 dark:bg-window/88 text-text-primary shadow-window-focused fixed top-14 right-6 z-[970] w-[312px] overflow-hidden border backdrop-blur-3xl backdrop-saturate-200"
          >
            {/* Compact macOS Info Title Bar */}
            <div className="bg-window-header border-divider flex h-9 items-center justify-between border-b px-3 select-none">
              <button
                type="button"
                onClick={closeInfo}
                aria-label={`Close ${info.title} Info`}
                className="bg-traffic-close text-canvas/85 focus-visible:outline-ring group/close flex size-3 items-center justify-center rounded-full transition-transform focus-visible:outline-2 active:scale-95"
              >
                <svg
                  viewBox="0 0 8 8"
                  className="size-2 opacity-0 transition-opacity group-hover/close:opacity-100"
                  aria-hidden="true"
                >
                  <path
                    d="M1.75 1.75L6.25 6.25M6.25 1.75L1.75 6.25"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              <span className="text-text-secondary truncate px-2 text-xs font-semibold">
                {info.title} Info
              </span>
              <span className="w-3" aria-hidden="true" />
            </div>

            <div className="space-y-4 p-4">
              {/* Header Identity Block */}
              <div className="flex items-center gap-3">
                <div className="border-divider bg-surface-muted/75 flex size-13 shrink-0 items-center justify-center rounded-xl border p-1.5">
                  <Image
                    src={info.icon}
                    alt=""
                    width={44}
                    height={44}
                    className="size-10 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-text-primary truncate text-sm font-semibold">
                    {info.title}
                  </h3>
                  <p className="text-text-muted mt-0.5 text-xs">{info.kind}</p>
                  {info.subtitle ? (
                    <p className="text-text-secondary mt-0.5 line-clamp-1 text-[11px]">
                      {info.subtitle}
                    </p>
                  ) : null}
                </div>
              </div>

              {/* Hairline Metadata Ledger */}
              {info.rows.length > 0 ? (
                <dl className="border-divider space-y-2 border-t pt-3 text-xs">
                  {info.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-3"
                    >
                      <dt className="text-text-muted shrink-0">{row.label}</dt>
                      <dd className="text-text-primary text-right font-medium">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {/* Optional Summary */}
              {info.summary ? (
                <p className="border-divider text-text-secondary border-t pt-3 text-xs leading-relaxed">
                  {info.summary}
                </p>
              ) : null}

              {/* Quick Actions */}
              {info.primaryAction || info.copyUrl ? (
                <div className="border-divider flex items-center gap-2 border-t pt-3">
                  {info.primaryAction ? (
                    <button
                      type="button"
                      onClick={() => {
                        const action = info.primaryAction;
                        closeInfo();
                        action?.onClick();
                      }}
                      className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90 focus-visible:outline-2"
                    >
                      <span>{info.primaryAction.label}</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </button>
                  ) : null}

                  {info.copyUrl ? (
                    <button
                      type="button"
                      onClick={handleCopyInfoLink}
                      className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
                    >
                      {copiedLink ? (
                        <>
                          <Check
                            className="text-terminal-green size-3.5"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
