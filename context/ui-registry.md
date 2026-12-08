# UI Registry

Living component pattern registry for `my-portfolio`. Read this file before creating any UI component, and run `/imprint` immediately after completing any new UI component or surface so every future session stays visually consistent.

---

## How to Use

1. Check if a matching primitive or window/surface pattern already exists below.
2. Reuse or match its exact semantic token classes (`context/ui-tokens.md`).
3. After building a new UI component, run `/imprint` to record its visual signature here.

---

## Registered Components

### ThemeToggle

- **File:** `src/components/ui/theme-toggle.tsx`
- **Last updated:** 2026-12-03
- **Role:** Accessible Dark/Light theme switcher using `useSyncExternalStore` hydration guard + `next-themes`.

| Property            | Classes                                                                                                              |
| :------------------ | :------------------------------------------------------------------------------------------------------------------- |
| Container           | `inline-flex h-9 w-9 items-center justify-center rounded-full`                                                       |
| Background & Border | `border border-border bg-surface text-foreground`                                                                    |
| Interactive States  | `transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring` |

### FadeIn

- **File:** `src/components/ui/fade-in.tsx`
- **Last updated:** 2026-12-03
- **Role:** Subtle GPU-composited entrance reveal (`opacity` + `y: 12 → 0`, `[0.22, 1, 0.36, 1]`).

### WindowFrame

- **File:** `src/features/window-manager/components/window-frame.tsx`
- **Last updated:** 2026-12-08
- **Role:** macOS Sequoia Liquid-Glass window chrome (`40px` draggable title bar, traffic lights, focus z-index promotion, maximize/minimize, `APPLE_SPRING` `bounce: 0`).

| Property            | Classes                                                                                                                            |
| :------------------ | :--------------------------------------------------------------------------------------------------------------------------------- |
| Container (Default) | `rounded-window bg-window text-text-primary flex flex-col overflow-hidden border backdrop-blur-2xl will-change-transform`          |
| Focused vs Inactive | Focused: `border-glass-highlight shadow-window-focused` / Inactive: `border-glass-border shadow-window`                            |
| Maximized           | `fixed inset-x-0 top-9 bottom-0 rounded-none border-x-0 border-b-0`                                                                |
| Title Bar (`40px`)  | `bg-window-header border-divider flex h-10 shrink-0 items-center justify-between border-b px-3.5 select-none`                      |
| Traffic Lights      | `size-3 rounded-full active:scale-95` (`bg-traffic-close`, `bg-traffic-minimize`, `bg-traffic-maximize`, group-hover micro glyphs) |

### DesktopWallpaper

- **File:** `src/features/desktop/components/desktop-wallpaper.tsx`
- **Last updated:** 2026-12-08
- **Role:** Full-viewport `z-0` Dark/Light adaptive aurora-silk canvas + static fallback image under `prefers-reduced-motion` or non-aurora presets; pauses when hidden or maximized.

| Property | Classes                                                                       |
| :------- | :---------------------------------------------------------------------------- |
| Wrapper  | `bg-canvas pointer-events-none fixed inset-0 z-0 overflow-hidden select-none` |
| Canvas   | `absolute inset-0 h-full w-full opacity-95 transition-opacity duration-500`   |
