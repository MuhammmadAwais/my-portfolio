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
- **Last updated:** 2026-12-24
- **Role:** macOS Sequoia Liquid-Glass window chrome (`40px` draggable title bar, 60fps 8-direction edge/corner resizing, smooth `APPLE_SPRING` windowed fullscreen with diagonal `⤢`/`⤡` green traffic-light glyphs, per-app `localStorage` geometry & fullscreen memory across close/reopen and reloads, `Ctrl+Cmd+F`/`Alt+Enter`, and `Escape`-exits-fullscreen-first priority).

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

### MenuBar & ControlCenter

- **Files:** `src/features/desktop/components/menu-bar.tsx`, `src/features/desktop/components/control-center.tsx`
- **Last updated:** 2026-12-08
- **Role:** Fixed `36px` top macOS MenuBar (`z-[940]`, active app switcher, nav shortcuts, `Editorial`/`macOS` pill, Spotlight trigger, `tabular-nums` clock) + anchored Control Center glass popover (`z-[950]`, theme, view mode, wallpaper presets, UI Sound FX switch).

| Property              | Classes                                                                                                                                                   |
| :-------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MenuBar Container     | `fixed inset-x-0 top-0 z-[940] flex h-9 items-center justify-between border-b border-divider bg-menubar px-3.5 backdrop-blur-xl`                          |
| ControlCenter Popover | `fixed top-11 right-3 z-[950] w-76 origin-top-right rounded-widget border border-glass-highlight bg-window p-3.5 shadow-window-focused backdrop-blur-2xl` |

### MacosDock

- **File:** `src/features/desktop/components/macos-dock.tsx`
- **Last updated:** 2026-12-24
- **Role:** Floating frosted bottom dock (`z-[920]`) with Gaussian pointer-distance spring magnification, hover tooltips, open-window active dots, and automatic macOS hide-on-fullscreen with `12px` bottom-edge hover reveal (`z-[915]`).

| Property      | Classes                                                                                                                                                    |
| :------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dock Pill     | `flex h-[72px] items-end gap-2.5 rounded-dock border border-glass-highlight bg-dock px-3 pt-2 pb-1.5 shadow-dock backdrop-blur-2xl`                        |
| Tooltip & Dot | Tooltip: `rounded-lg border border-glass-border bg-window px-2.5 py-1 text-xs shadow-window backdrop-blur-xl` / Dot: `size-1 rounded-full bg-text-primary` |

### FinderWindow & Quick Look

- **Files:** `src/features/finder/components/finder-window.tsx`, `src/features/finder/components/quick-look-windows.tsx`
- **Last updated:** 2026-12-24
- **Role:** Portfolio Finder workspace with frosted left sidebar (`Work`, `About me`, `Resume`, `Archive` + Projects list), back/forward history, live search filter, per-project `UI & Mockups` subfolder holding all project screens as visual thumbnails, unified Safari Case Study routing, genuine-only `About me` (`Bio.txt`, `Highlights.txt`, `Resume.pdf`), and multi-image Preview.app + TextEdit Quick-Look windows.

| Property         | Classes                                                                                                                                   |
| :--------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| Finder Sidebar   | `border-divider bg-sidebar flex shrink-0 border-b p-3 sm:w-48 sm:flex-col sm:border-r sm:border-b-0`                                      |
| Active/Idle Item | Active: `bg-os-accent-soft text-os-accent font-medium` / Idle: `text-text-secondary hover:bg-surface-elevated/55 hover:text-text-primary` |
| Workspace Grid   | `bg-window-solid/55 flex-1 overflow-y-auto p-5` with `grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4`                               |

### ResumeWindow (macOS Preview.app PDF Viewer)

- **Files:** `src/features/resume/components/resume-window.tsx`, `src/features/resume/components/pdf-document-canvas.tsx`
- **Last updated:** 2026-12-24
- **Role:** Exact macOS Sequoia Preview.app PDF viewer rendering the real `/assets/resume.pdf` pixel-for-pixel via lazy-loaded `pdfjs-dist` + local `/pdf.worker.min.mjs` (0 KB on initial `/` bundle) with live Retina `<canvas>` pages, clickable PDF link annotations, real text search highlights, collapsible miniature thumbnail sidebar, Print, Download, and Open in New Tab.

| Property       | Classes                                                                                                                                              |
| :------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thumbnail Rail | `border-divider bg-sidebar hidden w-28 shrink-0 flex-col items-center border-r px-3 py-4 sm:flex` + miniature `macos-pdf-paper ring-os-accent`       |
| Print Sheet    | `macos-pdf-paper mx-auto w-full max-w-[560px] origin-top rounded-[2px] p-7 sm:p-9` over `macos-preview-canvas` (authentic white sheet in Dark/Light) |

### SafariToolbar (Case Studies Browser)

- **File:** `src/features/safari/components/safari-window.tsx`
- **Last updated:** 2026-12-24
- **Role:** Native macOS Safari Case Studies browser with Back/Forward history, live address/search bar (`awais-latif.dev/case-studies`), all 5 `DEMO_PROJECTS` studies, and lazy inline `CaseStudyReader` (`mode="window"`) + `Full Page ↗` toolbar link.

| Property    | Classes                                                                                                                              |
| :---------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| Address Bar | `border-divider bg-surface/65 placeholder:text-text-muted focus-visible:outline-ring h-7 w-full rounded-lg border pr-3 pl-8 text-xs` |

### TerminalMatrix

- **File:** `src/features/terminal/components/terminal-window.tsx`
- **Last updated:** 2026-12-08
- **Role:** Monospaced CLI tech stack matrix (`@awais % show techstack`) with green checkmarks and tabular render-time footer.

| Property    | Classes                                                                                 |
| :---------- | :-------------------------------------------------------------------------------------- |
| Body        | `bg-window-solid/90 p-5 font-mono text-[13px] text-text-primary`                        |
| Status Line | `text-terminal-green flex items-center gap-2` + `border-divider border-t border-dashed` |

### IosSpringSheet

- **File:** `src/features/mobile-shell/components/ios-spring-sheet.tsx`
- **Last updated:** 2026-12-08
- **Role:** Interruptible `<768px` iOS modal sheet (`z-[945]`) with swipe-down velocity dismissal, top grabber pill, and `< Go back` navigation bar.

| Property    | Classes                                                                                                                                                                                 |
| :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sheet Shell | `rounded-t-ios-sheet border-glass-highlight bg-window text-text-primary shadow-window-focused max-h-[88dvh] min-h-[78dvh] flex-col overflow-hidden border-x border-t backdrop-blur-2xl` |
| Back Link   | `text-os-accent focus-visible:outline-ring inline-flex items-center gap-0.5 rounded-lg px-1.5 py-1 text-sm font-medium`                                                                 |

### ShowreelWidget

- **File:** `src/components/ui/showreel-widget.tsx`
- **Last updated:** 2026-12-24
- **Role:** Luxury minimalist Sonoma Liquid-Glass Desktop Showreel widget (`284×174`, `.macos-widget-bezel` frosted outer bezel + concentric inner media frame + centered `.macos-widget-play-orb` + quiet bottom caption + right-click menu) & Mobile iOS Home Screen card expanding via shared `layoutId` into `QuickTimePlayer`.

| Property | Classes                                                                                                                               |
| :------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| Bezel    | `macos-widget-bezel h-[174px] w-[284px] rounded-[22px] p-1.5 backdrop-blur-2xl` + inner `rounded-[16px]`                              |
| Play Orb | `macos-widget-play-orb flex size-11 items-center justify-center rounded-full` + whisper-quiet `macos-desktop-label` bottom meta strip |

### MacosContextMenuHost

- **File:** `src/components/ui/macos-context-menu.tsx` (mounted in `src/app/page.tsx`, shared by `DesktopCanvas`, `ShowreelWidget`, and `FinderWindow`)
- **Last updated:** 2026-12-24
- **Role:** Global single-instance macOS Sequoia frosted glass right-click context menu (`z-[975]`, viewport-clamped below Menu Bar, keyboard arrow/Enter/Escape navigation) and floating macOS `Get Info` inspector panel (`z-[970]`, `312px` Liquid-Glass sheet).

| Property       | Classes                                                                                                                                                 |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Context Menu   | `border-glass-highlight bg-window/92 text-text-primary shadow-window-focused fixed z-[975] min-w-[216px] rounded-[10px] border p-1.5 backdrop-blur-2xl` |
| Hover Item     | `rounded-[6px] px-2.5 py-1.5 text-[12.5px] font-medium hover:bg-os-accent hover:text-os-accent-foreground`                                              |
| Get Info Panel | `rounded-window border-glass-highlight bg-window/92 shadow-window-focused fixed top-14 right-6 z-[970] w-[312px] border backdrop-blur-2xl`              |

### QuickTimePlayer

- **File:** `src/components/ui/quicktime-player.tsx`
- **Last updated:** 2026-12-24
- **Role:** Exact macOS Sequoia QuickTime X Player replica (`z-[980]`) with clean full-bleed cinema frame (zero placeholder center copy), auto-hiding top-left native traffic lights + `Showreel.mov`, and centered floating dark-glass HUD (`.quicktime-hud` — Volume + slider, monochrome `« Play/Pause »`, `CC`, Fullscreen, thin scrubber rail with chapter ticks & elapsed / `-remaining` timestamps).

| Property     | Classes                                                                                           |
| :----------- | :------------------------------------------------------------------------------------------------ |
| Backdrop     | `bg-canvas/70 fixed inset-0 z-[980] flex items-center justify-center p-4 backdrop-blur-xl sm:p-8` |
| Floating HUD | `quicktime-hud w-full max-w-[490px] space-y-2 rounded-[14px] px-4 py-2.5` + `.quicktime-range`    |

### PreviewImageViewer & TextEditViewer

- **File:** `src/features/finder/components/quick-look-windows.tsx`
- **Last updated:** 2026-12-24
- **Role:** Exact macOS Preview.app multi-image viewer (`ImgFileWindow`: collapsible left thumbnail filmstrip, Prev/Next `‹`/`›` & `←`/`→` keyboard stepping, `2 / 7` counter, Zoom `−`/Fit/`+` `50%–300%`, drag-to-pan, Rotate `↺`/`↻`, Inspector `ⓘ`, keyboard shortcuts `+`/`-`/`0`/`R`, plus 3D `.glb` Quick Look) and exact macOS TextEdit.app `.txt` viewer (`TxtFileWindow`: `Copy Text`, `SF Sans`/`Serif`/`Mono` picker, `13–17pt` font stepper, word/paragraph counter, `.macos-textedit-ruler`).

### PhotosWindow (macOS Sequoia Photos.app Replica)

- **File:** `src/features/photos/components/photos-window.tsx`
- **Last updated:** 2026-12-24
- **Role:** Complete macOS Sequoia Photos app indexing all 36 real project screens across smart collections (`Library`, `Highlights`, `Systems`, and live `localStorage`-persisted `Favorites` with 1-click Heart toggles) and `ALBUMS` (`All Albums` visual cover grid + 5 per-project folders), native Grid Zoom density slider, Square/Aspect toggle, single-click selection + double-click/`Space` multi-image Preview launch, and native right-click context menus.

| Property         | Classes                                                                                                                                  |
| :--------------- | :--------------------------------------------------------------------------------------------------------------------------------------- |
| Sidebar Sections | `PHOTOS` (`Library`, `Highlights`, `Systems`, `Favorites`) + `ALBUMS` (`All Albums` + 5 project folders) with live `tabular-nums` counts |
| Photo Tile       | `border-divider bg-surface-muted group relative overflow-hidden rounded-xl border` + 1-click `Heart` badge + `ring-os-accent` selection  |

| Property       | Classes                                                                                                                                |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Preview Canvas | `macos-preview-canvas relative flex flex-col overflow-hidden` + floating `bg-window/92` Inspector panel                                |
| TextEdit Ruler | `border-divider bg-surface-muted/70` formatting strip + `macos-textedit-ruler h-3 w-full border-t` above clean `max-w-[62ch]` document |

### FinderPreviewPane

- **File:** `src/features/finder/components/finder-preview-pane.tsx`
- **Last updated:** 2026-12-08
- **Role:** macOS Finder right-hand Split Preview inspector playing silent micro UI loop (or poster fallback), metrics strip, stack chips, and Case Study CTA.

| Property       | Classes                                                                                                 |
| :------------- | :------------------------------------------------------------------------------------------------------ |
| Inspector Rail | `border-divider bg-surface-muted/55 hidden w-64 shrink-0 flex-col gap-3.5 border-l p-4 md:flex lg:w-72` |
| Preview Frame  | `border-divider bg-surface relative aspect-[16/10] w-full overflow-hidden rounded-xl border`            |

### CaseStudyReader

- **File:** `src/features/safari/components/case-study-reader.tsx`
- **Last updated:** 2026-12-09
- **Role:** Dual-route Case Study reader shared between `CaseStudyWindow` (`casestudy`) and `/projects/[slug]`, with dynamically imported `Lenis` + `GSAP ScrollTrigger`, SVG architecture diagram, and draggable sticky Picture-in-Picture mini-player (`z-[900]`).

| Property    | Classes                                                                                                                              |
| :---------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| Metric Card | `border-divider bg-surface-muted/75 rounded-2xl border p-4` + `text-os-accent font-mono text-2xl font-bold tabular-nums`             |
| Sticky PiP  | `border-glass-highlight bg-window/90 text-text-primary shadow-window-focused fixed right-5 bottom-5 z-[900] w-72 rounded-2xl border` |

### EditorialExperience

- **File:** `src/features/editorial/components/editorial-experience.tsx` (lazy-gated via `EditorialViewGate` and `/editorial`)
- **Last updated:** 2026-12-09
- **Role:** 1:1 Next.js + R3F conversion of `threejs-portfolio-main` locked to Obsidian Dark `@theme` tokens (`--color-editorial-*`), with viewport-gated `ViewportCanvas` (`HackerRoom`, `LocalTargetStand`, `NightEarthGlobe`, `DemoComputer`, `DeveloperAvatar`), `macOS Mode` switch pill, and `/api/contact` integration.

| Property       | Classes                                                                                                             |
| :------------- | :------------------------------------------------------------------------------------------------------------------ |
| Overlay Root   | `bg-editorial-bg text-editorial-text fixed inset-0 z-[960] overflow-y-auto scroll-smooth font-sans`                 |
| Page Root      | `bg-editorial-bg text-editorial-text min-h-screen w-full scroll-smooth font-sans`                                   |
| Bento Card     | `editorial-grid-container` (`border-editorial-elevated bg-editorial-surface flex flex-col gap-5 rounded-lg border`) |
| 3D Stage Frame | `border-editorial-elevated bg-editorial-surface rounded-lg border`                                                  |

### Scene3DBoundary

- **File:** `src/components/ui/scene-3d-boundary.tsx`
- **Last updated:** 2026-12-09
- **Role:** Lazy WebGL guard + global single-canvas arbiter (`useActive3DSceneStore`), WebGL detection, `prefers-reduced-motion` static fallback with opt-in, and React ErrorBoundary recovery.

| Property    | Classes                                                                                                                  |
| :---------- | :----------------------------------------------------------------------------------------------------------------------- |
| Skeleton    | `border-divider bg-surface-muted/70 flex h-full w-full animate-pulse items-center justify-center rounded-2xl border p-4` |
| Opt-In Pill | `border-glass-highlight bg-window/85 text-text-primary rounded-full border px-3 py-1 text-[11px] backdrop-blur-xl`       |

### ContactComposer

- **File:** `src/features/contact/components/contact-window.tsx`
- **Last updated:** 2026-12-24
- **Role:** Minimalist luxury 2-column macOS Contact window pairing a calm 3-field composer (`Name`, `Email`, `Message`) + quiet single-line `contact@awais-latif.dev` copy & social links on the left with a borderless floating 3D Earth Globe + single live `PKT` status line on the right.

| Property    | Classes                                                                                                                               |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------ |
| Split Grid  | `grid h-full min-h-full grid-cols-1 md:grid-cols-[1.15fr_1fr]` with hairline `md:border-l border-divider`                             |
| Input Field | `border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus:border-os-accent/60 rounded-lg border px-3 text-xs` |
| Globe Stage | Borderless `relative min-h-56 w-full flex-1` + single bottom `font-mono text-[11px] tabular-nums` `Available · Islamabad, PKT` line   |

### MobileIosShell, IosSafariView, IosPhotosView, IosResumeView & QuickLook

- **Files:** `src/features/mobile-shell/components/mobile-ios-shell.tsx`, `android-video-player.tsx`, `ios-control-center.tsx`, `ios-spotlight.tsx`, `ios-quick-look.tsx`, `ios-safari-view.tsx`, `ios-photos-view.tsx`, `ios-resume-view.tsx`, `mobile-app-views.tsx`
- **Last updated:** 2026-12-24
- **Role:** Complete `<768px` functional iOS replica defaulting to the seamless iOS Classic wallpaper (switchable in Control Center), featuring a full-screen Android/Material Showreel video player (`AndroidVideoPlayer` with double-tap ±10s skip, speed 0.75×–2×, touch lock, chapters, loop, captions, fit/zoom), top-right Status Bar Control Center, mobile Spotlight + `"Ask Awais AI"`, full interactive iOS Safari Case Studies browser, 36-screen Photos + swipeable Photo Viewer, Quick Look Text Viewer, lazy PDF.js Resume.pdf, Files with `UI & Mockups`, interactive Skills CLI, cleaned About Me, and working Contact/Schedule.

| Property          | Classes                                                                                                                             |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------- |
| Control Center    | `macos-popover-vibrancy border-glass-border bg-surface/92 dark:bg-window/90 rounded-[28px] border p-4 backdrop-blur-3xl`            |
| Safari Bottom Bar | `border-divider bg-window-solid/95 flex h-[108px] shrink-0 flex-col gap-2.5 border-t px-3 pt-2 pb-5 backdrop-blur-xl`               |
| Dark Photo Viewer | `quicktime-stage-fullscreen bg-foreground dark:bg-canvas text-os-accent-foreground fixed inset-0 z-[970] flex flex-col select-none` |

### SpotlightPalette

- **File:** `src/features/desktop/components/spotlight-palette.tsx`
- **Last updated:** 2026-12-24
- **Role:** Authentic macOS Sequoia `Cmd+K` Spotlight command palette floating over the live unblurred desktop (`z-[980]`) with Apple Light/Dark Vibrancy frosted glass, real colorful app icons, solid System Blue active row pill, Case Study Safari routing, and streaming Gemini `"Ask Awais AI"` mode.

| Property    | Classes                                                                                                      |
| :---------- | :----------------------------------------------------------------------------------------------------------- |
| Backdrop    | `fixed inset-0 z-[980] flex items-start justify-center bg-transparent px-4 pt-[13vh]`                        |
| Glass Shell | `macos-spotlight-shell text-text-primary w-full max-w-[640px] overflow-hidden rounded-[18px]`                |
| Active Row  | `bg-os-accent text-os-accent-foreground rounded-[10px] px-2.5 py-1.5` with real `/assets/apps/*.png` emblems |

### InteractiveTerminal

- **File:** `src/features/terminal/components/terminal-window.tsx`
- **Last updated:** 2026-12-09
- **Role:** Live `@awais %` CLI supporting command history (`↑`/`↓`), Tab autocomplete, case study launcher, `/api/github` telemetry, Showreel launch, and theme switching.

| Property    | Classes                                                                          |
| :---------- | :------------------------------------------------------------------------------- |
| CLI Canvas  | `bg-window-solid/92 p-5 font-mono text-[13px] text-text-primary`                 |
| GitHub Card | `border-divider bg-surface-muted/60 space-y-2.5 rounded-xl border p-3.5 text-xs` |

### LegalReader

- **File:** `src/components/layout/legal-reader.tsx`
- **Last updated:** 2026-12-09
- **Role:** Shared Apple editorial reader shell for `/privacy` and `/terms` with sticky frosted Menu Bar, segmented switcher, and semantic token typography card.

| Property     | Classes                                                                  |
| :----------- | :----------------------------------------------------------------------- |
| Top Bar      | `border-divider bg-menubar sticky top-0 z-50 border-b backdrop-blur-xl`  |
| Article Card | `border-divider bg-surface shadow-window rounded-2xl border p-6 sm:p-10` |

### EditorialApproach & MovingBorderCard

- **Files:** `src/features/editorial/sections/editorial-approach.tsx`, `src/features/editorial/components/dot-matrix-reveal.tsx`, `src/features/editorial/components/moving-border-card.tsx`, `src/features/editorial/components/editorial-spotlight.tsx`
- **Last updated:** 2026-12-09
- **Role:** Obsidian Dark + macOS System Blue (`--os-accent`) blend from `portfolio-main`: full-bleed Hero `EditorialSpotlight` + `.editorial-hero-grid` backdrop, 3-phase `"My approach"` crosshair cards with zero-WebGL 2D `<canvas>` `DotMatrixReveal`, and 2 `motion/react` `MovingBorderCard` work experience cards driving the 3D `DeveloperAvatar`.

| Property         | Classes                                                                                                                                |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Hero Backdrop    | `pointer-events-none absolute inset-y-0 left-1/2 z-0 w-screen -translate-x-1/2 overflow-hidden` + `.editorial-hero-grid`               |
| Approach Card    | `editorial-card-surface border-editorial-elevated relative mx-auto flex h-[26rem] w-full max-w-sm rounded-3xl border p-4 lg:h-[34rem]` |
| Moving-Border UI | `relative w-full overflow-hidden rounded-[1.75rem] bg-transparent p-[1px]` + `.editorial-moving-glow` + `.editorial-card-surface`      |

### EditorialCta & EditorialFooter (`AWAIS` Wordmark)

- **Files:** `src/features/editorial/sections/editorial-cta.tsx`, `src/features/editorial/sections/editorial-footer.tsx`, `src/features/editorial/components/editorial-contact-page.tsx`, `src/app/contact/page.tsx`
- **Last updated:** 2026-12-09
- **Role:** Full-bleed blurred floating-card CTA section (`nexar-dispatch` pattern) with Figma-style corner-handled highlight box and glowing System Blue button routing to dedicated `/contact`, paired with the massive hollow `AWAIS` cursor-tracking radial-glow footer and 12-column link grid.

| Property        | Classes                                                                                                                                                          |
| :-------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CTA Full-Bleed  | `bg-editorial-bg border-editorial-elevated relative left-1/2 flex min-h-[540px] w-screen -translate-x-1/2 overflow-hidden border-t`                              |
| CTA Button      | `editorial-cta-glow bg-os-accent text-os-accent-foreground inline-flex items-center justify-center gap-3 rounded-2xl font-bold`                                  |
| Massive Heading | Inline vector SVG (`viewBox="24 52 844 186"`) with exact `AWAIS°` brand logo paths, `.editorial-wordmark-hollow` wireframe + `<radialGradient>` cursor spotlight |
| Kinetic Email   | `border-editorial-elevated border-y pt-12 pb-8` + `.kinetic-email-char` (`4.8s` looping elastic squash-and-stretch Petrol wave per glyph)                        |

### EditorialFaq

- **File:** `src/features/editorial/sections/editorial-faq.tsx`
- **Last updated:** 2026-12-10
- **Role:** 2-column sticky-header & line-divided accordion FAQ section ported from `camp/FaqSection.tsx` into Obsidian Dark + macOS System Blue (`--os-accent`) tokens, with a direct `/contact` support card.

| Property       | Classes                                                                                                       |
| :------------- | :------------------------------------------------------------------------------------------------------------ |
| Support Card   | `editorial-card-surface border-editorial-elevated relative overflow-hidden rounded-2xl border p-6 shadow-2xl` |
| Active Row     | `bg-editorial-surface border-editorial-elevated/60 my-1.5 rounded-xl border px-4 sm:px-5`                     |
| Active Chevron | `border-os-accent/40 bg-os-accent/15 text-os-accent rotate-180 rounded-full border`                           |

### EditorialClients (3D Diagonal Envelope & Vertical Marquee Reviews)

- **Files:** `src/features/editorial/sections/editorial-clients.tsx`, `src/features/editorial/components/diagonal-ribbons.tsx`, `src/features/editorial/components/fog-review-pocket.tsx`
- **Last updated:** 2026-12-10
- **Role:** Architectural 3D open-envelope testimonial stage combining a deep obsidian-basalt Left Upper Flap (`download.webp` darkened to `#08090d`), studio-lit right pocket (`custom-graphics-grey.png`), 2-column infinite linear vertical marquee cards (`camp` pattern, UP + DOWN tracks pausing on hover), and a slanted Petrol-Blue ribbon (`custom-graphic-blue.jpg`) forming the diagonal bottom boundary of the section into `bg-editorial-bg`.

| Property         | Classes                                                                                                                           |
| :--------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| Stage & Flap     | `editorial-pocket-pit` + `editorial-envelope-shadow` → `editorial-envelope-flap` (`polygon(0 0, 50% 0, 34% 100%, 0 100%)`)        |
| Diagonal Ribbons | `editorial-ribbon-slate` (`-rotate-[10deg]`, `z-[8]`) + `editorial-ribbon-petrol` (`rotate-[3.8deg]`, `z-[26]` + `#010103` floor) |
| Vertical Marquee | `editorial-vertical-fade-mask` + `animate-editorial-marquee-up` / `animate-editorial-marquee-down` + `editorial-review-card`      |

### EditorialContact & ContactAvatarStage

- **Files:** `src/features/editorial/sections/editorial-contact.tsx`, `src/features/editorial/components/contact-avatar-stage.tsx`, `src/features/editorial/components/developer-avatar.tsx`
- **Last updated:** 2026-12-10
- **Role:** 12-column split `/contact` experience pairing a lazy-loaded left-side 3D `DeveloperAvatar` stage (`lg:col-span-5`) that reacts live to form focus, typing (`salute`), messaging (`clapping`), sending (`salute`), validation/API errors (procedural damped shake + `os-danger` HUD), and delivery success (`victory` + `terminal-green` HUD) alongside the macOS terminal-framed contact form (`lg:col-span-7`).

| Property       | Classes                                                                                                                                        |
| :------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| Split Grid     | `grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8`                                                                             |
| 3D Stage Card  | `border-editorial-elevated bg-editorial-surface relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border`       |
| Form Card      | `border-editorial-elevated bg-editorial-surface flex flex-col overflow-hidden rounded-2xl border shadow-2xl lg:col-span-7`                     |
| Chrome Top Bar | `border-editorial-elevated bg-editorial-bg/60 flex items-center justify-between border-b px-5 py-3.5` + `bg-traffic-{close,minimize,maximize}` |

### ProjectDetailShowcase, FullscreenImageInspector & Narrative CaseStudyReader

- **Files:** `src/features/safari/components/project-detail-showcase.tsx`, `src/features/safari/components/fullscreen-image-inspector.tsx`, `src/features/safari/components/case-study-reader.tsx`
- **Last updated:** 2026-12-22
- **Role:** Theme-aware dual-route editorial system (`#FAF6F2` warm museum paper light / `#111216` warm architectural charcoal dark with solid tone-on-tone printed watermark `#1c1d24` / `#272a34` and `.showcase-print-mat` gallery framing): (1) `/projects/[slug]` pure `100vh` zero-scroll interactive canvas with Overview Hero Showreel + 2 supporting prints, counter-space 2/3/4-print feature presets, mouse parallax, `↑`/`↓`/`Esc` keyboard navigation, bare top-right `ThemeToggle`, `01 / 04` counter, and hover hairline callout bars; (2) `/projects/[slug]/case-study` narrative editorial page with centered hero, unboxed large stats, 16–17px story prose + inline figures, full-width SVG flowchart, borderless hairline spec table, sticky Summary + Other Case Studies rail, and end CTA banner.

| Property           | Classes                                                                                                                             |
| :----------------- | :---------------------------------------------------------------------------------------------------------------------------------- |
| 100vh Showcase     | `bg-showcase-bg text-showcase-ink lg:grid lg:h-dvh lg:grid-cols-[290px_1fr] lg:overflow-hidden xl:grid-cols-[330px_1fr]`            |
| Gallery Print Mat  | `.showcase-print-mat` (`background: var(--showcase-mat)`, `padding: 5px`, `box-shadow: var(--showcase-card-shadow)`)                |
| Solid 2-Line Serif | `font-display text-showcase-watermark leading-[0.76] tracking-[-0.03em] italic` (`#1c1d24` light / `#272a34` dark, zero alpha)      |
| Narrative Reader   | Centered Hero + Unboxed Stats + `lg:grid-cols-12` (`lg:col-span-8` `max-w-[68ch]` `16–17px` prose + `lg:col-span-4` sticky Summary) |

### BrandWordmark, Unified Transparent Navbars & InteractiveGridBackdrop

- **Files:** `src/components/ui/brand-wordmark.tsx`, `src/features/editorial/sections/editorial-navbar.tsx`, `src/features/safari/components/case-study-navbar.tsx`, `src/features/safari/components/interactive-grid-backdrop.tsx`
- **Last updated:** 2026-12-22
- **Role:** Cohesive Editorial Light/Dark Theme (`#faf6f2` Warm Editorial Paper in `:root`, `#010103` Obsidian Dark in `.dark`), shared `AWAIS°` `BrandWordmark` (`white-theme-logo.svg` in light / `black-theme-logo.svg` in dark), sibling transparent-at-top navbars (`py-6` transparent at `scrollY <= 18` → `py-3.5 backdrop-blur-xl` on scroll) sharing `.unified-nav-link` animated accent underlines + `.unified-nav-cta` prominent primary pills, and `Ride-WP` `64px × 64px` dimmed boxes background with `400px` `requestAnimationFrame` radial hover glow (`.case-study-grid-bg`) way behind `/projects/[slug]/case-study`.

| Property              | Classes                                                                                                                                |
| :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Top-of-Page Navbar    | `fixed top-0 right-0 left-0 z-50 border-b border-transparent bg-transparent py-6 transition-all duration-300`                          |
| Scrolled Navbar       | `bg-editorial-overlay border-editorial-elevated/80 py-3.5 backdrop-blur-xl` / `bg-showcase-bg/84 border-showcase-border py-3.5`        |
| Nav Link & PrimaryCTA | `.unified-nav-link` (`scaleX(0 -> 1)` `2px` underline + accent hover) + `.unified-nav-cta` (`bg-editorial-accent rounded-full px-4.5`) |
| Case Study Boxes Grid | `.case-study-grid-bg` (`::before` dimmed `64px` boxes + `::after` `400px` cursor-masked radial glow grid at `z-0 pointer-events-none`) |

### Classic Monochrome Navbars, ScrollTiltVideoStage & Studio Editorial Light Mode

- **Files:** `src/features/safari/components/scroll-tilt-video-stage.tsx`, `src/features/editorial/sections/editorial-navbar.tsx`, `src/features/safari/components/case-study-navbar.tsx`, `src/features/editorial/components/night-earth-globe.tsx`
- **Last updated:** 2026-12-23
- **Role:** Glow-free monochrome CTA tokens (`--cta-primary-bg`/`fg` + `.classic-arrow-swap` dual diagonal arrow hover), mathematically centered 3-zone sibling navbars with unobstructed `AWAIS°` branding, 3D scroll-scrubbed upward-tilted-to-flat Case Study video stage (`rotateX: 18deg -> 0deg`, `scale: 0.92 -> 1.0`, zero hero pill badges), and dedicated studio Light Mode across all 9 Editorial sections (`ContactShadows` replacing dark floor puddles, Daylight Ceramic 3D Globe, `--editorial-media-well` recessed frames, `overflow-x-clip` sticky FAQ fix, and `.editorial-dot-vignette` dark Approach reveal).

| Property               | Classes                                                                                                                                |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------- |
| Classic Monochrome CTA | `group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover rounded-full` + `.classic-arrow-swap`          |
| 3D Tilt Video Stage    | `[perspective:1600px]` + `motion.div` (`useSpring(useScroll().scrollY)` `rotateX: 18 -> 0`, `scale: 0.92 -> 1.0`)                      |
| Light Mode 3D Stage    | `bg-editorial-stage border-editorial-elevated rounded-2xl border` + R3F `<ContactShadows />` + `<hemisphereLight />`                   |
| Bento Illustrations    | Frameless transparent wrapper + `ThemeAwareIllustration` (`block dark:hidden` / `hidden dark:block`) floating directly on card surface |

### AboutManifesto & Cohesive EditorialCta

- **Files:** `src/features/editorial/components/about-manifesto.tsx`, `src/features/editorial/sections/editorial-about.tsx`, `src/features/editorial/sections/editorial-cta.tsx`
- **Last updated:** 2026-12-27
- **Role:** Asymmetric 12-column editorial spread above the 4-card bento grid pairing a single-fetch theme-aware monochrome studio portrait (`lg:col-span-5`, `black-theme-my-image.jpg` dark / `white-theme-my-image.jpg` light, `aspect-[6/7]`) flush alongside the kinetic `AboutManifesto` (`lg:col-span-7`, scroll-scrubbed word ink reveal + cursor spotlight + italic `Instrument Serif` highlight sweeps + 3-column hairline metadata strip); paired with `EditorialCta`.

| Property          | Classes                                                                                                                                            |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------- |
| Manifesto Split   | `grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12 xl:gap-14` (`lg:col-span-5` portrait + `lg:col-span-7` copy)       |
| Portrait Frame    | `border-editorial-elevated bg-editorial-stage relative mx-auto aspect-[6/7] w-full max-w-[380px] overflow-hidden rounded-2xl border lg:max-w-none` |
| Highlight Phrase  | `font-display text-editorial-accent-bright text-[1.12em] font-normal tracking-[-0.01em] italic` + `scale-x-0 -> scale-x-100` underline             |
| Meta Rule Strip   | `grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-7` + `border-editorial-elevated border-t pt-4 sm:pt-5` + `"More about me →"`                         |
| CTA Highlight Box | `border-editorial-accent/40 bg-editorial-accent/10 dark:border-editorial-accent-bright/35` + `font-display text-editorial-accent-bright`           |

### Luxury FullscreenImageInspector

- **File:** `src/features/safari/components/fullscreen-image-inspector.tsx`
- **Last updated:** 2026-12-23
- **Role:** Museum-grade minimalist fullscreen image preview modal shared by `/projects/[slug]` and `/projects/[slug]/case-study`—zero header/footer divider bars, zero double letterboxing (`max-h-[78vh] max-w-[88vw]` frameless `.inspector-plate`), bare floating corner controls, directional slide transitions + swipe drag, `1x <-> 1.65x` click-to-zoom with cursor pan, and whisper-quiet single-line title + hairline progress dashes.

| Property       | Classes                                                                                                                           |
| :------------- | :-------------------------------------------------------------------------------------------------------------------------------- |
| Backdrop       | `.inspector-backdrop` (`rgba(247,244,239,0.96)` light / `rgba(9,10,14,0.95)` dark + `blur(28px)`)                                 |
| Floating Plate | `.inspector-plate relative overflow-hidden rounded-xl` + `h-auto max-h-[78vh] w-auto max-w-[88vw] object-contain`                 |
| Bottom Float   | Single-line `text-showcase-ink-secondary text-xs sm:text-sm` + hairline progress dashes (`w-5` -> `w-10 bg-showcase-ink h-[2px]`) |

### Cardless Luxury CaseStudyReader, Swiss Asymmetric Negative-Whitespace Grid & Navbar Progress

- **Files:** `src/features/safari/components/case-study-reader.tsx`, `src/features/safari/components/scroll-tilt-video-stage.tsx`, `src/features/safari/components/case-study-navbar.tsx`, `src/features/safari/components/interactive-grid-backdrop.tsx`
- **Last updated:** 2026-12-24
- **Role:** Swiss Asymmetric Negative-Whitespace monograph for `/projects/[slug]/case-study`: hero-only fading `64px` hover-glow boxes grid + sticky 3D video runway (`17deg -> 0deg`), left-to-right `2px` Petrol navbar reading progress bar, unboxed Petrol stats ledger, horizontal `3/9` Overview Dossier band (replacing the dense sticky right sidebar), sequential `3/9` asymmetric chapters (`py-20 sm:py-28 lg:py-32` with quiet sticky `01..05` left-margin markers over open negative space and `max-w-[58ch]` prose), standalone full-width italic pull-quote interlude, shadowless full-width breakout figures, full-width SVG flowchart & textured spec table, 3-column Key Decisions triptych, 2-column hairline Objectives/Results grids, `CaseStudyCarousel3D`, open-air CTA, and full `EditorialFooter`.

| Property          | Classes                                                                                                                                        |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
| Sticky Runway     | `relative mt-6 sm:mt-8` + `md:sticky md:top-24 [perspective:1600px]` + content-box `md:h-[280px]` spacer (`transformOrigin: "center top"`)     |
| Navbar Progress   | `bg-showcase-accent pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] origin-left` (`scaleX: smoothProgress`)                     |
| Swiss 3/9 Chapter | `border-showcase-border border-t py-20 sm:py-28 lg:py-32` + `lg:grid-cols-12 lg:gap-12` (`lg:col-span-3` sticky index + `lg:col-span-9` prose) |

### EditorialRichText & Luxury Textured ArchitectureSpecTable

- **Files:** `src/features/safari/components/editorial-rich-text.tsx`, `src/features/safari/components/architecture-spec-table.tsx`, `src/features/safari/components/case-study-reader.tsx`
- **Last updated:** 2026-12-23
- **Role:** Inline editorial emphasis parser (`**bold**`, `*italic Instrument Serif*`, `==scroll-sweeping highlight==`, `__hover underline__`) applied across all 5 Case Studies, paired with a luxury textured focus-lens ARIA grid specification table (`.spec-table-header` basalt/marble header, 4 curated tier color spines `--spec-tone-1..4`, `.spec-row-texture` micro-grain hover wash, sibling focus dimming) and sculpted untruncated `Core Stack` inline Petrol-slash typography.

| Property      | Classes                                                                                                                             |
| :------------ | :---------------------------------------------------------------------------------------------------------------------------------- |
| Textured Head | `.spec-table-header` (`download.webp` basalt dark / `marble-texture-3-1.jpg` light + hairline border)                               |
| Tier & Focus  | `.spec-tier-{1..4}` + `.spec-tier-spine` (`w-[2px]`) + `hover:bg-showcase-ink/[0.03]` classic hover wash                            |
| Core Stack    | `flex flex-wrap items-baseline gap-x-2.5 gap-y-2` + `unified-nav-link` untruncated names separated by `text-showcase-accent/45` `/` |

### CaseStudyCarousel3D

- **File:** `src/features/safari/components/case-study-carousel-3d.tsx`
- **Last updated:** 2026-12-23
- **Role:** Pure GPU CSS 3D concave cylindrical infinite case study gallery (zero WebGL `<Canvas>`) placed full-bleed directly above the closing CTA on `/projects/[slug]/case-study`: single centered `"More case studies"` heading, 8 interleaved distinct screens across the 4 other projects, continuous auto-rotation with smooth hover-pause deceleration + drag-to-spin inertia, pure images at rest, and bottom-to-top Matte Petrol gradient + feathered `blur(12px)` hover reveal linking directly to `/projects/[slug]/case-study`.

| Property         | Classes                                                                                                                                         |
| :--------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| Stage Horizon    | `.carousel-3d-horizon-mask relative mt-10 h-[270px] w-full overflow-hidden select-none sm:mt-14 sm:h-[340px] lg:h-[400px]`                      |
| Concave 3D Plate | `group border-showcase-border bg-showcase-surface absolute inset-0 m-auto block overflow-hidden rounded-xl border [backface-visibility:hidden]` |
| Petrol Blur Veil | `.carousel-hover-blur` (`backdrop-filter: blur(12px)` feathered upward mask) + `.carousel-hover-petrol` (bottom-to-top Matte Petrol)            |

### EditorialSkillsPage, SkillsOrbField & SkillsStaircase

- **Files:** `src/app/skills/page.tsx`, `src/features/editorial/components/editorial-skills-page.tsx`, `src/features/editorial/components/skills-manifesto.tsx`, `src/features/editorial/components/skills-orb-field.tsx`, `src/features/editorial/components/skills-staircase.tsx`, `src/features/editorial/data/skills-data.ts`
- **Last updated:** 2026-12-24
- **Role:** Dedicated `/skills` experience reached from the `EditorialAbout` Tech Stack card and `EditorialFooter`: pairs an `AboutManifesto`-style scroll-scrubbed luxury typographic intro (`SkillsManifesto`), a single-canvas 3D WebGL magnetic-repulsion & elastic-collision skill orb field (`SkillsOrbField`, 14 flagship technologies with a quiet 1-line hover caption and zero progress-bar box), and the 4-column staggered staircase skill domain cards (`SkillsStaircase`) with local photography and a minimalist borderless Swiss `3/9` hairline scope breakdown.

| Property          | Classes                                                                                                                                     |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| 3D Physics Arena  | `relative h-[470px] w-full overflow-hidden sm:h-[520px] lg:h-[560px]` (single R3F `<Canvas>`, Hooke's Law spring + cursor magnet repulsion) |
| Staircase Cascade | `grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7` (`lg:mt-0 / 10 / 20 / 30` + `bg-editorial-surface rounded-xl`)  |
| Minimal Breakdown | `border-editorial-elevated mt-16 border-t pt-12` + `lg:grid-cols-12` (`lg:col-span-3` domain marker + `lg:col-span-9` Petrol-slash toolkit) |

### EditorialHeading & Unified Luxury Typography

- **Files:** `src/features/editorial/components/editorial-heading.tsx`, `src/app/globals.css`, `src/features/editorial/sections/editorial-{hero,about,projects,experience,approach,faq,contact}.tsx`
- **Last updated:** 2026-12-24
- **Role:** Shared luxury display heading pairing tight geometric sans (`tracking-[-0.03em]`) with italic `Instrument Serif` Matte Petrol accents (`.editorial-serif-accent` hover hairline sweep) and gentle `motion/react` `whileInView` reveal across all `/editorial` sections and `/contact`, preserving every section's original layout.

| Property          | Classes                                                                                                                |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------- |
| Display Heading   | `text-editorial-text text-3xl leading-[1.12] font-semibold tracking-[-0.03em] sm:text-5xl` + `.editorial-serif-accent` |
| Bento / Card Copy | `.editorial-grid-headtext` (`tracking-[-0.025em]`) + `.editorial-grid-subtext` (`text-[15px] leading-[1.76]`)          |
| Form Meta Labels  | `.editorial-field-label` (`text-editorial-text-500 font-mono text-[11px] font-medium tracking-[0.18em] uppercase`)     |

### Light Mode Studio Craft & Signature Matte Petrol CTAs

- **Files:** `src/app/globals.css`, `src/features/editorial/sections/editorial-hero.tsx`, `src/features/editorial/components/editorial-spotlight.tsx`, `src/features/editorial/components/night-earth-globe.tsx`, `src/features/editorial/sections/editorial-approach.tsx`, `src/features/editorial/components/demo-computer.tsx`
- **Last updated:** 2026-12-24
- **Role:** Signature Matte Petrol primary CTA tokens (`#246179` light / `#286c87` dark with `#ffffff` ink and subtle top bevel across navbars, hero, contact, case study, and CTA banners), pure Petrol Light Mode footer wordmark hover (`#246179 -> #4ea2be`), Daylight Architectural Studio Hero backdrop (`.editorial-hero-studio-light` + daylight beams), procedural Sculpted Editorial Atlas 3D Globe derived from `earth-topology.png`, Luminous Daylight Petrol-Mist Approach card hovers (`#e4eef2/#eaeef2/#dfecee` + crisp dark ink), and honed-marble / carved-basalt textured stone desk replacing the flat black `base__0` slab under `DemoComputer`.

| Property          | Classes / Values                                                                                                                           |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| Primary CTA Token | `--cta-primary-bg: #246179` (light) / `#286c87` (dark), `--cta-primary-fg: #ffffff`, `.unified-nav-cta` subtle `inset 0 1px 0` bevel       |
| Daylight Hero     | `.editorial-hero-studio-light` (`marble-texture-3-1.jpg` soft-light + sunlit radial depth) + `daylight-sun` / `daylight-petrol` spotlights |
| Light Approach    | `.editorial-approach-phase-{1..3}` (`#e4eef2 / #eaeef2 / #dfecee`) + `phase.lightColors` dots + `text-editorial-text` revealed copy        |

### FullscreenMobileMenu

- **File:** `src/components/ui/fullscreen-mobile-menu.tsx` (consumed by `EditorialNavbar` and `CaseStudyNavbar`)
- **Last updated:** 2026-12-24
- **Role:** Classic full-viewport (`fixed inset-0 z-40`) architectural mobile navigation modal inspired by `Integri-Landing`, featuring concentric hairline rings, vertical framing side-lines, subtle Petrol dots, staggered centered monumental navigation links, body scroll lock, and `Escape` dismissal across both `editorial` and `showcase` surfaces.

| Property          | Classes                                                                                                                                     |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| Overlay Shell     | `fixed inset-0 z-40 flex flex-col overflow-hidden overscroll-none pt-24 pb-8` (`bg-editorial-bg` or `bg-showcase-bg`)                       |
| Concentric Rings  | `absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border` (`w-[42rem]` / `w-[29rem]` / `w-[17.5rem]`) |
| Framing SideLines | `absolute top-0 left-5 h-full w-px` & `absolute top-0 right-5 h-full w-px` (`bg-editorial-elevated/80` or `bg-showcase-border`)             |
| Monumental Links  | `inline-block px-6 py-3 font-sans text-2xl font-medium tracking-[-0.025em] sm:text-3xl`                                                     |

### LegalReader (Luxury Minimal Legal Dossier)

- **Files:** `src/components/layout/legal-reader.tsx`, `src/app/(legal)/privacy/page.tsx`, `src/app/(legal)/terms/page.tsx`
- **Last updated:** 2026-12-27
- **Role:** Cardless Swiss architectural legal reader for `/privacy` and `/terms` matching the Warm Alabaster / Obsidian Dark editorial design system: unified sibling transparent-to-frosted 3-zone navbar with left-to-right Matte Petrol reading progress hairline (`--legal-read-progress`) and `FullscreenMobileMenu`, cross-document switcher, 4-column hairline metadata ledger, 3-column At-a-Glance commitments strip, sticky left-rail TOC using native CSS `scroll-target-group: auto` (`:is(:target-current, .target-current)`) with `IntersectionObserver` + `aria-current` fallback, mobile native `<details>` TOC, `@media print` clean printout support, and full-bleed `EditorialFooter`.

| Property         | Classes                                                                                                                                     |
| :--------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| Shell & Scroll   | `bg-editorial-bg text-editorial-text min-h-dvh w-full overflow-x-clip font-sans transition-colors duration-300`                             |
| Reader Split     | `grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16` (`lg:sticky lg:top-28 lg:col-span-4 xl:col-span-3` TOC + clauses) |
| Native Scrollspy | `.legal-toc` (`scroll-target-group: auto`) + `.legal-toc-link:is(:target-current, .target-current)` (`border-l-2`, Petrol accent + weight)  |
| Clause Section   | `border-editorial-elevated scroll-mt-28 border-t py-10 outline-none first:border-t-0 first:pt-0 sm:py-12` (`tabIndex={-1}`, `max-w-[65ch]`) |
