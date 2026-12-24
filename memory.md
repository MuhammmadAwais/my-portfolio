# Memory — Core Portfolio Complete (macOS Desktop, Editorial 3D, Case Studies, Skills & Mobile iOS)

Last updated: 2026-12-24 16:51:00

## What was built

1. **Editorial 3D & Scroll Experience (`/editorial`, `/skills`, `/contact`, `/projects/[slug]`, `/projects/[slug]/case-study`):**
   - Full Next.js 16 + React 19 Editorial experience (`src/features/editorial/`) in both Obsidian Dark and Warm Architectural Alabaster Light mode: 3D hero workspace (`hero-scene-models.tsx`), `AboutManifesto` scroll-lit typography + theme-adaptive WebP bento illustrations (`tech-stack-{dark,light}.webp`, `passion-light.webp`, `contact-light.webp`), 3-phase `"My approach"` 2D dot-matrix reveal cards, 2 `MovingBorderCard` experience cards driving the 3D `DeveloperAvatar`, architectural 3D open-envelope vertical marquee reviews (`EditorialClients`), sticky accordion FAQ (`EditorialFaq`), blurred-card CTA (`EditorialCta`), massive hollow cursor-glow `AWAIS°` wordmark + kinetic email wave footer (`EditorialFooter`), and shared `FullscreenMobileMenu` (`src/components/ui/fullscreen-mobile-menu.tsx`).
   - Dedicated `/skills` page (`EditorialSkillsPage`, `SkillsOrbField`, `SkillsStaircase`) with magnetic-repelling skill orbs and discipline cards.
   - Dedicated `/contact` page (`EditorialContactPage`) pairing desktop-only reactive 3D `DeveloperAvatar` (`hidden lg:flex` + `matchMedia` gate) with the `/api/contact` form wired to Resend (`contact@awais-latif.dev`, domain `awais-latif.dev`).
   - Two-route flagship project system across 5 real code-verified projects (`Integri AI`, `Ride With Pals`, `Zentris`, `AutoNexa`, `Motion & Editorial Lab`, 36 unified `16:10` WebP screens):
     - `/projects/[slug]` (`ProjectDetailShowcase` + `FullscreenImageInspector`): pure `100vh` gallery canvas with Overview Showreel + supporting prints, feature print presets, mouse parallax, hover hairline callouts, and `↑`/`↓`/`Esc` keyboard nav.
     - `/projects/[slug]/case-study` (`CaseStudyReader`, `ScrollTiltVideoStage`, `ArchitectureSpecTable`, `CaseStudyCarousel3D`): classic minimalist engineering monograph with scroll-straightening video hero, unboxed metrics, rich typography, SVG flowchart, textured spec table, and 3D concave carousel.

2. **Complete macOS Sequoia Desktop Replica (`>=768px`, `2abbbc3` → `418e45c`):**
   - **Desktop, Icons & Chrome (`desktop-canvas.tsx`, `desktop-wallpaper.tsx`, `menu-bar.tsx`, `control-center.tsx`, `macos-dock.tsx`, `macos-context-menu.tsx`):** Dynamic Day/Night Sequoia wallpapers (`Sequoia Wave`, `Sequoia Aurora`, `Sequoia Rays` crossfading via `lightImage`), crisp white optical-shadow desktop hero + frosted glass pill, authentic selectable/draggable icons with spring `Clean Up Icons`, edge-to-edge Liquid Glass `ShowreelWidget`, global single-instance context menus + floating `Get Info` inspector, and Apple Light/Dark Vibrancy chrome.
   - **Window Manager (`window-frame.tsx`, `use-window-store.ts`):** 8-direction mouse resizing, authentic macOS windowed fullscreen (`top: 36px` below Menu Bar, never browser OS fullscreen), per-app `localStorage` geometry/fullscreen memory (`awais-os-window-prefs-v1`), auto-hiding Dock with `12px` bottom hover reveal, and `Escape`-exits-fullscreen-first priority.
   - **Native macOS Apps:**
     - **Finder (`finder-window.tsx`):** Per-project `UI & Mockups` folders (all 6–10 screens), `Full case study` deep-linking straight into Safari, and cleaned `About me` (`Bio.txt`, `Highlights.txt`, `Resume.pdf`).
     - **Safari (`safari-window.tsx`):** Real 5-project Case Studies browser (`awais-latif.dev/case-studies`), inline lazy `CaseStudyReader`, and Back/Forward history.
     - **Photos (`photos-window.tsx`):** Full 36-screen macOS `Photos.app` replica (`Library`, `Highlights`, `Systems`, `localStorage`-persisted `Favorites` under `awais-os-photos-favorites-v1`, `Albums` cover grid + 5 project folders, zoom slider, Square/Aspect toggle).
     - **Preview.app Image & Real PDF (`quick-look-windows.tsx`, `resume-window.tsx`, `pdf-document-canvas.tsx`):** Multi-image folder browsing (`ImgFileWindow` filmstrip + `←`/`→` + zoom/pan/rotate/info), `TxtFileWindow` TextEdit replica, and real `/assets/resume.pdf` rendered pixel-for-pixel via lazy `pdfjs-dist@6.5.438` + local CSP-safe `public/pdf.worker.min.mjs` (0 KB on initial `/`, auto-updates whenever `public/assets/resume.pdf` is replaced).
     - **QuickTime X (`quicktime-player.tsx`), Contact (`contact-window.tsx`), About (`about-window.tsx`), Spotlight (`spotlight-palette.tsx`), Terminal (`terminal-window.tsx`):** Floating unblurred obsidian QuickTime X with windowed fullscreen, streamlined 3-field Contact + floating 3D Globe, genuine 3-tab About (`General`, `Philosophy`, `Stack`), authentic macOS Sequoia Spotlight (real app icons, solid System Blue active pill, `"Ask Awais AI"`), and live `@awais %` Terminal.

3. **Complete Mobile iOS Replica (`<768px`, `8be76f6` → `a0ec688`):**
   - **Home Shell & System Sheets (`mobile-ios-shell.tsx`, `ios-control-center.tsx`, `ios-spotlight.tsx`, `ios-ui.tsx`, `ios-spring-sheet.tsx`):** Defaults to exact original Figma iOS wallpaper (`public/assets/ios/home-wallpaper.svg`, switchable in Control Center), interactive top-right Status Bar tap & pull-down Control Center, real mobile Spotlight + streaming `"Ask Awais AI"`, and collision-proof symmetric 3-column mobile nav bars (`IosNavBar`, `IosPhotoViewer`, `IosTextViewer`).
   - **Full-Screen Android/Material Showreel Player (`android-video-player.tsx`):** Mobile Showreel opens a 100% full-screen dark Android video player (double-tap `±10s` skip with ripple feedback, `0.75×`–`2×` speed, touch screen lock, chapter jump pills, Material seek scrubber, captions, loop, share, fit/zoom).
   - **100% Functional Mobile Apps (`ios-safari-view.tsx`, `ios-photos-view.tsx`, `ios-resume-view.tsx`, `ios-quick-look.tsx`, `mobile-app-views.tsx`):** Zero dead buttons anywhere — interactive Safari Case Studies browser (working URL/Search bar, per-tab Back/Forward, Share toast, Bookmarks drawer, visual Multi-Tab switcher), 36-screen Photos synced with desktop Favorites, full-screen swipeable `IosPhotoViewer` + `IosTextViewer`, lazy PDF.js `IosResumeView`, Files with per-project `UI & Mockups` + Grid/List toggle, interactive `@awais %` Skills CLI (`/api/github`), cleaned `About Me`, and working `/api/contact` Message + live PKT Schedule views (`Mail` / `Calendar`).

## Decisions made

- **Strict Feature-Sliced & Bundle Guardrails:** Heavy modules (`three` / `@react-three/*`, `gsap` / `lenis`, `posthog-js`, `pdfjs-dist`, `CaseStudyReader`) remain strictly off the initial `/` bundle via `next/dynamic(..., { ssr: false })` or dynamic `import()`, and cross-feature reuse imports only from feature `index.ts` barrels (`@/features/safari`, `@/features/resume`).
- **Tailwind-First Glass Resilience:** Always keep `@theme` Tailwind surface utilities (`bg-surface/90 dark:bg-window/88 backdrop-blur-3xl border shadow-window-focused`) directly on frosted glass panels alongside custom `globals.css` classes so UI never turns transparent if Next.js 16 Turbopack dev CSS HMR caches stale `globals.css`.
- **Execution Roadmap Order:** Core UI/UX across Desktop macOS, Editorial 3D, Case Studies, Skills, and Mobile iOS is now complete. Remaining phases run in this exact order:
  1. **Performance Improvement & Enhancement** (next session's immediate focus)
  2. **SEO / AIO Audit & Verification**
  3. **Final Text, Content, Real Media/Videos & Assets Replacement**
  4. **Analytics Verification & Final Production Deploy (`awais-latif.dev`)**
- **Platform Video Player Split:** Desktop macOS uses floating/windowed-fullscreen `QuickTimePlayer`; Mobile `<768px` uses full-screen `AndroidVideoPlayer`; Mobile defaults to original `home-wallpaper.svg` while Desktop defaults to dynamic Sequoia Wave.

## Problems solved

- **Next.js 16.4.6 Turbopack Stale Dev `globals.css` Cache:** Discovered `.next/dev/static/chunks/src_app_globals_css_*.css` can serve stale custom CSS rules during live HMR while Tailwind utilities in TSX always recompile immediately. Solved permanently by pairing Tailwind `@theme` utilities directly on components with `globals.css` progressive enhancements.
- **`pdfjs-dist@6.5.438` API & Worker Setup:** Removed deprecated `isEvalSupported`, switched cleanup to `loadingTask.destroy()`, used `{ canvas, viewport, transform }` on `page.render()`, copied `public/pdf.worker.min.mjs` locally for `'self'` CSP compliance, and excluded it from `.prettierignore` and `eslint.config.mjs`.
- **Light Mode Milky Backdrop Fog:** Replacing `bg-canvas/70 backdrop-blur-xl` on QuickTime, Spotlight, and About popovers with `bg-transparent` floating shells + obsidian `.quicktime-stage` eliminated white-lavender screen washout in Light Mode.
- **Mobile Nav Bar Text Collisions:** Replaced `position: absolute; inset-x-16` in `IosNavBar` with a symmetric 3-column CSS Grid (`grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)]`) with clean truncation so long back labels and titles never collide on 360px–430px screens.
- **PowerShell 5.1 Guardrail:** Native cmdlets (`Copy-Item`) do not set `$LASTEXITCODE` (use `$?`), whereas npm/git commands do; never use `&&`/`||`.

## Current state

- **Git HEAD:** `a0ec688` on `main` (working tree clean before saving `memory.md`; push to remote from local terminal when ready).
- **Build Health:** `npm run format`, `npm run typecheck`, `npm run lint`, and `npm run build` all pass with zero errors and zero warnings across all 30 routes.
- **Domain & Email:** `awais-latif.dev` DNS/Cloudflare and Resend (`contact@awais-latif.dev`) are configured externally; `.env.example` should be checked for `RESEND_API_KEY` parity during deployment prep.
- **Deferred Intentionally:** Performance optimization pass, final SEO/OG/structured-data tuning, final curated text/copy/testimonials & Saif's Cloudinary videos/real asset replacements, and production analytics verification.

## Next session starts with

Run a comprehensive **Performance Improvement & Enhancement Pass** targeting **95+ Lighthouse** across Mobile & Desktop on `/`, `/editorial`, `/skills`, `/contact`, and `/projects/[slug]` + `/case-study`:

1. **Bundle & Chunk Audit:** Inspect `.next` client chunks (First Load JS on `/`, `/editorial`, `/projects/[slug]`) to verify zero leaks of `three`, `@react-three/*`, `gsap`, `lenis`, `pdfjs-dist`, or unused icons/data into critical routes.
2. **3D & Media Asset Optimization:** Audit sizes of `public/models/*.glb`, `public/models/animations/*.fbx`, textures, and `public/assets/*` images (Draco/Meshopt `.glb` compression, WebP/AVIF conversions, proper `sizes`, `priority`, and lazy loading).
3. **Runtime Frame-Budget & Core Web Vitals (`LCP`, `INP`, `CLS`):** Verify `frameloop="demand"` / pause-when-offscreen on all WebGL canvases (`IntersectionObserver`), reduce main-thread hydration/animation work, optimize font preloading (`Geist`, `Instrument Serif`), and eliminate any unnecessary re-renders or duplicate mounts (e.g., ensure `MobileIosShell` and Desktop windows don't both mount heavy hooks simultaneously across breakpoints!).
4. **Measure & Verify:** Run Lighthouse / Next.js production profiling after optimizations and log concrete before/after metrics.

## Open questions

- **Deferred After Performance Pass:**
  - Final SEO / AIO metadata, JSON-LD, OpenGraph images, and `/llms.txt` polish.
  - Final text/copy editing across Editorial, macOS, Mobile iOS, and Case Studies (currently using polished blueprint copy from `portfolio-docs/`), plus real client testimonials.
  - Final media replacements: Saif's Cloudinary Showreel & walkthrough videos, updated `public/assets/resume.pdf` if revised, and upcoming full-stack flagship builds (Zoom / Uber clones) once finished.
  - Production analytics verification (Vercel Analytics, Speed Insights, lazy cookieless PostHog) and live deployment on `awais-latif.dev`.
