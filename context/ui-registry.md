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
