# Memory — Phase 10 Performance Optimization Campaign Complete (`v0.10.0-perf-95plus`)

Last updated: 2026-12-25 03:16:56

## What was built

Completed the full 6-shard **Phase 10 Performance Campaign (`10.0`–`10.5`)** across all 4 core surfaces and all 4 secondary routes on Next.js `16.5.3` + React `19.2`, verified in production Chrome (`next build && next start`) with `0.00` CLS, `100` A11y, `100` SEO, `100` Agentic Browsing, and `0` non-`_vercel` Lighthouse failures:

1. **`10.0` — Next.js `16.5.3` Upgrade, Native Bundle Analysis & `/` ↔ `/os` Route Split (`6287d12`):**
   - Upgraded `next` + `eslint-config-next` to `16.5.3` (`npm run analyze` via native Turbopack `next build --analyze`).
   - Promoted Portfolio (`src/features/editorial/`) to default `/` (`src/app/page.tsx`) and moved Awais OS to `/os` (`src/app/os/page.tsx`), retired `EditorialViewGate`, and added permanent `308` redirect `/editorial` → `/` in `next.config.ts`.
   - Enabled `images: { formats: ["image/avif", "image/webp"] }` + `experimental.inlineCss: true`, captured 2× Dark/Light 3D Hero posters (`public/assets/hero-workspace-{dark,light}.{avif,webp}`), and scaffolded `context/PERF_ARCHITECTURE.md` + `context/prompts/10.0.md`–`10.5.md`.

2. **`10.1` & `10.2` — Surface 1 & 2: Portfolio Mobile & Desktop (`/`, `e73bfac`, `0cc84f4`):**
   - Split `ViewportCanvas` out of `editorial-ui.tsx` (eliminating `233 KB` eager `three`/`@react-three/fiber` leak from `/` Initial JS) and removed `hls.js` (`−176 KB`).
   - Implemented single-fetch theme-aware AVIF/WebP hero poster LCP + **first-user-intent** Mobile 3D hydration (`pointerdown`/`touchstart`/`scroll`/`keydown`, `0ms` boot TBT) + post-paint Desktop auto-hydration.
   - Compressed `hacker-room.glb` & `computer.glb` with **Meshopt** (zero Draco/third-party CDN decoders), converted Earth/stone textures to single-theme WebP (`−98%`), added single-active-WebGL coordination + strict GPU disposal, and verified Mobile LCP `1,833–2,009 ms` / Desktop LCP `450 ms`, `CLS 0.00`, `100` A11y/SEO/Agentic.

3. **`10.3` & `10.4` — Surface 3 & 4: iOS Mobile & macOS Desktop (`/os`, `593acba`, `7580db6`):**
   - Added pixel-identical static SSR shells (`StaticIosHomeShell`, `StaticMacosHeroShell`) in `src/app/os/page.tsx` paired with client `OsViewportGate` (`matchMedia("(min-width: 768px)")`) so `/os` stays statically cacheable (`cacheComponents: true`) with `0 KB` cross-viewport leakage (`/os` Initial JS `487.0 → 217.5–220.1 KB`; `MacosDesktopShell` isolated to `0.9 KB`).
   - Lazy-mounted all 10 closed macOS windows, `SpotlightPalette`, `ShowreelModalHost`, `ControlCenter`, `MacosContextMenuHost` (split `macos-menu-store.ts`), and all unopened iOS app views (`IosSafariView`, `IosPhotosView`, `IosResumeView`, `AndroidVideoPlayer`, `IosSpotlight`, `IosControlCenter`).
   - Converted all 6 PNG wallpapers (`10.8 MB`) + iOS wallpaper to AVIF/WebP (`7.4 KB` iOS, `21.2 KB` Dark / `24.8 KB` Light single-fetch macOS AVIF, `−99.5%`), moved `MacosDock` magnification to GPU compositor transforms with cached rects (`0` ForcedReflow), fixed WebGL/PDF.js/video disposal, and resolved iOS Calendar/status-bar contrast + `ShowreelWidget` `label-content-name-mismatch`. Verified `/os` Mobile LCP `2,043 ms` (`−62.8%`) and `/os` Desktop LCP `281–333 ms` (`0.00` CLS, `100` A11y/SEO/Agentic).

4. **`10.5` — Secondary Routes Sweep & Final Sign-Off (`5e544ed`, tag `v0.10.0-perf-95plus`):**
   - **`/skills`:** Held geometry-matched `SkillsOrbStaticPreview` mounted until `SkillsOrbField` dynamically resolves (`0.00` CLS), first-user-intent Mobile 3D hydration (`0` pre-intent Three/textures), `IntersectionObserver` loop pause + GPU disposal, `Scene3DBoundary` `role="region"` / `Scene3DSkeleton` `role="status"`, `SkillsManifesto` `m.span` + `max-w-[49rem]` + `0.62` unlit contrast, and opaque staircase badge contrast (`6.8:1`). Verified Mobile LCP `1,902 ms` / Desktop LCP `519 ms`, `CLS 0.00`, `100` A11y/SEO/Agentic.
   - **`/contact`:** Confirmed `0` `.glb`/`.fbx`/Three on Mobile (`26` cold reqs), changed `EditorialFooter` column headings `<h3>` → `<h2>` (`heading-order` A11y `98 → 100`). Verified Mobile LCP `1,998 ms` / Desktop LCP `369 ms`, `CLS 0.00`, `100` A11y/SEO/Agentic.
   - **`/projects/[slug]`:** Unified single `priority` hero print, unblocked SSR LCP (`initial={false}` on `AnimatePresence` + hero `m.div`, slashing Mobile LCP `5,030 → 2,035 ms`), lazy-loaded `FullscreenImageInspector`, fixed `/ Work` contrast (`6.0:1`), and expanded reel tick hit targets to `>=24×24px`. Verified Mobile LCP `2,035 ms` / Desktop LCP `348 ms`, `CLS 0.00`, `100` A11y/SEO/Agentic.
   - **`/projects/[slug]/case-study`:** Fixed last 2 stale `/editorial` links → `/`, added canonical URLs across secondary routes, fixed `<dl>` `<dt>/<dd>` nesting (`Agentic 67 → 100`), replaced conflicting `aria-label` on `ProjectMetricsBar` with native `sr-only` text, gated `ScrollTiltVideoStage` 3D tilt to `>=768px` Desktop with `min-h-7` scrubber targets and `w=1080` Mobile `sizes`, paused offscreen `CaseStudyCarousel3D` RAF, and raised `--showcase-ink-muted` to `6.0:1`. Verified Mobile LCP `2,846 ms` / Desktop LCP `546 ms`, `CLS 0.00`, `100` A11y/SEO/Agentic.
   - **Global Font Stability (`src/app/layout.tsx`):** Migrated `Geist`, `Geist_Mono`, and `Instrument_Serif` to `next/font/google` with `display: "optional"` (self-hosted local `.woff2` preload, guaranteeing `0.00` CLS on both Desktop and Slow 4G Mobile).

## Decisions made

- **Route & Architecture Lock:** `/` is **Portfolio** (default), `/os` is **Awais OS**, `/editorial` permanently redirects (`308`) to `/`. Internal `src/features/editorial/` folder remains intact to avoid churn; keep `cacheComponents: true` and `partialPrefetching: true` (never call `cookies()` or `headers()` in root layout, `/`, or `/os`).
- **Zero-CLS Typography & Assets:** `Geist`, `Geist_Mono`, and `Instrument_Serif` all load via `next/font/google` (`display: "optional"`). Never mount dual `priority` Dark/Light `<Image>` tags simultaneously — verify single-asset fetches in Chrome Network waterfall.
- **3D & WebGL Policy:** Max **1 active WebGL `<Canvas>`**; first-user-intent Mobile 3D hydration (`<768px`) for `0ms` boot TBT; Meshopt compression preferred over Draco with zero third-party decoder CDNs; explicit `gl.renderLists.dispose()` + `gl.dispose()` on unmount (without duplicate `forceContextLoss()` under R3F v9).
- **Git Workflow:** Short-lived per-shard branches merged `--no-ff` into always-green `main` with annotated milestone tags (`v0.9.0-pre-perf-baseline`, `v0.10.0-perf-95plus`). Never push to `origin` unless explicitly requested.

## Problems solved

- **Chromium Full-Viewport Wallpaper LCP Exclusion:** Chrome ignores full-bleed `100vw × 100vh` wallpapers as LCP candidates; rendering geometry-matched static SSR shells in `src/app/os/page.tsx` while holding them mounted until dynamic viewport chunks resolve cut `/os` Mobile LCP `5,137 → 2,043 ms` and Desktop LCP `755 → 281 ms` with `0.00` CLS.
- **Zero-Height Dynamic Swap CLS & `font-size-adjust` Inheritance:** `next/dynamic` without a fallback collapsed `SkillsOrbField` to `0px` (`+0.082` CLS), and `font-size-adjust: from-font` on a parent `<p>` inherited onto nested `Instrument Serif` spans during Slow 4G font swaps (`+0.21` CLS). Solved permanently via state-held static preview swaps and `next/font/google` `display: "optional"`.
- **Nested SSR `opacity: 0` LCP Blocker:** Three `AnimatePresence` / `m.div` wrappers without `initial={false}` hid `/projects/[slug]`'s hero image until Motion hydrated (`3,092 ms` Mobile render delay). Adding `initial={false}` dropped Mobile LCP from `5,030 → 2,035 ms`.
- **Desktop Barrel Leak & R3F/PDF.js Disposal:** Removing unused `QuickTimePlayer`/`ControlCenter` re-exports from `src/features/desktop/index.ts` shrunk the `/os` desktop shell chunk to `0.9 KB`; `pdfjs-dist` v5 cleanup uses `activeDoc.cleanup(false)` + `activeLoadingTask.destroy()` + zeroing canvas dimensions; removing duplicate `forceContextLoss()` eliminated benign R3F v9 WebGL unmount warnings.
- **Windows Prettier CRLF Guardrail:** Format only modified files with `npx.cmd prettier --write <files>` (avoid whole-repo `npm run format` touching CRLF line endings on untouched files).

## Current state

- **Git HEAD:** `5e544ed` on `main`, tagged **`v0.10.0-perf-95plus`** (clean working tree; local `main` is ahead of `origin/main` by 9 commits — unpushed until requested).
- **Build & Verification Health:** `tsc --noEmit`, `eslint`, and `next build` (30/30 routes) all pass cleanly; all 4 core surfaces + all 4 secondary routes are production-Chrome verified with `0.00` CLS, `100` A11y, `100` SEO, `100` Agentic, and `96` local BP (`100` on Vercel where `/_vercel/*` scripts resolve).
- **Docs Up to Date:** `context/PERF_ARCHITECTURE.md` and `context/progress-tracker.md` reflect all final verified `v0.10.0-perf-95plus` metrics.

## Next session starts with

Push local `main` + milestone tags (`v0.9.0-pre-perf-baseline`, `v0.10.0-perf-95plus`) when ready, then proceed to the remaining JIT phases in `context/progress-tracker.md`:

1. **`7.2` `[JIT — Media Drop]`** — Integrate Saif's Cloudinary Showreel & walkthrough video URLs (`f_auto,q_auto`), updated `public/assets/resume.pdf`, portrait photo, and real client copy/testimonials once collected.
2. **`8.1` `[JIT — QA Pass]`** — Final cross-mode end-to-end QA pass across `/`, `/os` (macOS & iOS), `/skills`, `/contact`, `/projects/[slug]`, `/projects/[slug]/case-study`, Terminal/AI, and `/api/*` endpoints.
3. **`9.1` `[JIT — Deploy & DNS]`** — Vercel (`prj_ofejdIHjnYY6wJEP31VvKwlFkrJ6`) production environment verification, `awais-latif.dev` DNS/email checks, live Vercel Analytics / Speed Insights / PostHog verification, and live OG / JSON-LD / `sitemap.xml` / `/llms.txt` production audit.

## Open questions

- Confirm when to push `main` and tags (`v0.9.0-pre-perf-baseline`, `v0.10.0-perf-95plus`) to `origin`.
- Pending user assets & copy for `7.2`: Saif's Cloudinary video URLs, revised `resume.pdf`, portrait photo, and final editorial copy / client testimonials.
- Verify production Best Practices reaches `100` on Vercel deployment once `/_vercel/{insights,speed-insights}/script.js` are served by Vercel edge.
