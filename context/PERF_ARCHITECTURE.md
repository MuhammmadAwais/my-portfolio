# Performance Architecture & Live Scoreboard — `my-portfolio`

> **Single Source of Truth** for Phase 10 (`10.0`–`10.5`): lifting `my-portfolio` from `<50` Lighthouse to **95+ Performance** (and **95+ Accessibility, Best Practices, SEO**) across all **4 Core Surfaces** + secondary routes without sacrificing visual craft, mobile/desktop animations, or future SEO/Analytics architecture.

---

## 1. Surface Topology & Route Contract

| Surface / Route      | URL                                                                      | Viewport                          | Visitor-Facing Name            | Internal Code Root                                   | Target Lighthouse              |
| :------------------- | :----------------------------------------------------------------------- | :-------------------------------- | :----------------------------- | :--------------------------------------------------- | :----------------------------- |
| **Surface 1**        | `/` (default)                                                            | `<768px` (Mobile 4× CPU, Slow 4G) | **Portfolio**                  | `src/app/page.tsx` → `src/features/editorial/`       | **≥95** Perf / A11y / BP / SEO |
| **Surface 2**        | `/` (default)                                                            | `>=768px` (Desktop `1440px`)      | **Portfolio**                  | `src/app/page.tsx` → `src/features/editorial/`       | **≥95** Perf / A11y / BP / SEO |
| **Surface 3**        | `/os`                                                                    | `<768px` (Mobile 4× CPU, Slow 4G) | **Awais OS** (iOS)             | `src/app/os/page.tsx` → `src/features/mobile-shell/` | **≥95** Perf / A11y / BP / SEO |
| **Surface 4**        | `/os`                                                                    | `>=768px` (Desktop `1440px`)      | **Awais OS** (macOS)           | `src/app/os/page.tsx` → `src/features/desktop/`      | **≥95** Perf / A11y / BP / SEO |
| **Legacy Redirect**  | `/editorial`                                                             | All                               | `308` Permanent Redirect → `/` | `next.config.ts` `redirects()`                       | N/A                            |
| **Secondary Routes** | `/skills`, `/contact`, `/projects/[slug]`, `/projects/[slug]/case-study` | Mobile & Desktop                  | **Portfolio** sub-routes       | `src/app/{skills,contact,projects}/`                 | **≥95** Perf / A11y / BP / SEO |

> **Internal Refactor Guardrail:** Visitor-facing labels, metadata, and routes rename `"Editorial"` → **`Portfolio`** (`/`) and **`Awais OS`** (`/os`), and `EditorialViewGate` is retired. Keep internal folder `src/features/editorial/` intact during Phase 10 to keep diffs surgical and avoid cross-repo import churn mid-optimization.

---

## 2. Non-Negotiable Performance Guardrails

### A. Zero Cross-Surface Bundle Leakage (Verified via `npm run analyze`)

| Surface                             | Allowed in Initial Boot JS                                                                                  | Strictly Forbidden in Initial Boot JS (`0 KB`)                                                                                                                                                                                                                                               |
| :---------------------------------- | :---------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Portfolio Mobile (`/`)**          | Minimal SSR shell hydration, lightweight nav/theme toggle                                                   | `useWindowStore`, `desktop/*`, `mobile-shell/*`, `finder/*`, `safari/*`, `photos/*`, `resume/*`, `pdfjs-dist`, `three`, `@react-three/*`, `lenis`, `posthog-js`, eager `gsap` blocking LCP                                                                                                   |
| **Portfolio Desktop (`/`)**         | Minimal SSR shell hydration, nav/theme toggle                                                               | All OS features (`desktop/*`, `mobile-shell/*`, `window-manager/*`, `finder/*`, `pdfjs-dist`), `posthog-js`                                                                                                                                                                                  |
| **iOS Mobile (`/os` `<768px`)**     | Static SSR LCP shell + client `matchMedia` gate + `MobileIosShell` home grid                                | `MacosDesktopShell`, `MenuBar`, `MacosDock`, `DesktopCanvas`, `DesktopWallpaper`, all 10 desktop macOS windows, `three`, `gsap`, `lenis`, `pdfjs-dist`, unopened iOS app views (`IosSafariView`, `IosPhotosView`, `IosResumeView`, `AndroidVideoPlayer`, `IosSpotlight`, `IosControlCenter`) |
| **macOS Desktop (`/os` `>=768px`)** | Static SSR LCP shell + client `matchMedia` gate + `MenuBar`, `DesktopCanvas`, `MacosDock`, active wallpaper | `MobileIosShell`, all 10 closed macOS windows (`Finder`, `Resume`, `Photos`, `About`, `Contact`, `Safari`, `CaseStudy`, `Terminal`, `ImgFile`, `TxtFile`), `ShowreelModalHost`, `SpotlightPalette`, `ControlCenter`, `MacosContextMenuHost`, `three`, `gsap`, `lenis`, `pdfjs-dist`          |

### B. LCP & Dark/Light SSR Image Preload Guardrail (`10.0`, `10.1`, `10.4`)

- **Never hide LCP behind GSAP `opacity: 0`** or whole-page `ssr: false` spinners. Above-the-fold hero text and visual poster MUST render in initial SSR HTML.
- **Single-Asset Dark/Light Preload Rule:** **NEVER mount two `priority` Dark/Light `<Image>` tags simultaneously** (e.g., `dark:hidden` + `hidden dark:block`) where the browser's preload scanner downloads both images on initial load!
  - Use a theme-safe single-fetch pattern (e.g., `<picture>` with `<source media="(prefers-color-scheme: ...)" />` synced cleanly with resolved theme, or single active image resolution without dual `priority` tags).
  - **Mandatory `/browser` Proof:** Inspect Chrome DevTools **Network waterfall** on initial load (both Dark and Light) to confirm **exactly ONE** hero poster (on `/`) or **exactly ONE** active wallpaper (on `/os`) downloads with **zero theme flash** and `0.00` CLS.
- Enable `images: { formats: ["image/avif", "image/webp"] }` in `next.config.ts`; set `priority` + `fetchPriority="high"` strictly on the single LCP image; provide accurate `sizes` and `loading="lazy"` on all below-the-fold media.
- Migrate `@fontsource/instrument-serif` + `geist/font` to `next/font/google` (`Geist`, `Geist_Mono`, `Instrument_Serif`, `display: "optional"`) for local self-hosted preloading + automatic `size-adjust` fallback metrics with mathematically guaranteed `0.00` CLS on Desktop and Slow 4G Mobile.

### C. Mobile 3D TBT, Meshopt & Self-Hosted Decoder Guardrail (`10.1`, `10.2`)

- **Poster-First Hero:** Capture exact 2× Dark & Light renders of the live 3D Hero scene via `/browser` in Pass `10.0` → ship optimized AVIF/WebP posters (`public/assets/hero-workspace-{dark,light}.{avif,webp}`) so first paint matches the 3D scene pixel-for-pixel (`0.00` CLS crossfade).
- **Mobile 3D Hero (`<768px`):**
  - **Prefer first-user-intent hydration (`pointerdown` / `touchstart` / `scroll` / `keydown`, `{ once: true, passive: true }`)** so an automatic idle timer **never** triggers Three.js / WebGL shader compilation inside Lighthouse's TBT observation window.
  - **Only** enable a fallback idle timer if `/browser` production Lighthouse proves **`0ms` TBT impact** (never UA-cloak!). Respect `prefers-reduced-motion`, `navigator.connection?.saveData`, and WebGL capability checks cleanly.
  - Use mobile-tuned WebGL settings: `dpr={1}`, lightweight lighting (no expensive realtime shadow maps/post-processing), and `IntersectionObserver` pause when scrolled offscreen.
- **Desktop 3D Hero (`>=768px`):**
  - Full-fidelity experience: instant SSR poster LCP → immediately auto-hydrate live `<Canvas>` on first idle frame after paint (`dpr` capped at `[1, 1.5]` or `[1, 2]` within frame budget, crisp lighting, `frameloop="demand"` + `IntersectionObserver` pause when offscreen).
- **3D Compression & Self-Hosted Decoders:**
  - **Prefer Meshopt compression over Draco** if visual/size parity holds (Meshopt decodes 5–10× faster on mobile CPUs with lower main-thread blocking).
  - **Self-host any Meshopt/Draco decoders under `public/`** (e.g., `public/decoders/`) — zero third-party CDN requests, 100% `'self'` CSP compliant.
- **Strict GPU Disposal:** Max **1 active WebGL `<Canvas>`** at any time; explicitly dispose geometries, materials, textures, and renderer contexts on route unmount (`/` ↔ `/os`, `/contact`) or window close (`ContactGlobeScene`).

### D. GSAP, Lenis & Motion Hygiene (Preserving All Mobile Animations)

- **Keep every visual animation on Mobile** — optimize execution, never delete craft.
- Lazy-load `gsap` and `gsap/ScrollTrigger` dynamically after hydration; always wrap in `gsap.context()` with clean revert on unmount.
- Animate compositor-only properties (`transform`, `opacity`); keep `will-change` surgical.
- Preserve native touch scrolling on touch/mobile devices (avoid Lenis wheel-hijacking on `<768px` / touch pointers while ensuring every GSAP `ScrollTrigger` animation binds cleanly to native scroll).
- Use `LazyMotion` (`domAnimation`) for `motion` where feasible and `content-visibility: auto` (with explicit `contain-intrinsic-size`) on deep below-the-fold sections per `modern-web-guidance`.

### E. SSR, `cacheComponents: true`, SEO & Analytics Compatibility

- Keep `cacheComponents: true` and `partialPrefetching: true` intact in `next.config.ts` — **never** call `cookies()` or read `User-Agent` headers in `RootLayout`, `src/app/page.tsx`, or `src/app/os/page.tsx`.
- On `/os`, use **Static SSR LCP Shell + Client `matchMedia("(min-width: 768px)")` Dynamic Split** so `/os` remains statically cacheable, supports live desktop browser resizing, and avoids React hydration mismatch errors (`#418/#425`).
- Keep `@vercel/analytics`, `@vercel/speed-insights`, and `requestIdleCallback`-deferred cookieless `posthog-js` at `0ms` TBT impact.

---

## 3. Measurement & Verification Protocol

1. **Query `modern-web-guidance` FIRST** before every pass (`npx -y modern-web-guidance@latest search "<query>" --skill-version 2026_12_03-43a3eefc` + `retrieve`).
2. **Production Builds Only:** Never benchmark `next dev`. Always build and serve production:
   ```powershell
   npm run build; if ($?) { npm run start }
   ```
3. **Native Turbopack Bundle Audit (Next.js `16.5.3`):** Run `npm run analyze` (`next build --analyze`) before and after each surface to inspect client/server treemaps and exact **import chains** proving zero cross-surface leakage.
4. **`/browser` Verification Gate (After Every Pass):**
   - Run Lighthouse audit (Mobile: throttled 4× CPU / Slow 4G; Desktop: Desktop preset) via `browser` subagent (`chrome-devtools-mcp`).
   - Run Chrome DevTools performance trace (`performance_start_trace` / `performance_stop_trace` / `performance_analyze_insight`) to identify long tasks, LCP blockers, and layout shifts.
   - Verify Network waterfall (single active hero poster/wallpaper, zero forbidden chunks, zero third-party decoder CDNs).
   - Capture Dark & Light visual regression screenshots into `context/perf-baselines/` (raw `.trace.json` files remain gitignored).
5. **Cross-Surface Regression Gate:** Completing any surface requires re-verifying every previously completed surface before merging into `main`.

---

## 4. Git Branching & Commit Protocol

- **`main` is always green & deployable** (protected baseline tag: `v0.9.0-pre-perf-baseline`).
- **One short-lived branch per shard:** `perf/10.0-next16.5-route-split`, `perf/10.1-portfolio-mobile`, `perf/10.2-portfolio-desktop`, `perf/10.3-ios-mobile`, `perf/10.4-macos-desktop`, `perf/10.5-secondary-routes-signoff`.
- **Atomic commits per pass:** Commit each isolated pass with Conventional Commits (`chore(deps):`, `feat(routing):`, `perf(portfolio-mobile):`, `docs(perf):`).
  - **Mandatory `10.0` Split:** Commit the `next@16.5.3` + `eslint-config-next@16.5.3` + `analyze` script upgrade **alone** after green `typecheck + lint + build` **before** starting the `/` ↔ `/os` route swap.
- **Closeout Merge:** Run `npm run format`, `npm run typecheck`, `npm run lint`, `npm run build` + `/browser` gate → merge into `main` with `git merge --no-ff <branch>` → delete merged local branch (`git branch -d <branch>`). Tag `v0.10.0-perf-95plus` on `main` after `10.5`.

---

## 5. Live 4-Surface & Secondary Routes Scoreboard

### Pre-Split Historical Baseline (Before `10.0` Route Swap — `next@16.5.3` pre-split build)

> Measured against production `next start` (`http://localhost:3010`) in an extension-free Chrome context (`lighthouse_audit` for A11y/BP/SEO/CLS + cold-cache `performance_start_trace` for LCP/TTFB/ForcedReflow; `next analyze export --snapshot pre-split` for exact compressed Client JS KB). Local `next start` returns `404` on `/_vercel/{insights,speed-insights}/script.js`, deducting Best Practices locally (resolves on Vercel production).

| Legacy Route & Viewport    | Perf (Trace LCP / Main-Thread)                   | A11y |  BP  | SEO |        LCP (TTFB / Delay)        | Main-Thread / ForcedReflow                    |  CLS  |      Client JS (Init + Async KB)       | Top Bottlenecks                                                                                                                                                                                                          |
| :------------------------- | :----------------------------------------------- | :--: | :--: | :-: | :------------------------------: | :-------------------------------------------- | :---: | :------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/editorial` Mobile (Old)  | **Critical (<50)** — `7.95s` LCP, `952ms` reflow |  85  | 92\* | 100 | **7,946 ms** (573 ms / 7,373 ms) | **952 ms ForcedReflow** + 281 ms style recalc | 0.001 | **216.2 KB** init + **831.7 KB** async | Whole-page `ssr: false` spinner; 7.7s font chain (`@fontsource/instrument-serif`); eager `three` (181 KB), `hls.js` (176 KB via `@react-three/drei`), `motion-dom` (89 KB), Draco + 3 GLBs; 1,066 ms render-blocking CSS |
| `/editorial` Desktop (Old) | **Moderate** — `0.97s` LCP, `212ms` reflow       |  91  | 92\* | 100 |    **968 ms** (9 ms / 959 ms)    | **212 ms ForcedReflow** + 45 ms style recalc  | 0.002 | **216.2 KB** init + **831.7 KB** async | 99.1% render delay from `ssr: false`; 866 ms Fontsource chain; eager WebGL/GLB/Draco + `hls.js` + `useWindowStore`/`portfolio-data` leak                                                                                 |
| `/` Mobile iOS (Old)       | **Poor** — `4.16s` LCP, `2.6 MB` wasted          |  96  | 96\* | 100 | **4,162 ms** (572 ms / 3,590 ms) | **559 ms** layout updates (4× CPU)            | 0.000 | **487.7 KB** init + **831.2 KB** async | Simultaneous `hidden md:block` mounts all 14 macOS components + downloads unused desktop PNG wallpapers (`2.4 MB` + `160 KB`); lazy `/assets/ios/clock.svg` LCP                                                          |
| `/` Desktop macOS (Old)    | **Good LCP / Heavy JS** — `2.6 MB` PNGs          | 100  | 96\* | 100 |   **421 ms** (15 ms / 406 ms)    | **41 ms** layout update                       | 0.000 | **487.7 KB** init + **831.2 KB** async | Downloads full `MobileIosShell` + all 10 idle macOS windows at boot; downloads BOTH Dark (`160 KB`) & Light (`2.4 MB`) unoptimized PNG wallpapers                                                                        |

### Core 4 Surfaces Progression (Post-`10.0` Architecture — `next@16.5.3`)

> Post-split `10.0` baselines measured on production `next start` (`http://localhost:3010`) via extension-free Chrome `lighthouse_audit` (A11y/BP/SEO/Agentic/CLS) + cold-cache `performance_start_trace` (LCP/TTFB/ForcedReflow) + `next analyze export --snapshot post-split` (compressed Client JS KB).

| Surface                        | Stage           | Perf (Trace LCP / Reflow)                                            |  A11y  |  BP  | SEO | LCP (TTFB / Delay)             | TBT / Main-Thread                           |  CLS  | Client JS (Init + Async KB)        | Notes                                                                                                                                                                     |
| :----------------------------- | :-------------- | :------------------------------------------------------------------- | :----: | :--: | :-: | :----------------------------- | :------------------------------------------ | :---: | :--------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1. Portfolio Mobile (`/`)**  | `10.0` Baseline | **LCP −61%** (`7,946→3,103 ms`), ForcedReflow gone                   |   96   | 92\* | 100 | **3,103 ms** (565 / 2,538 ms)  | ForcedReflow gone; layout 265–568 ms        | 0.000 | **604.6 KB** init + 423.2 KB async | **0 KB OS leakage!** `editorial-ui.tsx` barrel leaks `three` (181 KB) + `@react-three/fiber` (51.8 KB) via `EditorialButton`; eager 3D boot on load                       |
| **1. Portfolio Mobile (`/`)**  | `10.1` Final    | **GREEN CWV** — LCP **2,057 ms** (−74.1% vs pre-split), 0 CSS/Reflow | 96–100 | 96\* | 100 | **2,057 ms** (578 / 1,478 ms)  | ForcedReflow gone; 0ms 3D TBT pre-intent    | 0.000 | **367.0 KB** init + 497.1 KB async | **Guardrail #1 & #2 PASSED!** 27 cold reqs (was 92); single 5.8 KB AVIF poster; `inlineCss`; Meshopt `hacker-room.glb` 760 KB + 68 KB WebP textures (0 Draco/CDN)         |
| **2. Portfolio Desktop (`/`)** | `10.0` Baseline | **LCP −49.5%** (`968→489 ms`), Crit path **76 ms** (−91%)            |   96   | 92\* | 100 | **489 ms** (16 / 473 ms)       | ForcedReflow gone; layout 171 ms            | 0.001 | **604.6 KB** init + 423.2 KB async | AVIF verified (`image/avif`); `Instrument_Serif` preloads directly; `Agentic 67→100`; split `ViewportCanvas` + Meshopt in `10.1`/`10.2`                                   |
| **2. Portfolio Desktop (`/`)** | `10.2` Final    | **GREEN CWV** — LCP **440–636 ms**, 0 CSS/ImageDelivery/Reflow       | 96–100 | 96\* | 100 | **440–636 ms** (15–29 ms TTFB) | 0 ForcedReflow; RAF footer; offscreen pause | 0.000 | **367.0 KB** init + 497.1 KB async | **`hls.js` (−176 KB) eliminated!** Meshopt `computer.glb` (91 KB gz); single-theme WebP Earth (`−98%`); single-active-WebGL coordinator + clean GPU disposal (`/`↔`/os`)  |
| **3. iOS Mobile (`/os`)**      | `10.0` Baseline | **Poor** (`5.50s` LCP, `2.6 MB` unused desktop PNGs)                 |   96   | 96\* | 100 | **5,495 ms** (727 / 4,768 ms)  | Layout 124 ms (DOM 229)                     | 0.000 | **487.0 KB** init + 541.8 KB async | **0 KB Three.js at boot**; still mounts macOS + downloads 2.6 MB desktop PNGs via CSS `hidden md:block` (fixed in `10.3`)                                                 |
| **3. iOS Mobile (`/os`)**      | `10.3` Final    | **GREEN CWV** — LCP **2,043 ms** (−62.8% vs baseline), 0 CSS/Reflow  |  100   | 96\* | 100 | **2,043 ms** (578 / 1,465 ms)  | 0 ForcedReflow; minute-aligned clock        | 0.000 | **220.1 KB** init + 874.5 KB async | **0 KB macOS at boot!** Static SSR iOS shell + `matchMedia` split; single `7.4 KB` AVIF wallpaper (`31` cold reqs); Calendar & status-bar `100` A11y; lazy apps/PDF/video |
| **4. macOS Desktop (`/os`)**   | `10.0` Baseline | **Good LCP / Heavy JS** (`447 ms` LCP, `2.6 MB` dual PNGs)           |  100   | 96\* | 100 | **447 ms** (8 / 439 ms)        | Clean (no DOMSize/ForcedReflow flags)       | 0.000 | **487.0 KB** init + 541.8 KB async | Still mounts `MobileIosShell` + 10 closed windows + dual unoptimized PNG wallpapers (`desktop-wallpaper-3.png` 2.4 MB + `wallpaper-default.png`)                          |
| **4. macOS Desktop (`/os`)**   | `10.4` Final    | **GREEN CWV** — LCP **281 ms** (−37.1% vs baseline), 0 Reflow        |  100   | 96\* | 100 | **281 ms** (18 / 263 ms)       | 0 ForcedReflow; GPU compositor Dock         | 0.000 | **220.1 KB** init + 874.5 KB async | **Guardrail #2 PASSED (Dark `21.2 KB` / Light `24.8 KB` single AVIF, −99.5%)!** `0.9 KB` shell chunk; 10 lazy windows & overlays; WebP Contact Globe + clean GPU disposal |

#### Actionable Bottlenecks Queued From `10.0` Traces & Bundle Audit

- **`10.1` Immediate 233 KB Bundle Win:** Split `ViewportCanvas` out of `src/features/editorial/components/editorial-ui.tsx` so importing `EditorialButton` no longer pulls `three` (`181.0 KB`) + `@react-three/fiber` (`51.8 KB`) into `/` Initial Client JS! Also wire `public/assets/hero-workspace-{dark,light}.webp` (`30.4 KB` / `55.4 KB`, `1920×1200`) with single-fetch theme logic + first-user-intent Mobile 3D hydration + Meshopt compression.
- **`10.1` / `10.2` Remaining A11y & Polish:** Fix `h2.text-editorial-text-500` contrast (`3.53:1` → `>=4.5:1`), `AboutManifesto` initial word contrast, and `project-logo1.png` aspect ratio (`40×40`), plus right-size `tech-stack-dark.webp` `sizes` attribute.
- **`10.3` / `10.4` Immediate 2.6 MB Image Win:** Convert `desktop-wallpaper-3.png` (`2.4 MB`) & `wallpaper-default.png` (`160 KB`) to optimized WebP/AVIF, eliminate dual `opacity-0` background fetch in `DesktopWallpaper`, add `Static SSR LCP Shell + matchMedia` split on `/os`, fix iOS Calendar `"24"` Dark Mode contrast (`1.04:1`) + lazy `/assets/ios/files.svg` LCP, and fix Desktop Showreel button `aria-label` mismatch.

### Secondary Routes (`10.5` Sweep — Production Chrome Verified)

> Measured on rebuilt production `next start` (`http://localhost:3010`) in an extension-free Chrome context (`isolatedContext: "perf-audit"`, cold cache, Mobile = `390×844` @3x / 4× CPU / Slow 4G, Desktop = `1440×900` @1x). **0** non-`_vercel` Lighthouse failures, **0** app console errors, **100** Agentic Browsing across all 4 secondary routes.

| Route                         | Viewport         | Perf (Trace LCP / Reflow)            |  A11y   |  BP  | SEO | Agentic |     LCP (Mob / Desk)      | TBT / Main-Thread                            |  CLS  | Notes                                                                                                                                                               |
| :---------------------------- | :--------------- | :----------------------------------- | :-----: | :--: | :-: | :-----: | :-----------------------: | :------------------------------------------- | :---: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/skills`                     | Mobile / Desktop | **GREEN CWV** — `0` Reflow / `0` CSS | **100** | 96\* | 100 | **100** | **1,902 ms** / **519 ms** | `0ms` 3D TBT pre-intent; offscreen pause     | 0.000 | `41` cold reqs Mobile (0 Three/WebGL textures pre-intent); preview held until 3D chunk resolves; `Scene3DBoundary` `role="region"`/`status`; opaque badge (`6.8:1`) |
| `/contact`                    | Mobile / Desktop | **GREEN CWV** — `0` Reflow / `0` CSS | **100** | 96\* | 100 | **100** | **1,998 ms** / **369 ms** | `0` 3D bundle on Mobile (`>=1024px`)         | 0.000 | `26` cold reqs Mobile (0 `.glb`/`.fbx`/Three on Mobile); `EditorialFooter` `<h2>` heading order fix; canonical verified                                             |
| `/projects/[slug]`            | Mobile / Desktop | **GREEN CWV** — `0` Reflow / `0` CSS | **100** | 96\* | 100 | **100** | **2,035 ms** / **348 ms** | Lazy `FullscreenImageInspector`; `88ms` rndr | 0.000 | Unblocked SSR `initial={false}` (`−2,995 ms` Mob LCP); single `priority` hero image (`39` reqs); `/ Work` contrast (`6.0:1`); `24×24px` ticks; canonical + JSON-LD  |
| `/projects/[slug]/case-study` | Mobile / Desktop | **GREEN CWV** — `0` Reflow / `0` CSS | **100** | 96\* | 100 | **100** | **2,846 ms** / **546 ms** | Lazy 3D carousel (`IO` paused) + Desktop 3D  | 0.000 | Stale `/editorial` links → `/`; valid `<dl>` `<dt>/<dd>` (`Agentic 67→100`); `sr-only` metrics; `min-h-7` scrubber; `--showcase-ink-muted` (`6.0:1`); JSON-LD       |
