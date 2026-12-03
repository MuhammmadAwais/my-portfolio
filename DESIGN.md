---
name: Apple Liquid Glass — Sequoia Dark-First Portfolio System
defaultTheme: dark
colors:
  dark:
    canvas: "#07080d"
    window-bg: "rgba(22, 22, 26, 0.78)"
    window-solid: "#16161a"
    window-header: "rgba(38, 38, 44, 0.82)"
    sidebar-bg: "rgba(28, 28, 34, 0.68)"
    dock-bg: "rgba(255, 255, 255, 0.12)"
    menubar-bg: "rgba(18, 18, 24, 0.56)"
    surface-elevated: "#222228"
    surface-muted: "#1b1b21"
    text-primary: "#f5f5f7"
    text-secondary: "#a1a1aa"
    text-muted: "#71717a"
    glass-border: "rgba(255, 255, 255, 0.14)"
    glass-highlight: "rgba(255, 255, 255, 0.22)"
    divider: "rgba(255, 255, 255, 0.08)"
  light:
    canvas: "#eef2f9"
    window-bg: "rgba(255, 255, 255, 0.82)"
    window-solid: "#ffffff"
    window-header: "rgba(236, 236, 240, 0.88)"
    sidebar-bg: "rgba(234, 234, 238, 0.74)"
    dock-bg: "rgba(255, 255, 255, 0.38)"
    menubar-bg: "rgba(255, 255, 255, 0.58)"
    surface-elevated: "#ffffff"
    surface-muted: "#f4f5f7"
    text-primary: "#1d1d1f"
    text-secondary: "#515154"
    text-muted: "#86868b"
    glass-border: "rgba(0, 0, 0, 0.10)"
    glass-highlight: "rgba(255, 255, 255, 0.65)"
    divider: "rgba(0, 0, 0, 0.08)"
  system:
    accent: "#0a84ff"
    accent-light: "#007aff"
    accent-soft: "rgba(10, 132, 255, 0.18)"
    traffic-close: "#ff5f57"
    traffic-minimize: "#febc2e"
    traffic-maximize: "#28c840"
    terminal-green: "#30d158"
    warning: "#ffd60a"
    danger: "#ff453a"
typography:
  sans: "Geist Sans, -apple-system, BlinkMacSystemFont, SF Pro Text, sans-serif"
  display: "Instrument Serif, Georgia, serif"
  mono: "Geist Mono, SFMono-Regular, ui-monospace, monospace"
radii:
  menubar-pill: "0.375rem"
  control: "0.5rem"
  window: "0.875rem"
  widget: "1.25rem"
  dock: "1.375rem"
  ios-sheet: "1.75rem"
---

# Design System — Apple Liquid Glass (`my-portfolio`)

## 1. Visual Philosophy & Anti-Clone Identity

This portfolio translates **macOS Sequoia / iOS 18 Human Interface Craft** to the web for **Muhammad Awais Latif (Senior Frontend Engineer & Full-Stack AI-Assisted Web Developer)**.

While anchored in the layout architecture of the `MacOS Portfolio` Figma reference (`Ckc3mQpX1w8g1oz7TrBHf6`), it deliberately elevates beyond tutorial clones through four signature decisions:

1. **Dark-First Liquid Glass:** Opens in Dark Mode by default (`#16161A/78%` frosted acrylic, `backdrop-filter: blur(40px) saturate(180%)`, `1px` top specular highlight) so the **Sonoma Showreel Video Widget**, **Dynamic Shader Wallpaper**, **3D Globe**, and **Interactive Terminal** command immediate visual depth. Full Light Mode remains 1-click away in the Menu Bar / Control Center.
2. **Precision Typography Trinity:** Replaces casual script/novelty fonts with self-hosted **Geist Sans** (optical UI clarity), **Geist Mono** (Terminal, `Cmd+K` shortcuts, tabular metrics), and an optional crisp **Instrument Serif Italic** editorial accent for hero display moments.
3. **Physical Apple Springs (`apple-design`):** Every interactive element responds on `pointerdown`, tracks `1:1` during drag, and animates with critically-damped springs (`bounce: 0` for windows/menus; `bounce: 0.18` only for momentum gestures like Dock magnification or sheet flicks).
4. **Dual-Mode Restraint:** Desktop windows stay compact, scannable, and faithful to macOS chrome, while opening a **`Full Case Study` (`/projects/[slug]`)** or **Editorial Scroll View** unlocks spacious Apple-product-page scroll storytelling.

---

## 2. Material & Depth Hierarchy

Never stack two light translucent layers directly on top of one another. Hierarchy is encoded by **material thickness + specular edge**:

| Surface                               | Blur & Saturation           | Border Treatment                                                  | Shadow                                                      |
| :------------------------------------ | :-------------------------- | :---------------------------------------------------------------- | :---------------------------------------------------------- |
| **Menu Bar (`36px` h)**               | `blur(28px) saturate(180%)` | Bottom `1px` `var(--divider)`                                     | None                                                        |
| **Desktop Showreel Widget**           | `blur(32px) saturate(180%)` | `1px` `var(--glass-border)` + subtle top `var(--glass-highlight)` | `0 16px 36px rgba(0,0,0,0.32)`                              |
| **Inactive OS Window**                | `blur(36px) saturate(160%)` | `1px` `var(--glass-border)`                                       | `0 18px 40px rgba(0,0,0,0.28)`                              |
| **Focused OS Window**                 | `blur(48px) saturate(190%)` | `1px` `var(--glass-highlight)`                                    | `0 28px 70px rgba(0,0,0,0.50), 0 0 0 0.5px rgba(0,0,0,0.4)` |
| **Floating Dock & `Cmd+K` Spotlight** | `blur(48px) saturate(200%)` | `1px` `var(--glass-highlight)`                                    | `0 24px 60px rgba(0,0,0,0.48)`                              |

---

## 3. Typography Scale & Optical Tracking

Following Apple WWDC typography rules, tracking tightens as font size grows and loosens at micro label sizes:

| Token Role                  | Font                                            | Size                          | Weight                     | Line Height | Tracking   |
| :-------------------------- | :---------------------------------------------- | :---------------------------- | :------------------------- | :---------- | :--------- |
| **Desktop Hero Display**    | `Geist Sans` (+ `Instrument Serif` italic word) | `clamp(2.5rem, 5vw, 4.25rem)` | `600` (`400` italic serif) | `1.06`      | `-0.03em`  |
| **Case Study H1**           | `Geist Sans`                                    | `clamp(2rem, 4vw, 3.25rem)`   | `700`                      | `1.10`      | `-0.025em` |
| **Window / Section H2**     | `Geist Sans`                                    | `1.25rem` (`20px`)            | `600`                      | `1.30`      | `-0.015em` |
| **Window Title Bar**        | `Geist Sans`                                    | `0.8125rem` (`13px`)          | `600`                      | `1.25`      | `-0.005em` |
| **Menu Bar & Sidebar Item** | `Geist Sans`                                    | `0.8125rem` (`13px`)          | `500`                      | `1.25`      | `0em`      |
| **Body Copy (Case Study)**  | `Geist Sans`                                    | `1rem` (`16px`)               | `400`                      | `1.65`      | `0em`      |
| **Body Compact (OS Panes)** | `Geist Sans`                                    | `0.875rem` (`14px`)           | `400`                      | `1.50`      | `0em`      |
| **Micro Badge / Shortcut**  | `Geist Mono`                                    | `0.6875rem` (`11px`)          | `500`                      | `1.20`      | `+0.02em`  |
| **Terminal / Code Readout** | `Geist Mono`                                    | `0.8125rem` (`13px`)          | `400`                      | `1.60`      | `0em`      |

---

## 4. Core Component Specifications

### A. Window Chrome (`WindowFrame`)

- **Radius:** `14px` (`rounded-[14px]`), `overflow-hidden`.
- **Title Bar (`40px` height):** Left traffic lights (`12px` circles with `8px` gap: Close `#FF5F57`, Minimize `#FEBC2E`, Maximize `#28C840`; hover reveals subtle `×`, `–`, `+` glyphs inside all three dots simultaneously), centered window title (`13px` semibold), optional right toolbar actions (Finder view switcher, Quick Look button, external link).
- **Interactions:** Drag via Pointer Events on title bar (`1:1` grab-offset preserved, bounded so title bar never escapes below Menu Bar), click anywhere inside window promotes its `zIndex` to top of stack, double-click title bar or click green button toggles maximized workspace fill (`top: 36px` to above Dock).

### B. Sonoma Desktop Showreel Widget & QuickTime X Player

- **Desktop Widget (`280px × 176px`):** Anchored cleanly on the Desktop (`rounded-[20px]` glass frame), playing Saif's silent `6s` teaser loop (`object-cover`) with a frosted pill `"▶ Showreel · 0:40"` in the bottom-left.
- **QuickTime Expansion:** Clicking the widget morphs (`layoutId="showreel-player"`) into a centered `16:9` frameless QuickTime X window (`max-w-4xl`) playing the full `30–45s` Showreel with sound enabled, auto-hiding floating glass scrubber, chapter pills, and `Esc` / close button.

### C. Finder (`Work` Explorer + Live Micro-Loop Preview)

- **Layout:** Left frosted sidebar (`192px` w: `Favorites` & `Projects`) + Right content workspace supporting **Icon Grid View** (matching Figma `02` & `03`) and **Split Preview View** (where selecting a project plays Saif's silent `5–8s` Micro UI Loop above tech tags, TL;DR, Live URL, and `"Open Full Case Study →"` CTA).

### D. `Cmd+K` Spotlight + "Ask Awais AI"

- **Container:** Centered top-third modal (`max-w-[620px]`, `rounded-2xl`, heavy `blur(48px)` glass), instant input autofocus, keyboard arrow navigation (`↑`/`↓`/`Enter`/`Esc`), switching seamlessly to streaming **"Ask Awais AI"** mode when the user types a natural-language question or clicks `"Ask AI"`.

### E. Adaptive Mobile iOS Shell (`< 768px`)

- **Home Screen:** Top iOS Status Bar (`54px`: live time + status icons), Sonoma Showreel Widget card at top of grid, crisp `4-column` squircle app icons (`rounded-[18px]`), and frosted bottom Dock / Tab Bar (`83px` height).
- **App Presentation:** Tapping an app opens an interruptible iOS spring sheet (`damping ~0.85, response 0.32`) with swipe-down rubber-band dismissal and a persistent `"Go back"` header matching Figma Row 4 (`402×874`).
