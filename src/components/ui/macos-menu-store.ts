import type * as React from "react";
import { create } from "zustand";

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

export interface MacosMenuStoreState {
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

/**
 * Lightweight Zustand store for macOS Context Menus and Get Info panels,
 * split from `MacosContextMenuHost` so Desktop boot never pulls the menu/inspector
 * UI bundle until a user actually right-clicks or inspects an item.
 */
export const useMacosMenuStore = create<MacosMenuStoreState>((set) => ({
  menu: null,
  info: null,
  openMenu: (x, y, items) => set({ menu: { x, y, items } }),
  closeMenu: () => set({ menu: null }),
  openInfo: (info) => set({ menu: null, info }),
  closeInfo: () => set({ info: null }),
}));
