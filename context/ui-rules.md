# UI Rules — Layout, Motion Physics, Responsive Modes & Performance

Practical UI constraints governing every component in `my-portfolio`. Always pair with `DESIGN.md`, `context/ui-tokens.md`, and `.agents/skills/apple-design/SKILL.md`.

---

## 1. Viewport & Responsive Mode Breakpoints

| Viewport                                            | Active Shell                                                                                                                 | Scroll Behavior                                                                                                                                                                   |
| :-------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Desktop (`>= 1024px`)**                           | Full macOS Sequoia Desktop (`Menu Bar` + draggable/resizable `Windows` + magnified `Dock` + Desktop Icons & Showreel Widget) | Root viewport locked (`h-dvh w-dvw overflow-hidden`); scrolling happens strictly _inside_ window content panes (or full-page when Editorial Mode / `/projects/[slug]` is active). |
| **Tablet (`768px – 1023px`)**                       | Compact macOS Desktop (centered single-focus or snapped windows, touch-friendly `44px` hit targets, non-hover Dock)          | Root viewport locked in OS mode; internal smooth scroll in windows.                                                                                                               |
| **Mobile (`< 768px`)**                              | Adaptive **iOS Shell** (`Status Bar` + Showreel Widget + 4-col App Grid + bottom `Tab Bar` + swipeable spring sheets)        | Native touch momentum & rubber-band sheets.                                                                                                                                       |
| **Editorial Mode / `/projects/[slug]` (Any width)** | Full-bleed Apple-product-page scrollable layout (`max-w-6xl` container)                                                      | Document-level smooth scroll (`Lenis` + `GSAP ScrollTrigger` when `prefers-reduced-motion: no-preference`).                                                                       |

---

## 2. Deterministic Z-Index Architecture

Never invent arbitrary `z-[9999]` classes. Follow this exact stack:

| Layer                                           |   Z-Index    | Responsibility                                            |
| :---------------------------------------------- | :----------: | :-------------------------------------------------------- |
| Wallpaper / Shader Canvas                       |    `z-0`     | Dynamic shader or static wallpaper substrate              |
| Desktop Icons & Sonoma Widgets                  |    `z-10`    | `Resume.pdf`, Project folders, Showreel Widget            |
| App Windows (`WindowManager`)                   | `100 .. 899` | Dynamic incrementing focus counter starting at `100`      |
| Sticky Case-Study PiP Player                    |  `z-[900]`   | Floating Picture-in-Picture walkthrough corner player     |
| Bottom macOS Dock                               |  `z-[920]`   | Always accessible unless a window enters full-screen mode |
| Top macOS Menu Bar                              |  `z-[940]`   | Persistent top `36px` system bar                          |
| Menu Popovers & Control Center                  |  `z-[950]`   | Anchored below Menu Bar triggers                          |
| QuickTime Showreel Lightbox & `Cmd+K` Spotlight |  `z-[980]`   | System-level overlay with subtle backdrop scrim           |

---

## 3. Apple Motion & Spring Rules (`apple-design`)

1. **Instant Press Feedback:** Interactive triggers respond on `pointerdown` (`active:scale-[0.97] transition-transform duration-100`), never waiting for `click` release.
2. **Critically-Damped Default (`bounce: 0`):** Window opens, popover reveals, tab switches, and Spotlight transitions use `type: "spring", bounce: 0, duration: 0.35` — crisp settle with zero cartoon wobble.
3. **Origin-Aware Continuity:** Windows and Quick Look previews animate from their trigger element's bounding rect (`transformOrigin` or Motion `layoutId`), and minimize/close back along the exact reverse trajectory.
4. **Momentum Bounce (`bounce: 0.18`):** Reserve subtle overshoot strictly for velocity-carrying gestures (Dock icon magnification, flicking an iOS bottom sheet).
5. **GPU-Only Properties:** Animate `transform` and `opacity` (plus `backdrop-filter` only on discrete enter/exit). Never animate `top`, `left`, `width`, or `height` during pointer dragging — update `transform: translate3d(x, y, 0)` directly.
6. **Reduced Motion:** Respect `useReducedMotion()` / `@media (prefers-reduced-motion: reduce)` by swapping spatial zooms, 3D tilts, and scroll pinning for `180ms` opacity cross-fades.

---

## 4. Video, 3D & Accessibility Guardrails

- **Videos:** Always include `playsInline`, `preload="metadata"`, explicit `width`/`height` or `aspect-video` (zero CLS), and a Cloudinary `poster` image. Micro UI Loops (`5–8s`) and the Desktop Showreel Widget (`6s`) must have **no audio track** and `muted` set; pause playback via `IntersectionObserver` or window visibility when hidden/minimized.
- **3D (`React Three Fiber`):** Load every 3D scene via `next/dynamic(..., { ssr: false })` with a glass shimmer skeleton. Enforce **max 1 active `<Canvas>`** at a time, cap `dpr={[1, 1.75]}`, and use `frameloop="demand"` whenever camera/model sits idle.
- **Keyboard & A11y:** Every window, Dock icon, traffic-light control (`aria-label="Close Finder window"`), and `Cmd+K` item must be operable via keyboard (`Tab`, `Escape` closes topmost modal/Quick Look, visible `focus-visible:outline-2 focus-visible:outline-ring`).
