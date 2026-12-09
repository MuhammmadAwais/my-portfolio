# UI Tokens — Tailwind CSS v4 (`src/app/globals.css`)

Single source of truth for all colors, glass materials, radii, shadows, and typography tokens in `my-portfolio`. Derived from `DESIGN.md` and `context/designs/macos-portfolio/tokens/figma-variables.json`.

> **Strict Rule:** Never hardcode hex/rgba values or raw Tailwind color utilities (`bg-zinc-900`, `text-blue-500`) inside components. Always use the semantic token classes below (`bg-window`, `border-glass-border`, `text-os-accent`, `text-foreground`, etc.).

---

## Reference `globals.css` Token Architecture

```css
@import "tailwindcss";
@import "tw-animate-css";
@plugin "@tailwindcss/typography";

@custom-variant dark (&:where(.dark, .dark *));

/* Light Mode Tokens (macOS Sequoia Light) */
:root {
  --canvas: #eef2f9;
  --background: #f5f5f7;
  --foreground: #1d1d1f;

  --surface: #ffffff;
  --surface-elevated: #ffffff;
  --surface-muted: #f4f5f7;

  --window: rgba(255, 255, 255, 0.82);
  --window-solid: #ffffff;
  --window-header: rgba(236, 236, 240, 0.88);
  --sidebar: rgba(234, 234, 238, 0.74);
  --menubar: rgba(255, 255, 255, 0.58);
  --dock: rgba(255, 255, 255, 0.38);

  --text-primary: #1d1d1f;
  --text-secondary: #515154;
  --text-muted: #86868b;

  --glass-border: rgba(0, 0, 0, 0.1);
  --glass-highlight: rgba(255, 255, 255, 0.65);
  --border: rgba(0, 0, 0, 0.1);
  --divider: rgba(0, 0, 0, 0.08);
  --ring: #007aff;

  --os-accent: #007aff;
  --os-accent-foreground: #ffffff;
  --os-accent-soft: rgba(0, 122, 255, 0.14);

  --traffic-close: #ff5f57;
  --traffic-minimize: #febc2e;
  --traffic-maximize: #28c840;
  --terminal-green: #248a3d;
  --os-warning: #d97706;
  --os-danger: #ff3b30;

  --shadow-window:
    0 18px 40px rgba(0, 0, 0, 0.16), 0 0 0 0.5px rgba(0, 0, 0, 0.08);
  --shadow-window-focused:
    0 28px 70px rgba(0, 0, 0, 0.28), 0 0 0 0.5px rgba(0, 0, 0, 0.14);
  --shadow-dock: 0 20px 50px rgba(0, 0, 0, 0.22);
}

/* Default Dark Mode Tokens (macOS Sequoia Dark Liquid Glass) */
.dark {
  --canvas: #07080d;
  --background: #09090b;
  --foreground: #f5f5f7;

  --surface: #16161a;
  --surface-elevated: #222228;
  --surface-muted: #1b1b21;

  --window: rgba(22, 22, 26, 0.78);
  --window-solid: #16161a;
  --window-header: rgba(38, 38, 44, 0.82);
  --sidebar: rgba(28, 28, 34, 0.68);
  --menubar: rgba(18, 18, 24, 0.56);
  --dock: rgba(255, 255, 255, 0.12);

  --text-primary: #f5f5f7;
  --text-secondary: #a1a1aa;
  --text-muted: #71717a;

  --glass-border: rgba(255, 255, 255, 0.14);
  --glass-highlight: rgba(255, 255, 255, 0.22);
  --border: rgba(255, 255, 255, 0.12);
  --divider: rgba(255, 255, 255, 0.08);
  --ring: #0a84ff;

  --os-accent: #0a84ff;
  --os-accent-foreground: #ffffff;
  --os-accent-soft: rgba(10, 132, 255, 0.18);

  --traffic-close: #ff5f57;
  --traffic-minimize: #febc2e;
  --traffic-maximize: #28c840;
  --terminal-green: #30d158;
  --os-warning: #ffd60a;
  --os-danger: #ff453a;

  --shadow-window:
    0 18px 40px rgba(0, 0, 0, 0.35), 0 0 0 0.5px rgba(255, 255, 255, 0.08);
  --shadow-window-focused:
    0 28px 70px rgba(0, 0, 0, 0.58), 0 0 0 0.5px rgba(255, 255, 255, 0.16);
  --shadow-dock: 0 24px 60px rgba(0, 0, 0, 0.5);
}

@theme inline {
  --color-canvas: var(--canvas);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-surface-elevated: var(--surface-elevated);
  --color-surface-muted: var(--surface-muted);
  --color-muted: var(--surface-muted);
  --color-muted-foreground: var(--text-secondary);

  --color-window: var(--window);
  --color-window-solid: var(--window-solid);
  --color-window-header: var(--window-header);
  --color-sidebar: var(--sidebar);
  --color-menubar: var(--menubar);
  --color-dock: var(--dock);

  --color-text-primary: var(--text-primary);
  --color-text-secondary: var(--text-secondary);
  --color-text-muted: var(--text-muted);

  --color-glass-border: var(--glass-border);
  --color-glass-highlight: var(--glass-highlight);
  --color-border: var(--border);
  --color-divider: var(--divider);
  --color-ring: var(--ring);

  --color-os-accent: var(--os-accent);
  --color-os-accent-foreground: var(--os-accent-foreground);
  --color-os-accent-soft: var(--os-accent-soft);

  --color-traffic-close: var(--traffic-close);
  --color-traffic-minimize: var(--traffic-minimize);
  --color-traffic-maximize: var(--traffic-maximize);
  --color-terminal-green: var(--terminal-green);
  --color-os-warning: var(--os-warning);
  --color-os-danger: var(--os-danger);

  --font-sans:
    var(--font-geist-sans), -apple-system, BlinkMacSystemFont, system-ui,
    sans-serif;
  --font-display: var(--font-instrument-serif), Georgia, serif;
  --font-mono: var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace;

  --radius-window: 0.875rem;
  --radius-widget: 1.25rem;
  --radius-dock: 1.375rem;
  --radius-ios-sheet: 1.75rem;

  --shadow-window: var(--shadow-window);
  --shadow-window-focused: var(--shadow-window-focused);
  --shadow-dock: var(--shadow-dock);
}
```

---

## Reduced-Transparency Override

Always support OS accessibility preferences cleanly inside `globals.css`:

```css
@media (prefers-reduced-transparency: reduce) {
  :root,
  .dark {
    --window: var(--window-solid);
    --window-header: var(--surface-elevated);
    --sidebar: var(--surface-muted);
    --menubar: var(--window-solid);
    --dock: var(--surface-elevated);
  }
}
```

---

## Obsidian Dark Editorial Tokens (Fixed Dark for 3D Scenes)

Exposed via `@theme inline` as `bg-editorial-bg`, `bg-editorial-surface`, `bg-editorial-elevated`, `border-editorial-elevated`, `bg-editorial-muted`, `bg-editorial-badge`, `bg-editorial-glass`, `bg-editorial-overlay`, `text-editorial-text`, `text-editorial-text-800`, `text-editorial-text-700`, `text-editorial-text-600`, `text-editorial-text-500`, plus `.editorial-gray-gradient`, `.editorial-head-text`, `.editorial-grid-container`, `.editorial-btn`, `.editorial-arrow-btn`, `.editorial-tech-logo`, `.editorial-field-*`, `.editorial-social-icon`, and `.waving-hand`.
