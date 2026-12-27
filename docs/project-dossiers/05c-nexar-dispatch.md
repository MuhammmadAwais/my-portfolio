# Project Dossier — Nexar Dispatch (`nexar-dispatch` · Group 5 `conversion-motion-lab` Tab)

> **Forensic Audit Scope:** Strictly read-only inspection of `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\nexar-dispatch` cross-checked against `src/config/portfolio-data.ts` (lines `2050–2605`) and existing screenshots in `public/assets/projects/conversion-motion-lab/`.
>
> - **Zero Hallucinations:** Every package version, route count, LOC total, animation curve, and component symbol below is verified directly from source files. Unverified business/conversion KPIs are flagged `[NEEDS AWAIS METRIC]`.
> - **Zero Secrets / Zero PII:** No `.env*`, keys, private git remotes, emails, or phone numbers were read or quoted.
> - **Rich-Text Syntax (`EditorialRichText`):** Copy drafts use only `**bold**`, `==metric==`, `*italic*`, and `__mechanism__`.

---

## 1. Executive Snapshot & Verified Telemetry

### Canonical Portfolio Metadata

| Field                           | Verified Value                                                                                           | Source Citation / Rule                                                                                                          |
| :------------------------------ | :------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Anthology Parent / Tab `id`** | `conversion-motion-lab` → tab `nexar`                                                                    | `src/config/portfolio-data.ts` (`L2051`, `L2164`)                                                                               |
| **Project Name**                | Nexar Dispatch — US Freight Logistics & Dispatch Platform                                                | `src/app/layout.tsx` (`L19–22`)                                                                                                 |
| **Role & Organization**         | Lead Frontend & Motion Engineer — Nexar Solutions                                                        | Private Office build (tenure ended Dec 2, 2026)                                                                                 |
| **Year**                        | `2026`                                                                                                   | Repo source timestamps `2026-08-11` to `2026-08-27`; `next@16.3.0`                                                              |
| **`liveUrl`**                   | `https://www.nexardispatch.com`                                                                          | Domain referenced in `Footer.tsx:123` & `MobileFooter.tsx:90`; `layout.tsx` omits `metadataBase` — `[NEEDS AWAIS VERIFICATION]` |
| **`githubUrl`**                 | `""`                                                                                                     | Private Office repo under NDA (never expose repo URL)                                                                           |
| **Video Tier Scope**            | Tier 1A (Showreel) · Tier 1B (Widget Teaser) · Tier 2 (1 of 5 beats in `conversion-motion-lab-loop.mp4`) | Non-Tier-3 anthology member                                                                                                     |
| **Tab Watermark**               | `lineOne`: `"Nexar"` · `lineTwo`: `"Dispatch"`                                                           | Matches `ProjectDetailShowcase` 2-line staggered watermark                                                                      |

### Verified Dependencies & Versions (`package.json`)

| Category                       | Verified Packages (`package.json`)                                                                                                                      |
| :----------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Core Framework & Runtime**   | `next@16.3.0`, `react@19.2.8`, `react-dom@19.2.8`, `typescript@^5`, `eslint@^9`, `eslint-config-next@16.3.0`                                            |
| **Motion & Smooth Scroll**     | `gsap@^3.15.0` (`ScrollTrigger`, `MotionPathPlugin`), `@gsap/react@^2.1.2`, `lenis@^1.3.26`, `framer-motion@^13.1.0`                                    |
| **3D / WebGL**                 | `three@^0.185.1`, `@react-three/fiber@^9.7.0`, `@react-three/drei@^10.7.8`, `@types/three@^0.185.4`                                                     |
| **Styling, UI & Lead Capture** | `tailwindcss@^4`, `@tailwindcss/postcss@^4`, `lucide-react@^1.31.0`, `clsx@^2.1.1`, `tailwind-merge@^3.6.0`, `sonner@^2.0.8`, `@emailjs/browser@^4.4.1` |

### Verified Codebase Telemetry (Read-Only PowerShell Audit)

- **Repository Path Audited (Read-Only):** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\nexar-dispatch`
- **Page Routes (`4` pages in `src/app/`):**
  1. `/` (`src/app/page.tsx`) — Dual-tree responsive home page with **10 desktop sections** (`Hero`, `HowItWorks`, `TrustBar`, `ServicesShowcase`, `ServicesDetail`, `RoadJourney`, `Solution`, `ProcessStack`, `Faq`, `Cta` + `Navbar`/`Footer`) and **10 dedicated mobile sections** (`MobileHero`, `MobileHowItWorks`, `MobileTrustBar`, `MobileServicesShowcase`, `MobileServicesDetail`, `MobileRoadJourney`, `MobileSolution`, `MobileProcessStack`, `MobileFaq`, `MobileCta` + `MobileNavbar`/`MobileFooter` + `StickyMobileCta`).
  2. `/about` (`src/app/about/page.tsx`) — 4-chapter native-CSS sticky card deck (`StoryStack.tsx`) over blurred highway backdrop.
  3. `/contact` (`src/app/contact/page.tsx`) — Client-side EmailJS lead capture form paired with a viewport-gated R3F 3D Executive Contact Desk (`ContactPageSection.tsx` → `ContactExperience.tsx` → `Computer.tsx`).
  4. `/tokens` (`src/app/tokens/page.tsx`) — Internal design-system token & primitive showcase (`Button`, `Section`, `Eyebrow`, `Reveal`, `Card`).
- **API Routes (`src/app/**/route.*`):** **`0`** (zero server routes; contact form dispatches client-side via `@emailjs/browser`).
- **Database / Auth / i18n:** **`0`** database tables, **`0`** auth flows, **`1`** locale (`en` in `src/app/layout.tsx`).
- **File Count & Code LOC** _(excluding `node_modules`, `.next`, `dist`, `build`, `.git`, `.vercel`, `out`, `coverage`, lockfiles, SVGs, binary media, `.env*`, `*.pem`, `*.key`)_:
  - **All non-skipped repo files:** `112` files
  - **Code files (`.ts`, `.tsx`, `.mjs`, `.css`):** **`67` files · `6,830` total LOC (`6,182` non-empty LOC)**
    - `.tsx`: `58` files · `6,559` LOC (`5,954` non-empty)
    - `.ts`: `6` files · `59` LOC (`50` non-empty)
    - `.css`: `1` file · `187` LOC (`156` non-empty)
    - `.mjs`: `2` files · `25` LOC (`22` non-empty)
  - **`src/` Active vs. Legacy Breakdown:** `63` `src/` code files (`6,784` LOC) = **`43` actively routed files (`6,433` LOC)** + `20` unimported early-spec scaffold files (`351` LOC across `src/components/scene/*`, unused placeholder sections, `src/features/dispatch/*`, and `src/lib/utils.ts`).

---

## 2. Phase 7.1 Fact-Check Diff Ledger

Cross-check of every Nexar Dispatch claim in `src/config/portfolio-data.ts` (`L2050–2605`) against verified repository source code:

| Existing Claim in `portfolio-data.ts`                                                                                                               | Actual Verified Reality                                                                                                                                                                                                                                                                                                                                                                                   | Proof (Exact File / Symbol)                                                                                                   |             Status              |
| :-------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- | :-----------------------------: |
| Stack listed as generic `"Next.js"` + `"React 19"` (`L2067–2068`, `L2353`)                                                                          | **`Next.js 16.3.0`** + **`React 19.2.8`** + **`GSAP 3.15`** + **`Lenis 1.3.26`** + **`R3F 9.7`** + **`Three.js 0.185`** + **`Framer Motion 13.1`** + **`Tailwind CSS v4`**                                                                                                                                                                                                                                | `package.json:11–26`                                                                                                          |          **Enriched**           |
| `"400vh GSAP MotionPath highway showcase"` (`L2086`, `L2180`, `L2300`, `L2353`, `L2383`)                                                            | **Verified** — `RoadJourney` is `h-[400vh]` with `MotionPathPlugin` (`#road-path`, `autoRotate: true`) + vertical counter-pan. **Understated:** `/` actually ships **three `400vh` GSAP pinned sequences** (`ServicesShowcase`, `ServicesDetail`, `RoadJourney`) plus a 5-card Framer Motion 3D Rolodex (`ProcessStack`).                                                                                 | `src/components/sections/RoadJourney.tsx:97`, `ServicesShowcase.tsx:90`, `ServicesDetail.tsx:148`, `ProcessStack.tsx:76–100`  |   **Verified (Understated)**    |
| `"4-Step Dispatch Lifecycle Blueprint — Guides owner-operators from onboarding to detention recovery, ending at a 3D desk"` (`L2189–2193`, `L2457`) | **Two factual errors:** (1) `HowItWorks.tsx` has 4 steps (_Submit Your Paperwork_, _Get Matched With Your First 2 Free Loads_, _Run as a VIP Carrier_, _Keep Dispatching at Better Rates_) with **zero mention of "detention recovery"** anywhere in `src/`. (2) `HowItWorks` sits at section #2 on `/` and ends with a **2D side-profile semi truck + image-clipped `NEXAR` wordmark**, NOT the 3D desk. | `src/components/sections/HowItWorks.tsx:14–43`, `L400–486`; zero grep hits for `detention` in `src/`                          |          **Corrected**          |
| `"R3F 3D Contact Desk"` (`L2086`, `L2190`, `L2300`, `L2353`, `L2383`)                                                                               | **Verified — location clarified:** Real interactive R3F 3D desk (`Computer_Desk.FBX` + 5 procedural PBR props, `frameloop="demand"`, `BakeShadows`, emerald studio lights, `OrbitControls`), but it lives on the dedicated **`/contact`** route (not homepage `HowItWorks`), and **no screenshot of it exists yet**.                                                                                      | `src/app/contact/page.tsx`, `src/components/sections/contact/ContactPageSection.tsx`, `ContactExperience.tsx`, `Computer.tsx` |  **Verified (Screenshot Gap)**  |
| Lenis slaved to `gsap.ticker` (`lagSmoothing(0)`) credited primarily to DB10 (`L2086`, `L2300`, `L2476`)                                            | **Verified on Nexar Dispatch too:** `SmoothScroll` slaves `Lenis` inside `gsap.ticker` (`lenis.raf(time * 1000)`), binds `lenis.on("scroll", ScrollTrigger.update)`, sets `gsap.ticker.lagSmoothing(0)`, and honors `useReducedMotion()`.                                                                                                                                                                 | `src/components/layout/SmoothScroll.tsx:9–39`, `src/lib/gsap.ts:1–11`                                                         | **Verified (Shared Standard)**  |
| Lead pipeline in shared Group 5 diagram lists `"Deno Edge & Brevo / Lead Capture & Resend"` (`L2553`)                                               | Nexar Dispatch has **`0` API routes** and no Supabase/Deno/Resend; `/contact` sends directly via client-side **`@emailjs/browser`** (`emailjs.sendForm`) with `sonner` dark toast feedback.                                                                                                                                                                                                               | `src/components/sections/contact/ContactPageSection.tsx:5,68–97`; `route.*` count = `0`                                       |          **Clarified**          |
| `liveUrl: "https://www.nexardispatch.com"` (`L2064`) & `githubUrl: "https://github.com/MuhammmadAwais"` (`L2065`)                                   | Domain `nexardispatch.com` appears in `Footer.tsx:123` & `MobileFooter.tsx:90`, but `layout.tsx` omits `metadataBase`/`openGraph.url` (confirm live DNS before publishing). For Nexar Dispatch's own dossier, `githubUrl` must be **`""`** (private Office repo).                                                                                                                                         | `src/app/layout.tsx:19–22`, `src/components/layout/Footer.tsx:123`                                                            | **Corrected (`githubUrl: ""`)** |
| `"High-contrast obsidian + emerald positioning"` (`L2173`)                                                                                          | **Verified:** Pitch-black `#000000` canvas (`--color-bg`), `#0a0a0a` / `rgba(6,18,14,0.8)` emerald-tinted dark glass, `#50C878` primary emerald (`--color-accent`), `#0B3D2E` deep forest secondary (`--color-accent-2`).                                                                                                                                                                                 | `src/app/globals.css:4–20`                                                                                                    |          **Verified**           |
| Marketing stats inside `TrustBar.tsx` (`"500+ Active Drivers"`, `"4.9 Rating"`, `"98% Satisfaction"`)                                               | Static hardcoded UI copy (not backed by a database or live telemetry). Must **not** be cited as verified production metrics unless Awais confirms them.                                                                                                                                                                                                                                                   | `src/components/sections/TrustBar.tsx:10–14`                                                                                  |   **`[NEEDS AWAIS METRIC]`**    |

---

## 3. System Architecture & Group 5 Spec Mapping

### A. System Architecture Diagram

```mermaid
flowchart LR
    A["Next.js 16.3 App Router (4 Pages, 0 API Routes)"] --> B["RootLayout + SmoothScroll (Lenis in gsap.ticker, lagSmoothing 0)"]
    B --> C["Home Desktop Tree (hidden md:block, 10 Sections)"]
    B --> D["Home Mobile Tree (block md:hidden, 10 Sections + StickyMobileCta)"]
    C --> E["3x 400vh GSAP ScrollTrigger Scenes (ServicesShowcase, ServicesDetail, RoadJourney MotionPath)"]
    C --> F["Framer Motion 3D Rolodex (ProcessStack useScroll + rotateX)"]
    B --> G["About Route (/about Sticky 4-Chapter StoryStack)"]
    B --> H["Contact Route (/contact ContactPageSection)"]
    H --> I["IntersectionObserver + next/dynamic ssr:false"]
    I --> J["R3F Canvas (frameloop demand, BakeShadows, FBX + Procedural Props)"]
    H --> K["Client-Side EmailJS (@emailjs/browser + Sonner Toasts)"]
```

### B. Group 5 (`conversion-motion-lab`) Spec Row Mapping

| `layer`                | `technology`                                            | `purpose` _(with `EditorialRichText` tokens)_                                                               |
| :--------------------- | :------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------- |
| `Nexar Dispatch (B2B)` | `Next.js 16.3 · GSAP 3.15 MotionPath · Lenis · R3F 9.7` | ==3× 400vh scroll scenes==, **Lenis-in-GSAP ticker sync**, _3D Rolodex_ & on-demand `/contact` **R3F Desk** |

---

## 4. Code-Backed Hard Problems → Solutions

### Hard Problem 1 — Zero-Jitter `400vh` Top-Down `MotionPathPlugin` Highway Counter-Pan Under Smooth Scroll

- **Problem:** Combining smooth wheel scrolling with three back-to-back `400vh` GSAP `ScrollTrigger` pinned sequences (`ServicesShowcase`, `ServicesDetail`, `RoadJourney`) triggers RAF desync and pin-jump jitter. In `RoadJourney`, keeping a semi truck centered in the viewport while it steers along a `2882×1440` S-curve highway requires exact inverse vertical translation synchronized with SVG path progress and sidebar feature callouts.
- **Code-Backed Solution:**
  1. Slaved `Lenis` (`duration: 1.2`) directly inside `gsap.ticker` (`lenis.raf(time * 1000)`), subscribed `lenis.on("scroll", ScrollTrigger.update)`, disabled lag compensation via `gsap.ticker.lagSmoothing(0)`, and gated initialization behind `useReducedMotion()`.
  2. In `RoadJourney`, rotated a `200vw × 100vw` road+SVG wrapper `90deg` (`origin-center rotate-90`) and bound four concurrent tweens to one `scrub: 1` `ScrollTrigger` timeline: `MotionPathPlugin` (`path: "#road-path"`, `alignOrigin: [0.5, 0.5]`, `autoRotate: true`), `.road-pan-wrapper` counter-pan (`calc(100vw - 50vh)` → `calc(-100vw + 50vh)`), `.timeline-progress` height fill (`0%` → `100%`), and staggered `.feature-1`/`.feature-2`/`.feature-3` glow states (`back.out(2)`).
  3. Wrapped high-frequency pointer spotlight updates in `Hero` and scroll-progress active index updates in `ServicesDetail` inside React 19 `useTransition` (`startTransition`) so continuous cursor/scroll events never block frame commits.
- **Source Proof:** `src/components/layout/SmoothScroll.tsx::SmoothScroll`, `src/lib/gsap.ts`, `src/components/sections/RoadJourney.tsx::RoadJourney`, `src/components/sections/Hero.tsx::handleMouseMove`, `src/components/sections/ServicesDetail.tsx::ServicesDetail`.
- **Verified Outcome:** Deterministic single-ticker RAF pipeline across all `400vh` scroll scenes with full `prefers-reduced-motion` bypass; carrier engagement lift `[NEEDS AWAIS METRIC]`.

### Hard Problem 2 — Zero-Idle-GPU 3D Executive Contact Desk with Hybrid FBX + Procedural PBR Scene

- **Problem:** Shipping Three.js, React Three Fiber, and a `983.9 KB` `.FBX` executive desk model (`Computer_Desk.FBX`) eagerly would bloat the landing-page JS bundle, run an unnecessary 60fps WebGL loop while stationary, and degrade mobile users on constrained networks.
- **Code-Backed Solution:**
  1. Isolated WebGL strictly to `/contact`, code-split `ContactExperience` via `next/dynamic(..., { ssr: false })`, hid the 3D column below `lg` (`hidden lg:flex`), and gated mount behind an `IntersectionObserver` (`rootMargin: "250px 0px"`).
  2. Added a `navigator.connection` guard inside `ContactExperience` that detects `slow-2g`/`2g`/`3g` or `saveData` on mobile viewports and renders a zero-WebGL **"Fast-Load Lite Mode"** fallback with an explicit opt-in button.
  3. Configured `<Canvas shadows frameloop="demand" dpr={[1, 2]}>` with `<BakeShadows />`, damped `OrbitControls` (zoom/pan disabled, polar angle clamped `Math.PI / 6`–`Math.PI / 2.05`), and an unmount `WebGLCleaner` pass disposing traversed geometries, materials, and `gl`.
  4. In `Computer.tsx`, cloned the preloaded FBX desk (`useFBX.preload`), welded duplicate vertices via `BufferGeometryUtils.mergeVertices(..., 0.001)` + `computeVertexNormals()`, assigned semantic PBR materials by mesh name (dark mahogany, frosted glass modesty panel, chrome handles), and procedurally assembled 5 lightweight workstation props (`OfficeChair`, `Monitor`, `Keyboard`, `Mouse`, `DeskLamp` with an emerald `#50C878` bulb `pointLight`).
- **Source Proof:** `src/components/sections/contact/ContactPageSection.tsx::ContactPageSection`, `src/components/sections/contact/ContactExperience.tsx::ContactExperience`, `ContactExperience.tsx::WebGLCleaner`, `src/components/sections/contact/Computer.tsx::Computer`.
- **Verified Outcome:** Zero Three.js bytes loaded on `/`, zero idle GPU frames on `/contact` (`frameloop="demand"` + baked shadows), and clean geometry/material disposal on route exit.

### Hard Problem 3 — Dual-Tree Responsive Motion Split & Below-the-Fold Dynamic Chunking

- **Problem:** Desktop-first `400vh` horizontal pinned rails (`ServicesShowcase`, `ServicesDetail`), rotated `200vw` SVG MotionPaths (`RoadJourney`), and `perspective: 1500px` 3D Rolodex tilts (`ProcessStack` `rotateX: [45, 0, 0, -45]`) break thumb ergonomics and create awkward scroll traps on `402×874` mobile screens.
- **Code-Backed Solution:**
  1. Split `src/app/page.tsx` into dedicated desktop (`hidden md:block`) and mobile (`block md:hidden`) section trees and dynamically imported all 7 below-the-fold sections per tree via `next/dynamic`, keeping only above-the-fold `Hero`, `HowItWorks`, and `TrustBar` in the initial chunk.
  2. Authored bespoke mobile motion replacements: `MobileRoadJourney` converts the `400vh` rotated highway into a compact vertical emerald line fill (`scaleY`) with a scroll-scrubbed truck pin; `MobileServicesShowcase`, `MobileServicesDetail`, and `MobileProcessStack` replace horizontal pinning and 3D Rolodex rotation with thumb-native stacked cards + `useInView` reveals; `StickyMobileCta` adds a `requestAnimationFrame`-throttled floating CTA bar that hides over the hero and footer.
  3. _(Architectural Trade-Off Noted)_ Rendering both trees via CSS `hidden md:block` / `block md:hidden` still mounts both component subtrees in React; migrating to match-media conditional mounting would eliminate redundant mobile DOM/ScrollTrigger allocations.
- **Source Proof:** `src/app/page.tsx::Home`, `src/components/sections/mobile/MobileRoadJourney.tsx::MobileRoadJourney`, `src/components/sections/ProcessStack.tsx::Card`, `src/components/layout/StickyMobileCta.tsx::StickyMobileCta`.
- **Verified Outcome:** Tailored touch ergonomics on `402×874` mobile without compromising desktop's multi-axis GSAP and 3D choreography; Core Web Vitals field score `[NEEDS AWAIS METRIC]`.

---

## 5. UI/UX, Motion Tokens & Luxury Video Palette

### Design System & Motion Implementation (Code-Verified)

- **Typography (`src/app/layout.tsx:5–17`, `src/app/globals.css:21–32`):**
  - **Display (`--font-display`):** `Montserrat` (`next/font/google`, weights `100`–`900`; headings set at `800`/`900` uppercase, tracking `-0.02em`, `h1` `clamp(3rem, 6vw, 6rem)`).
  - **Body (`--font-body`):** `Instrument Sans` (`next/font/google`, weights `400`–`700`; paragraphs set at `500`, line-height `1.6`).
  - **Mono (`--font-mono`):** `ui-monospace, SFMono-Regular, monospace` (`0.75rem`, uppercase, `0.08em` tracking — step indexes `/01`–`/05`, eyebrows, form labels).
  - **Accent Faces:** `Impact` / `'Arial Narrow Bold'` for Hero background ghost `NEXAR` (`Hero.tsx:108`); `Georgia` serif for equipment per-mile rates (`ServicesDetail.tsx:263`) and `/about` chapter titles (`StoryStack.tsx:103`).
- **Theme & Surface Language (`src/app/globals.css`, `src/app/layout.tsx`):**
  - Dark-only obsidian palette (`#000000` page canvas, `#0a0a0a` surface, `#030502` / `rgba(6, 18, 14, 0.8)` emerald-tinted blurred glass cards, fixed `2%` opacity SVG `feTurbulence` film grain overlay in `RootLayout`, `100px` / `4rem` faint architectural grids).
- **Motion Curves & Timings (`src/app/globals.css:38–46`, `SmoothScroll.tsx`, `Button.tsx`, `Reveal.tsx`, `Faq.tsx`):**
  - CSS tokens: `--duration-instant: 120ms` (`ease-out`), `--duration-quick: 180ms` (`cubic-bezier(.2,.7,.3,1)`), `--duration-base: 420ms` (`cubic-bezier(.16,1,.3,1)`), `--duration-slow: 900ms` (`cubic-bezier(.16,1,.3,1)`).
  - Lenis: `duration: 1.2`, exponential easing `Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `touchMultiplier: 2`.
  - GSAP: `power3.out` (hero stagger & section reveals), `back.out(1.5 / 2 / 2.2)` (step cards, icon bubbles, road features), `scrub: 1` (all three `400vh` pinned timelines).
  - Framer Motion: 3D Rolodex `useScroll` + `useTransform` (`rotateX: [45, 0, 0, -45]`, `scale: [0.8, 1, 1, 0.8]`), magnetic `Button` spring (`stiffness: 150, damping: 15, mass: 0.1`, `0.2` pull factor), `Faq` `layout` accordion (`0.4s`, `[0.16, 1, 0.3, 1]`).
  - Accessibility: Global `useReducedMotion()` hook (`src/hooks/useReducedMotion.ts`) downgrades animations across `SmoothScroll`, `Hero`, `HowItWorks`, `TrustBar`, `ServicesShowcase`, `ServicesDetail`, `RoadJourney`, `Navbar`, `Button`, and `Reveal`.

### Apple-Grade Luxury Video Accent Palette (for Saif's Studio Rim Lighting on `#07080D`)

| Role                                           |      Hex      | Source File Path                                                                            | Video Usage Note for Saif                                                                                                                                                                    |
| :--------------------------------------------- | :-----------: | :------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Primary Rim Accent (Nexar Emerald)**         | **`#50C878`** | `src/app/globals.css:16` (`--color-accent`), `ContactExperience.tsx:100,119`                | Restrained `8%–14%` studio rim glow behind tilted device mockup — matches the live R3F scene's own key/rim light hue                                                                         |
| **Secondary Rim Accent (Deep Forest Emerald)** | **`#0B3D2E`** | `src/app/globals.css:17` (`--color-accent-2`), `Navbar.tsx:125`, `ServicesShowcase.tsx:161` | Deep emerald backdrop falloff / shadow tint so `#000000` device bezels lift cleanly off the `#07080D` Obsidian canvas _(optional micro-glint highlight: `#A8F060` from `HowItWorks.tsx:78`)_ |
| **Native Canvas Surface**                      | **`#000000`** | `src/app/globals.css:5` (`--color-bg`)                                                      | Pitch-black UI — apply a crisp `1px` emerald-white specular edge rim on the device frame so edges stay defined on dark obsidian                                                              |

### Brand Logo Source Inside Repo (for Raw Vault Export)

- **SVG Status:** **No `.svg` brand logo exists in the repo** (`public/truck/greybox.svg` is an unused truck wireframe placeholder). All 4 brand marks are high-resolution transparent PNGs:
  - `public/longForm-colored-logo.png` (`1,035.1 KB`) — emerald winged-truck emblem + full `NEXAR DISPATCH` lockup _(best master for Saif's edit or vector trace)_
  - `public/longForm-white-logo.png` (`187.8 KB`) — monochrome white full lockup (active in `Navbar.tsx:79` & `Footer.tsx:58`)
  - `public/shortForm-white-logo.png` (`44.7 KB`) — compact winged-truck mark (active in scrolled `Navbar.tsx:79`)
  - `public/shortForm-colored logo.png` (`773.3 KB`, note filename space) — compact emerald winged-truck mark
- **Export Target:** Copy `public/longForm-colored-logo.png` & `public/shortForm-white-logo.png` to `04-raw-60fps-captures/conversion-motion-lab/nexar-logo-*.png` (or vectorize to `nexar-logo.svg` if stroke-draw motion is needed).

---

## 6. Awais Local `60fps` Capture Plan & Screenshot Audit

### A. Local Startup & Demo-State Discovery

| Surface          | Dev Script (`package.json`) | Default URL / Port      | Key Routes to Capture     | Env / Mock Notes (No Secrets)                                                                                                                                                                                                                                                                                                                                                          |
| :--------------- | :-------------------------- | :---------------------- | :------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js 16.3 App | `npm run dev` (`next dev`)  | `http://localhost:3000` | `/`, `/contact`, `/about` | Zero DB/auth required; all sections, GSAP scenes, and the `/contact` R3F 3D Desk render cleanly out-of-the-box. Only clicking `SEND MESSAGE` uses client-side `NEXT_PUBLIC_EMAILJS_*` env vars (do not submit during capture; hover/type only). _(Note: `public/road-bg.png` is `7.7 MB` per `optimization-tasks.md` — let `/` finish initial load for 2s before starting recording.)_ |

### B. Existing Screenshot Audit (`public/assets/projects/conversion-motion-lab/`)

| File                        | Verified Dimensions & Size                      | Live Section Covered                                            |            Status             | Action & Notes                                                                                                                                                                                                                                                                                                |
| :-------------------------- | :---------------------------------------------- | :-------------------------------------------------------------- | :---------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `nexar-hero.webp`           | `1600×1000` (`1.6:1` exact `16:10`, `64.8 KB`)  | `/` — `Hero.tsx` + `Navbar.tsx`                                 |           **Keep**            | Crisp dark framing of red semi truck, outlined `DISPATCH SERVICES THAT MAXIMIZE YOUR REVENUE!`, pill nav, and emerald ambient glow.                                                                                                                                                                           |
| `nexar-highway.webp`        | `1600×1000` (`1.6:1` exact `16:10`, `65.4 KB`)  | `/` — `RoadJourney.tsx` (~85% scroll progress)                  |           **Keep**            | Cleanly showcases the rotated S-curve asphalt highway, moving top-down semi truck, and highlighted `Paid On Time, Every Time` timeline state.                                                                                                                                                                 |
| `nexar-workflow-tall.webp`  | `1390×2106` (`0.66:1` tall portrait, `86.6 KB`) | `/` — `HowItWorks.tsx` (4 steps + 2D truck + clipped `NEXAR`)   | **Keep (Fix Copy + Re-Slot)** | Accurate capture of `HowItWorks`, **but** (1) remove false `"detention recovery"` and `"R3F Contact Desk"` copy from its slide caption, and (2) keep this tall asset strictly in `storyChapters` (`isTallScroll: true`) while replacing slot 3 in the `16:10` showcase carousel with `nexar-contact-3d.webp`. |
| `nexar-contact-3d.webp`     | _Missing_ (`1600×1000`, `16:10`)                | `/contact` — `ContactPageSection.tsx` + `ContactExperience.tsx` |  **NEW GAP (High Priority)**  | Must capture to visually prove the R3F 3D Executive Contact Desk (`Computer_Desk.FBX` + emerald studio lighting) alongside `LET'S TALK BUSINESS` form.                                                                                                                                                        |
| `nexar-equipment-rail.webp` | _Missing_ (`1600×1000`, `16:10`)                | `/` — `ServicesDetail.tsx` or `ProcessStack.tsx`                |       **Optional Gap**        | Strong optional 4th slide showing sticky `Dry Van / Reefer / Flatbed` index + `$2.10–$2.65/mi` dark glass cards or 3D Rolodex tilt.                                                                                                                                                                           |

### C. Awais Raw `60fps` Clip List (`04-raw-60fps-captures/conversion-motion-lab/`)

> Record at `60fps` CFR, Incognito clean viewport, central `88%` safe zone (`6%` margin), Desktop `16:9` (`1920×1080` or `2560×1440` at `DPR=2`), Mobile `402×874` (`DPR=3`).

| Clip Filename                                     |   Orientation    | Route & Choreography                                                                                                                                                                                                                                  | Realistic Input Data                                                                                                                                     | Mapped Tier(s)                                |
| :------------------------------------------------ | :--------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------- |
| `nexar-01-hero-spotlight-desktop.mp4`             |  Desktop `16:9`  | `/` initial stagger reveal → slow diagonal cursor sweep across `DISPATCH SERVICES / THAT MAXIMIZE` triggering the radial emerald spotlight mask & grid illumination (`3–4s`)                                                                          | N/A                                                                                                                                                      | Tier 1A (B-roll)                              |
| `nexar-02-highway-motionpath-desktop.mp4`         |  Desktop `16:9`  | `/` smooth continuous wheel scroll through `RoadJourney.tsx` (`400vh`) from top bend through middle hairpin as the top-down truck auto-rotates and triggers `Smarter Load Matching` → `Always in the Loop` → `Paid On Time, Every Time` (`6–8s` raw)  | N/A                                                                                                                                                      | **Tier 2 (Signature Beat)**, Tier 1A, Tier 1B |
| `nexar-03-services-equipment-rolodex-desktop.mp4` |  Desktop `16:9`  | `/` smooth continuous scroll across `ServicesShowcase` (side-profile truck gliding left-to-right over horizontal service cards) → `ServicesDetail` (equipment card rail) → `ProcessStack` (3D `rotateX` Rolodex card flattening upright) (`6–8s` raw) | N/A                                                                                                                                                      | Tier 1A (Optional cutaway)                    |
| `nexar-04-contact-3d-desk-desktop.mp4`            |  Desktop `16:9`  | `/contact` smooth mouse drag orbiting the emerald-lit R3F 3D Executive Desk (`OrbitControls` damped sweep from left to right) + type realistic inquiry into form without submitting (`4–5s`)                                                          | Name: `Marcus Vance` · Email: `dispatch@vancefreight-demo.com` · Msg: `Operating 3 dry vans on Midwest-Southeast lanes, looking for dedicated dispatch.` | Tier 1A, Tier 2 (Optional alt beat)           |
| `nexar-05-mobile-highway-flow.mp4`                | Mobile `402×874` | `/` smooth vertical thumb scroll from `MobileHero` → `MobileHowItWorks` → `MobileRoadJourney` (vertical emerald progress fill + descending truck pin) → `MobileServicesDetail` (`5–6s`)                                                               | N/A                                                                                                                                                      | Tier 1A (iPhone mockup)                       |

### D. Best `1.2–1.5s` Signature Motion Beat for Group 5's Tier 2 Loop (`conversion-motion-lab-loop.mp4`)

- **Selected Beat (`1.3s`):** **`RoadJourney.tsx` Mid-Highway Hairpin Sweep (`ScrollTrigger` progress `0.35 → 0.65`)** from `nexar-02-highway-motionpath-desktop.mp4`.
- **Why This Beat Wins:** Within `1.3s`, viewers instantly read three high-craft signals without needing to read paragraph text: (1) a top-down semi truck smoothly steering and auto-rotating around an S-curve highway (`MotionPathPlugin`), (2) the vertical emerald `#50C878` timeline bar snapping onto `Always in the Loop` with a crisp glow ring, and (3) a pure `#000000` obsidian backdrop that hard-cuts effortlessly into Group 5's adjacent dark luxury montage beats (`DB10`, `Lotessa`, `Mr. Dentist`, `Saif Portfolio`).

---

## 7. Portfolio Tab Copy Draft (Zero Hallucinations)

### A. `ProjectDetailShowcase` Feature Group Draft (`conversion-motion-lab` → `featureGroups[nexar]`)

- **`id`:** `"nexar"`
- **`label`:** `"Nexar Dispatch"`
- **`subtitle`:** `"3× 400vh GSAP motion & R3F contact desk"`
- **Watermark:** `lineOne: "Nexar"` · `lineTwo: "Dispatch"`
- **Recommended `16:10` Slides (`slides[]`):**
  1. `nexar-hero.webp` — `[B2B Authority]` **"Obsidian Freight Operations Hero"** — `"Pitch-black + emerald #50C878 hero with cursor-masked headline spotlight and staggered GSAP reveal."`
  2. `nexar-highway.webp` — `[GSAP MotionPath]` **"400vh Highway MotionPath Sequence"** — `"Scroll-scrubbed top-down semi tracks a rotated 2882×1440 SVG highway synced to feature milestones."`
  3. `nexar-contact-3d.webp` _(capture NEW GAP)_ — `[R3F 3D Desk]` **"On-Demand WebGL Executive Contact Desk"** — `"Viewport-gated frameloop=\"demand\" R3F desk blending a vertex-merged FBX mesh with 5 procedural props."`
- **`storyChapters` Tall Scroll Slot (`isTallScroll: true`):**
  - Keep `nexar-workflow-tall.webp` with **corrected copy**:
    - `title`: `"Turning dry freight onboarding into a 400vh + 4-step visual journey"`
    - `body`: `"B2B trucking sites usually bury owner-operators in dense text. Nexar Dispatch pairs a 4-step carrier onboarding timeline (paperwork, first two free loads, dedicated VIP dispatch, and lane-rate tracking) with three 400vh GSAP ScrollTrigger sequences and an interactive R3F 3D Contact Desk on /contact."`

### B. Verified Engineering Bullets (Portfolio / LinkedIn / Resume — Past Tense)

1. **Choreographed three `400vh` GSAP `ScrollTrigger` sequences in Next.js 16.3 & React 19** — including a top-down `MotionPathPlugin` S-curve highway counter-pan, a horizontal truck-and-card service rail, and a sticky 5-equipment rate showcase — slaving `Lenis` into `gsap.ticker` (`lagSmoothing(0)`) alongside a Framer Motion 3D `rotateX` Rolodex and global `useReducedMotion` fallbacks.
2. **Engineered a zero-idle-GPU React Three Fiber (`/contact`) 3D Executive Desk** combining a vertex-merged `.FBX` desk (`BufferGeometryUtils.mergeVertices`) with 5 procedural PBR workstation props under emerald studio lighting — isolated via `next/dynamic` (`ssr: false`), `250px` `IntersectionObserver` gating, `frameloop="demand"` + `<BakeShadows />`, WebGL disposal cleanup, and a slow-network Lite Mode fallback.
3. **Architected a dual-tree desktop/mobile Next.js App Router storefront (`67` code files, `6,830` LOC)** with `next/dynamic` below-the-fold chunking, bespoke mobile vertical scroll choreography (`MobileRoadJourney`, RAF-throttled `StickyMobileCta`), and serverless client-side `@emailjs/browser` lead delivery with `sonner` feedback (`[NEEDS AWAIS METRIC]` for carrier lead conversion / Lighthouse field scores).

### C. Open `[NEEDS AWAIS METRIC]` & Verification Checklist

- [ ] **Confirm Live Production URL:** Verify `https://www.nexardispatch.com` is live and resolves to this Next.js 16.3 build (`src/app/layout.tsx` omits `metadataBase`).
- [ ] **Verify Hardcoded Marketing Stats:** Confirm whether `"500+ Active Drivers"`, `"4.9 Rating"`, and `"98% Satisfaction"` in `TrustBar.tsx:10–14` are real client KPIs or placeholder marketing copy before quoting them anywhere externally.
- [ ] **Capture Missing `16:10` Screenshot (`nexar-contact-3d.webp`):** Record `/contact` desktop `1600×1000` showing the R3F 3D Desk + form so every R3F claim in `portfolio-data.ts` has visual proof.
- [ ] **Optional Business Outcome Metric:** Supply any verified carrier lead-conversion lift, page-load Lighthouse score, or weekly dispatch onboarding metric if available; otherwise keep copy strictly architectural.
