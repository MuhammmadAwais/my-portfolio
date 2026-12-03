# Feature Slices (`src/features/`)

This codebase uses a **Feature-Sliced Architecture** tailored for Next.js 16 App Router.

## Dependency Rule

```text
src/app/  ──►  src/features/<slice>  ──►  src/components/ui/, src/hooks/, src/lib/, src/types/, src/config/
```

1. **Self-Contained Slices:** Each folder inside `src/features/` owns its domain UI, state, hooks, and types:
   ```text
   src/features/<slice>/
   ├── components/     # Feature-scoped React Server & Client components
   ├── hooks/          # Feature-scoped state & interaction hooks
   ├── data/           # Typed static content or server queries
   ├── types.ts        # Feature-scoped TypeScript contracts
   └── index.ts        # Public barrel export (the ONLY entry point for external imports)
   ```
2. **No Cross-Feature Internal Imports:** One feature must never import internal files from another feature (`@/features/finder/components/...`). Cross-feature composition happens in `src/app/` or via public barrels (`@/features/window-manager`).
3. **Shared Kernel:** Reusable, domain-agnostic primitives belong in `src/components/ui/`, `src/hooks/`, `src/lib/`, and `src/types/`.

## Portfolio Feature Slices

- `desktop/` — Wallpaper, top macOS Menu Bar, bottom magnified Dock, desktop shortcut icons.
- `window-manager/` — Draggable/resizable window chrome, focus z-index stack, minimize/maximize/close lifecycle.
- `mobile-shell/` — Responsive iOS-inspired viewport shell, Status Bar, Home Screen grid, and bottom Tab Bar.
- `finder/` — Projects explorer, case-study detail (`Specific-Project`), screenshot preview, and text/notes viewer.
- `terminal/` — Interactive developer CLI & categorized Tech Stack view.
- `safari/` — Technical articles / blog reader and curated external resource viewer.
- `photos/` — Bento gallery / Photo Dump viewer.
- `resume/` — Interactive PDF resume viewer and one-click download.
- `about/` — Muhammad Awais Latif's developer story, experience, and highlights.
- `contact/` — Social channels & Supabase-backed direct inquiry workflow.
