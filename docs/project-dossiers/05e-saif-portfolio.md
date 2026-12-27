# Project Dossier — Saif's Video Editor Portfolio (`saif-portflio`) — 5th Showcase Tab for `conversion-motion-lab`

> **Audit Scope & Governance:**
>
> - **Portfolio Placement:** Brand-new **5th Showcase Tab (`id: "saif"`)** inside Group 5 (`conversion-motion-lab` — expanding the anthology from **4** to **5** shipped commercial & editorial builds).
> - **External Repository Audited (Strictly Read-Only):** `C:\Users\Prime\OneDrive\Documents\Office\Personal Projects\saif-portflio` (note exact local folder spelling: `saif-portflio`; remote repository slug: `saif-portfolio`).
> - **NDA / GitHub Classification:** **PUBLIC ALLOWED.** Sanitized public remote verified via `git remote -v`: `https://github.com/MuhammmadAwais/saif-portfolio`.
> - **Zero Hallucinations / Zero Secrets / Zero PII:** Every dependency version, route, symbol, hex token, and LOC count below is verified directly from source files. Unverified business outcomes are marked **`[NEEDS AWAIS METRIC]`**. No `.env*`, tokens, GA IDs, private Blob host IDs, or private personal contact details are quoted.

---

## 1. Executive Snapshot & Verified Telemetry

### Canonical Showcase Metadata (Sub-Build #5 of `conversion-motion-lab`)

| Field                                       | Verified Value                                                               | Source Citation / Rule                                                          |
| :------------------------------------------ | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| **Parent Portfolio Project**                | `conversion-motion-lab` (_Conversion & Motion Lab — Selected Client Builds_) | `src/config/portfolio-data.ts` (L2050–L2605)                                    |
| **5th Tab `id` / `surfaceId`**              | `saif`                                                                       | New tab alongside `db10`, `nexar`, `lotessa`, `mrdentist`                       |
| **Client / Build Name**                     | Saif Latif — Video Editor & DaVinci Resolve Portfolio                        | `app/layout.tsx` (`metadata.title`, JSON-LD `Person`)                           |
| **Role**                                    | Lead Frontend, Motion & 3D Engineer (Client Commission)                      | Freelance client build for video editor Muhammad Saif Latif                     |
| **Year / Git Timeline**                     | `2026` (`2026-07-26` → `2026-09-05`, `30` commits on `main`)                 | `git log --reverse` / `git rev-list --count HEAD`                               |
| **Live URL**                                | `https://saiflatif.me/`                                                      | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/work/[slug]/page.tsx` |
| **Public GitHub URL**                       | `https://github.com/MuhammmadAwais/saif-portfolio`                           | `git remote -v` (sanitized HTTPS remote, public allowed)                        |
| **Video Tier Scope**                        | `Tier 1A + Tier 1B + Tier 2` (Beat #5 in `conversion-motion-lab-loop.mp4`)   | Non-Tier-3 anthology build                                                      |
| **Tab Watermark (`ProjectDetailShowcase`)** | `lineOne`: `"Cinema"` · `lineTwo`: `"Cut"`                                   | 2-line staggered `Instrument Serif` watermark                                   |

### Verified Dependencies & Exact Versions (`package.json`)

| Layer                           | Verified Packages & Versions                                                                                                                              |
| :------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework & Runtime**         | `next@^16.2.12`, `react@19.2.4`, `react-dom@19.2.4`, `typescript@^5`, `@types/node@^20`                                                                   |
| **Styling**                     | `tailwindcss@^4`, `@tailwindcss/postcss@^4`, custom `Agrandir` `.otf` + `next/font/google` `Inter`                                                        |
| **Motion & Micro-Interactions** | `gsap@^3.15.0` (`ScrollTrigger`), `framer-motion@^12.42.2`, `lottie-react@^2.4.1`                                                                         |
| **3D / WebGL**                  | `three@^0.185.1`, `@react-three/fiber@^9.6.1`, `@react-three/drei@^10.7.7`, `@types/three@^0.185.1`                                                       |
| **Media, Forms & Telemetry**    | `@vercel/blob@^2.6.1` (Edge private stream proxy), `@emailjs/browser@^4.4.1`, `sonner@^2.0.7`, `@vercel/analytics@^2.0.1`, `@next/third-parties@^16.2.12` |
| **Linting**                     | `eslint@^10.8.0`, `@eslint/js@^10.0.1`, `@eslint/eslintrc@^3.3.6`, `eslint-config-next@^0.2.4`                                                            |

### Verified Codebase Telemetry (Read-Only PowerShell Audit)

> Excluded from source counts: `node_modules/`, `.next/`, `.git/`, `package-lock.json`, legacy static `reference/` files, `.glb` 3D mesh, SVGs/raster media, and local Lighthouse audit snapshot JSON (`localhost_3000-20260805T131123.json`).

| Directory                 | Source Files | Total Lines (Raw) | Non-Empty LOC | Key Contents                                                                                                                                          |
| :------------------------ | :----------: | :---------------: | :-----------: | :---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/`                    |     `11`     |      `2,735`      |    `2,435`    | App Router routes, `layout.tsx`, `globals.css` (`1,783` lines), Edge `/api/video`, `robots.ts`, `sitemap.ts`                                          |
| `components/`             |     `15`     |      `3,303`      |    `3,067`    | `Hero`, `About`, `Services`, `Work`, `FAQ`, `Contact`, `Navbar`, `BottomNav`, `Preloader`, `ScrollReveal`, `CaseStudyView`, `contact-page/*` (3D R3F) |
| `data/`                   |     `1`      |       `171`       |     `168`     | `data/caseStudies.ts` (`4` case studies + `17` slug aliases + `getCaseStudyBySlug`)                                                                   |
| `hooks/`                  |     `1`      |       `68`        |     `59`      | `hooks/useServiceHover.ts` (GSAP focus-dimming list hover physics)                                                                                    |
| **Total Core App Source** |   **`28`**   |    **`6,277`**    |  **`5,729`**  | **`27` TS/TSX modules (`4,494` raw / `4,170` non-empty LOC) + `1` CSS (`1,783` lines)**                                                               |

### Verified Routes & Section Architecture

- **Primary User-Facing Routes (`3` route patterns, `6` statically addressable pages):**
  1. `/` (`app/page.tsx`) — 6-section editorial landing page: `Hero` → `About` (with inline auto-playing 16:9 showreel) → `Services` (`01`–`06` interactive typographic list) → `Work` (4 video case-study cards) → `FAQ` (sticky DaVinci studio card + 3 categorized accordion groups, 7 questions) → `Contact` (click-to-copy email + glassmorphism CTA + social links). Below-the-fold sections (`Services`, `Work`, `FAQ`, `Contact`) are code-split via `next/dynamic(..., { ssr: true })`.
  2. `/work/[slug]` (`app/work/[slug]/page.tsx` + `not-found.tsx`) — Statically generated via `generateStaticParams()` for `4` case studies (`showreel`, `premium-real-estate-tour`, `cinematic-color-grading`, `cinematic-wedding-teaser`) with `17` legacy/semantic slug aliases resolved in `data/caseStudies.ts::getCaseStudyBySlug`.
  3. `/contact` (`app/contact/page.tsx`) — Split EmailJS project inquiry form + interactive Three.js / React Three Fiber 3D studio workstation (`ContactExperience` + `Computer.tsx` rendering `public/models/computer-optimized-transformed.glb`).
- **Redirect Routes (`2`):** `/case-study/[slug]` (`app/case-study/[slug]/page.tsx`) and `/projects/[slug]` (`app/projects/[slug]/page.tsx`) → server `redirect('/work/${slug}')`.
- **Edge API Route (`1`):** `GET /api/video` (`app/api/video/route.ts`, `export const runtime = "edge"`) — private Vercel Blob streaming proxy (`Accept-Ranges: bytes`, `Cache-Control: public, max-age=31536000, immutable`).
- **SEO & AI Discovery Routes (`2`):** `/robots.txt` (`app/robots.ts` explicitly allowing search + AI retrieval crawlers) and `/sitemap.xml` (`app/sitemap.ts` dynamically enumerating `/`, `/contact`, and all 4 `/work/[slug]` routes with thumbnail image metadata), backed by **7 Schema.org JSON-LD blocks** (`Person`, `ProfessionalService`, `WebSite`, `BreadcrumbList`, `FAQPage`, `VideoObject`, `ContactPage`).
- **Committed Local Lighthouse Snapshot (`localhost_3000-20260805T131123.json`, Lighthouse `13.4.0`):** `SEO: 100`, `Best Practices: 100`, `Accessibility: 92`, `Performance: 79` (captured locally on `localhost:3000` dev/local build prior to final Sept 2026 commit `e943307`; live production Lighthouse score `[NEEDS AWAIS METRIC]`).

---

## 2. Baseline Gap Analysis (New 5th Build Inside `conversion-motion-lab`)

Cross-checking `src/config/portfolio-data.ts` (L2050–L2605) and `public/assets/projects/conversion-motion-lab/` confirms that **Saif's Portfolio is completely absent** from the current 4-build anthology:

| Schema Field in `portfolio-data.ts`                                          | Current State (4 Builds)                                                                                                                                                 | Required Addition / Update for 5th Build (`saif`)                                                                                                                                                                                              |
| :--------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`tagline`, `summary`, `narrative.heroItalic`, `narrative.sidebarSummary`** | Hardcoded to `"four industries"`, `"four shipped builds"`, and lists only `DB10`, `Nexar Dispatch`, `Lotessa`, `Mr. Dentist`.                                            | Update counts from `4` → `5` (`"five industries"`, `"five shipped builds"`) and add **Saif Latif** (video editor portfolio with Edge Blob streaming + R3F 3D desk).                                                                            |
| **`narrative.stats[0]` & `caseStudy.metrics[0]`**                            | `value: "4"` (`Shipped Client Builds`) / `value: "4 Industries"`.                                                                                                        | Update to `value: "5"` (`Shipped Client Builds`) and `value: "5 Industries"`.                                                                                                                                                                  |
| **`stack[]` (8 labels)**                                                     | Lists `React 19`, `Next.js`, `GSAP ScrollTrigger`, `GSAP MotionPath`, `Lenis Ticker Sync`, `Framer Motion`, `Supabase Telemetry`, `Tailwind CSS v4`.                     | All core UI/motion tech already matches; optionally mention `Vercel Blob Edge` / `R3F` in Saif's spec row and highlights (keep top-level `stack[]` crisp at 8 labels).                                                                         |
| **`files[]` (Finder folder)**                                                | Contains `TLDR.txt` (describes 4 sites), `DB10-Editorial.webp`, `Nexar-Dispatch.webp`, `Lotessa-Healthtech.webp`, and `Full case study`. Zero mention or asset for Saif. | Update `TLDR.txt` to 5 builds, add `Saif-Portfolio.webp` (`fileType: "img"`), and include Saif's public GitHub URL (`https://github.com/MuhammmadAwais/saif-portfolio`) + live URL (`https://saiflatif.me/`) in `TLDR.txt` / case study links. |
| **`caseStudy.featureGroups[]`**                                              | 4 tabs: `db10`, `nexar`, `lotessa`, `mrdentist`.                                                                                                                         | Append **5th tab `id: "saif"`** with 3 `NEW GAP` `16:10` slides (`saif-hero.webp`, `saif-showreel.webp`, `saif-case-study.webp`).                                                                                                              |
| **`caseStudy.surfaces[]`**                                                   | 4 items (`db10`, `nexar`, `lotessa`, `mrdentist`).                                                                                                                       | Append **5th surface `id: "saif"`** (`Saif Latif (Video Editorial)`).                                                                                                                                                                          |
| **`caseStudy.specTable[]`**                                                  | 4 rows (1 per build).                                                                                                                                                    | Append **5th row** (`Saif Portfolio (Video UX)`) — note for `content-06`: verify `CaseStudyReader` specTable gracefully renders 5 rows (no hardcoded 4-row slice).                                                                             |
| **`caseStudy.gallerySlides[]` & `storyChapters[]`**                          | 10 slides + 4 story chapters (`lab-s1`–`lab-s10`, `lab-c1`–`lab-c4`).                                                                                                    | Append 3 slides (`lab-s11`–`lab-s13`, `surfaceId: "saif"`) + 5th story chapter (`lab-c5`).                                                                                                                                                     |
| **`caseStudy.highlights[]` & `narrative.results[]`**                         | 3 highlights + 4 results covering only the original 4 builds.                                                                                                            | Add Saif's Edge private-Blob showreel streaming + Viewport-gated R3F 3D desk highlight/bullet.                                                                                                                                                 |
| **Screenshot Assets (`public/assets/projects/conversion-motion-lab/`)**      | `10` `.webp` files exist (`db10-*` ×3, `nexar-*` ×3, `lotessa-*` ×2, `mrdentist-*` ×2); **`0` exist for Saif**.                                                          | Capture **`3` `NEW GAP` `16:10` `.webp` screenshots** (`saif-hero.webp`, `saif-showreel.webp`, `saif-case-study.webp`).                                                                                                                        |

---

## 3. System Architecture & Concise Mermaid Diagram

```mermaid
flowchart LR
    A["App Router Pages - Next.js 16 + React 19"] -->|"SSR + next/dynamic Split"| B["Motion & Interactive UI Layer"]
    A -->|"generateStaticParams + 17 Aliases"| C["Case Study Cinema - /work/slug"]
    A -->|"IntersectionObserver + Lite Mode"| D["3D Studio Desk - /contact R3F"]

    B -->|"GSAP 3.15 + Framer + Lottie"| E["Hero / Services / Work / FAQ"]
    B -->|"Visibility + IO Autoplay"| F["Inline 16:9 Showreel - About.tsx"]

    F -->|"GET /api/video?pathname=..."| G["Edge Video Proxy - runtime edge"]
    C -->|"Range Stream + Custom HUD"| G
    G -->|"Private Blob Read"| H["Vercel Blob Storage - MP4 Masters"]

    D -->|"useGLTF + WebGLCleaner"| I["Optimized GLB Mesh + OrbitControls"]
    D -->|"emailjs.sendForm + Sonner"| J["EmailJS Lead Delivery"]

    A -->|"7 JSON-LD Schemas + AI Robots"| K["SEO & Analytics - GA + Vercel"]
```

### Architecture Layer Summary (For Saif's Build)

- **SSR + Code-Split Entry (`app/layout.tsx`, `app/page.tsx`):** Fixed mesh-grain backdrop (`next/image` `priority`), `Inter` Google Font + self-hosted `Agrandir` display type, eager SSR for `Hero` + `About`, and `next/dynamic(..., { ssr: true })` splitting for `Services`, `Work`, `FAQ`, and `Contact`.
- **Edge Media Delivery (`app/api/video/route.ts`):** Zero local `.mp4` files in Git; all 4 compressed masters stream through an Edge Runtime route calling `@vercel/blob` `get(pathname, { access: "private" })` with 1-year immutable caching and `Accept-Ranges: bytes` seeking.
- **Progressive 3D & Forms (`components/contact-page/*`):** Dynamic client-only Three.js/R3F canvas gated by `IntersectionObserver` (`250px` rootMargin) + `navigator.connection` mobile Lite Mode + deterministic `WebGLCleaner` GPU disposal on unmount, paired with `@emailjs/browser` + `sonner` toast feedback.
- **Entity SEO & AI Crawlability (`app/robots.ts`, `app/sitemap.ts`, `app/layout.tsx`, `app/page.tsx`, `app/work/[slug]/page.tsx`, `app/contact/page.tsx`):** Full Schema.org entity graph (`Person`, `ProfessionalService`, `WebSite`, `VideoObject`, `FAQPage`, `ContactPage`, `BreadcrumbList`) and explicit allow rules for search + LLM crawlers.

---

## 4. Code-Backed Hard Problems → Solutions

### Hard Problem 1 — Private-Bucket Video Streaming, Browser Autoplay Compliance & Zero-Waste Showreel Lifecycle

- **Problem:** Hosting multi-megabyte compressed showreel and case-study MP4s directly inside `public/` bloats deployments and exposes raw assets to hotlinking, while autoplaying an inline 16:9 homepage showreel alongside 4 dedicated case-study video players drains battery/GPU off-screen and frequently stalls under strict browser autoplay policies.
- **Code-Backed Solution:** Stripped all local MP4 files from the repository (commit `d68baa8`) and implemented a zero-cold-start **Edge Runtime video proxy** (`app/api/video/route.ts::GET`, `runtime = "edge"`) using `@vercel/blob`'s `get(pathname, { access: "private" })`, returning the readable stream with `Accept-Ranges: bytes`, `Cache-Control: public, max-age=31536000, immutable`, and `X-Content-Type-Options: nosniff`. On the homepage (`components/About.tsx`), the inline showreel explicitly sets `video.muted = true` and `video.defaultMuted = true` to satisfy browser autoplay rules, hooks `loadedmetadata` and `canplay`, tracks manual pause intent via `isManuallyPausedRef` (so returning to the tab never overrides a user's pause), pauses on `document.hidden` (`visibilitychange`), and suspends decoding off-screen via `IntersectionObserver` (`rootMargin: "300px"`). On `/work/[slug]`, `components/case-study/CaseStudyView.tsx` replaces clunky native chrome with a custom glassmorphic scrubbing bar (`handleSeekClick`), auto-hiding HUD (`triggerControlsVisibility`), fullscreen toggle (`toggleFullscreen`), and an ended-state high-res thumbnail + replay CTA overlay (`handleReplay`).
- **Source Proof:** `app/api/video/route.ts::GET`, `components/About.tsx::togglePlayPause`, `components/About.tsx::handleKeyDown`, `components/case-study/CaseStudyView.tsx::handleSeekClick`, `components/case-study/CaseStudyView.tsx::handleReplay`, `components/case-study/CaseStudyView.tsx::toggleFullscreen`, `data/caseStudies.ts::CASE_STUDIES`.
- **Verified Outcome:** Deterministic seekable video delivery across all 4 case studies + inline showreel with zero local MP4 bundle weight and automatic off-screen / background-tab GPU suspension; client inquiry conversion lift `[NEEDS AWAIS METRIC]`.

### Hard Problem 2 — Progressive Three.js Workstation Loading, Mobile Bandwidth Gating & Explicit WebGL Memory Cleanup

- **Problem:** Embedding an interactive Three.js GLB workstation (`public/models/computer-optimized-transformed.glb`) on `/contact` risks inflating the main bundle, freezing slow mobile connections (`2g`/`3g` or Data Saver), and leaking GPU geometries/materials across Next.js client-side route transitions.
- **Code-Backed Solution:** Isolated the 3D scene via `next/dynamic(() => import("./ContactExperience"), { ssr: false })` and deferred mounting until the container enters a `250px` `IntersectionObserver` buffer (`components/contact-page/ContactPageSection.tsx`). Inside `components/contact-page/ContactExperience.tsx`, device and network detection inspects `window.innerWidth < 768` plus `navigator.connection` (`effectiveType` in `["slow-2g", "2g", "3g"]` or `saveData === true`) to render an instant **"Fast-Load Lite Mode"** card with an opt-in `"Load 3D Desk Anyway"` button. When WebGL mounts, `dpr` scales adaptively (`[1, 1.5]` mobile vs `[1, 2]` desktop) with `powerPreference` throttling, `Computer` (`components/contact-page/Computer.tsx`) is wrapped in `React.memo`, and an unmount guard (`WebGLCleaner`) traverses the Three.js scene graph to call `.dispose()` on every geometry, material (single or array), and `gl` renderer context.
- **Source Proof:** `components/contact-page/ContactPageSection.tsx::ContactPageSection`, `components/contact-page/ContactExperience.tsx::WebGLCleaner`, `components/contact-page/ContactExperience.tsx::ContactExperience`, `components/contact-page/Computer.tsx::Computer`.
- **Verified Outcome:** Zero Three.js bytes on `/` or `/work/[slug]`, automatic slow-connection mobile fallback, and deterministic GPU memory release on route unmount.

### Hard Problem 3 — Extension-Proof React 19 Hydration & Zero-Flash GSAP ScrollTrigger Choreography

- **Problem:** Running GSAP `ScrollTrigger` clip-path wipes, cursor-magnetic floating 3D elements, and 3D-tilting bento cards in Next.js 16 + React 19 triggers fatal client hydration mismatches whenever browser extensions (Bitdefender `bis_skin_checked`, image-overlay detectors) inject child `<div>` nodes inside positioned image containers — where `suppressHydrationWarning` cannot silence child-element diffs — and causes 1-frame unstyled flashes prior to GSAP mount.
- **Code-Backed Solution:** Introduced a targeted `hasMounted` client-mount boundary around extension-sensitive media wrappers (`components/Hero.tsx`, `components/Work.tsx`, `components/FAQ.tsx`) while keeping all SEO-critical `<h1>`/`<h2>` headings, semantic copy, and priority image preloads fully SSR'd. Matched SSR/initial inline styles (`opacity: 0`, `clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)"`) directly to GSAP's `fromTo()` start state to prevent visual popping. Scoped all timelines inside `gsap.context(..., ref)` with `ctx.revert()` cleanup, `gsap.config({ force3D: true })`, `clearProps: "all"` on scroll-triggered reveals, and centralized `Services` spotlight-dimming physics inside `hooks/useServiceHover.ts::useServiceHover` (`x: 20` active row, `opacity: 0.2` inactive siblings, `overwrite: "auto"`).
- **Source Proof:** `components/Hero.tsx::Hero`, `components/Work.tsx::Work`, `components/Work.tsx::handleMouseMove`, `components/FAQ.tsx::FAQ`, `components/case-study/CaseStudyView.tsx::handleCardMouseMove`, `hooks/useServiceHover.ts::useServiceHover`, `next.config.js` (`experimental.optimizePackageImports`).
- **Verified Outcome:** Zero hydration crashes under third-party DOM-mutating extensions, GPU-composited magnetic hover/tilt interactions (`force3D: true`, `transformPerspective: 1200`), and clean ScrollTrigger teardown across route changes.

---

## 5. UI/UX, Motion Tokens & Luxury Video Palette

### Typography System (Code-Verified)

| Role                                | Font Family & Weights                                                                                                                                              | Exact Source Path                                                                                                |
| :---------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| **Display & Headings**              | **`Agrandir`** (`100` ThinItalic, `300` GrandLight/WideLight, `400` Regular/Narrow/Tight, `700` TextBold, `900` GrandHeavy & WideBlackItalic — self-hosted `.otf`) | `reference/css/portfolio-rk.webflow.5dc738e00.min.css` (`@font-face`) + `public/images/60c12fcf*_agrandir-*.otf` |
| **Editorial Body & UI**             | **`Inter`** (`--font-sans`, `subsets: ["latin"]`, `display: "swap"`)                                                                                               | `app/layout.tsx` (`next/font/google`) + `app/globals.css`                                                        |
| **Metadata, Counters & Player HUD** | System Monospace (`ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace`)                                                                           | `components/Services.tsx`, `components/About.tsx`, `components/case-study/CaseStudyView.tsx`, `app/globals.css`  |

### Motion Curves & Interaction Timings (Code-Verified)

- **Signature Editorial Ease:** `cubic-bezier(0.16, 1, 0.3, 1)` (used across `components/ScrollReveal.tsx` `0.8s`, `app/globals.css` CTA underlines, editorial `+` corner mark `rotate(90deg)`, vertical focal bar growth `0.45s`, and FAQ card transitions).
- **Hero Staggered Clip-Path Reveal (`components/Hero.tsx`):** Per-character `y: "115%" → "0%"` + `clipPath` unmask over `0.95s` (`power4.out`, `stagger: 0.03s`, `delay: 0.15s`), paired with 3 floating metallic 3D shapes (`1.1s power3.out`, `blur(6px) → 0`, `scrub: 0.5` scroll parallax, `350px` cursor magnetic repulsion up to `28px` / `±12°`).
- **Services Spotlight List (`hooks/useServiceHover.ts`):** Hovered row translates `x: 20px` while non-hovered siblings dim to `opacity: 0.2` (`0.35s power2.out`, `force3D: true`, animated `4px` black underline `0.5s ease-out`).
- **Work Cards & Case Study 3D Bento (`components/Work.tsx`, `components/case-study/CaseStudyView.tsx`):** Clip-path reveal (`1.1s power4.out`) + inner image de-zoom (`scale: 1.15 → 1`, `1.3s power3.out`); pointer magnetic tilt (`±7.5°` `rotateX`/`rotateY`, `transformPerspective: 1200`, `scale: 1.015`, inner `.card-glow` `0.15×` parallax over `0.35s power2.out`).
- **FAQ Accordion (`components/FAQ.tsx`):** GSAP open `0.48s power3.out`, close `0.32s power3.in`, `+` icon rotating `45deg`.
- **Preloader & Nav Micro-Icons (`components/Preloader.tsx`, `Navbar.tsx`, `BottomNav.tsx`):** Dynamic `lottie-react` (`ssr: false`) on `#121212` preloader backdrop with `2000ms` completion failsafe.

### Luxury Video Rim-Lighting Palette (For Saif's Edit on `#07080D` Obsidian Canvas)

> **Visual Contrast Context:** Unlike purely dark portfolios, Saif's site layers stark **`#000000` brutalist Agrandir typography** over a **fixed iridescent pastel mesh-grid grain canvas** (`public/images/60c4796ac9ed75badcfb3f2f_group-204.png` — soft lavender-indigo, blush rose, and mint) juxtaposed against **pure `#000000` / `#121212` cinema video players & Three.js dark studio stage**. On `#07080D` Deep Obsidian, the two native accents below give Saif restrained Apple-grade studio rim-lighting without clashing with the pastel mesh texture:

| Role                                         |                                               Hex                                                | Verified Source in Repo                                                                                                                                     | Studio Rim-Lighting Usage Note for Saif                                                                                                   |
| :------------------------------------------- | :----------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------- |
| **Primary Rim Accent — Editorial Indigo**    |                                          **`#6366F1`**                                           | `components/FAQ.tsx` (`FAQ_GROUPS[0].accent`), `app/globals.css` (`.faq-cta-block::before` indigo wash) & iridescent mesh backdrop (`group-204.png`)        | Subtle `9%–14%` cool indigo studio backdrop glow behind the angled browser mockup on `#07080D`, echoing the site's atmospheric mesh grid. |
| **Secondary Rim Accent — Studio Amber Gold** |                              **`#F59E0B`** _(highlight `#FBBF24`)_                               | `components/FAQ.tsx` (`FAQ_GROUPS[2].accent`), `components/case-study/CaseStudyView.tsx` (`amber-400` player scrubber, unmute icon, replay hover, ROI glow) | Crisp warm editorial rim highlight for timeline playhead callouts, cursor spotlight ring, or beat-cut flash into the dark video player.   |
| **Supporting Native Tokens (Context)**       | `#10B981` / `#34D399` (DaVinci Resolve live dot) · `#121212` / `#000000` (Cinema surfaces & ink) | `components/FAQ.tsx`, `app/globals.css` (`.faq-badge-dot`), `CaseStudyView.tsx`, `ContactExperience.tsx`                                                    | Use `#34D399` only if echoing the tiny DaVinci Resolve live indicator; keep the primary studio light dual-tone (`#6366F1` + `#F59E0B`).   |

### Brand Logo / Monogram Source Inside Repo

- **Primary Horizontal Wordmark (`SAIF°`):** `public/images/logo.png` (`2049×466` high-res monochrome black geometric stencil PNG; rendered in `components/Navbar.tsx`).
- **Square Monogram (`S` stencil mark):** `public/images/tab-logo.png` (also `app/icon.png` `192×192` and `app/favicon.png` `48×48`).
- **Vector Note:** No `.svg` brand wordmark exists inside the repo (`public/images/vector.svg` is strictly a `40×31` black right-arrow UI icon).
- **Raw Vault Export Target:** Copy `public/images/logo.png` → `04-raw-60fps-captures/conversion-motion-lab/saif-logo.png` (optional 1-click trace to `saif-logo.svg` in Illustrator/Figma since it is clean flat black stencil geometry).

---

## 6. Awais Local `60fps` Capture Plan & `NEW GAP` Screenshot Spec

### A. Local Startup & Capture Environment Notes (Read-Only From Repo Config)

| Field                                          | Verified Configuration                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| :--------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Repo Local Path**                            | `C:\Users\Prime\OneDrive\Documents\Office\Personal Projects\saif-portflio`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Dev Script (`package.json`)**                | `npm run dev` (`next dev`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Default Local Port**                         | `http://localhost:3000`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Production Live URL**                        | `https://saiflatif.me/`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Key Capture Routes**                         | `/` (Hero, `#section-about-me`, `#section-services`, `#section-work`, `#section-faq`, `#section-contact`), `/work/showreel`, `/contact`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **Local Auth / Env Dependencies (NO Secrets)** | 1) **Video playback (`/api/video`)** fetches private `@vercel/blob` streams and requires the local Blob read/write token in `.env.local` to stream locally. **Recommendation:** Capture directly against live **`https://saiflatif.me/`** (or confirm local `.env.local` has the Blob token active) so all 4 Edge-cached MP4s stream smoothly at 60fps.<br/>2) **Contact form (`/contact`)** reads `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` — type realistic brief text for video capture without submitting.<br/>3) **Preloader:** `Preloader.tsx` plays a dark `#121212` Lottie intro for `~2s` on first load; wait `2.5s` for full hero reveal settle before snapping `saif-hero.webp`. |

### B. `NEW GAP` `16:10` WebP Screenshot Specification (`public/assets/projects/conversion-motion-lab/`)

> **Current Inventory for Saif:** `0` existing `.webp` files (`10` exist for DB10, Nexar, Lotessa, and Mr. Dentist). Awais must capture the **`3` `NEW GAP`** `16:10` screenshots below (Incognito desktop viewport `1600×1000` at `DPR=2`, zero browser UI/extensions):

| Target Filename            |    Status     | Exact Route & Scroll / Interaction State                                                                                                                                                                                                                                                                                                                                     | Caption & Usage Target                                                                                                                                                       |
| :------------------------- | :-----------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`saif-hero.webp`**       | **`NEW GAP`** | `/` at `scrollY = 0` (`~2.5s` after page load once `Preloader` finishes and GSAP `.hero-char` reveal settles). Capture full `SAIF°` logo bar, giant staggered `WHERE / RAW CLIPS / BECOMES / CINEMATICS` display headline, all 3 floating 3D metallic shapes over the iridescent mesh-grain canvas, and floating bottom-right nav.                                           | **Slide 1 (`featureGroups[4].slides[0]` & Finder `Saif-Portfolio.webp`):** Staggered `Agrandir` hero typography with GSAP clip-path reveals and magnetic 3D floating shapes. |
| **`saif-showreel.webp`**   | **`NEW GAP`** | `/#section-about-me` scrolled cleanly to center the 2-column About + Inline Showreel grid (`~1050px` scroll). Pause/capture on a vibrant cinematic color-graded showreel frame (not a black transition frame) with `"Hi, I'm Saif Latif."` editorial copy on the left and the `16:9` player (`Unmute` + `Click to Stop` glass badges) on the right.                          | **Slide 2 (`featureGroups[4].slides[1]`):** Edge-proxied private Vercel Blob inline showreel with `IntersectionObserver` + tab-visibility playback lifecycle.                |
| **`saif-case-study.webp`** | **`NEW GAP`** | `/work/showreel` scrolled slightly (`~140px`) so the bold `HIGH-VELOCITY POST-PRODUCTION REEL` heading, Role / DaVinci Resolve 21 / Duration pills, and `16:9` cinema player are framed cleanly. **Click video once to pause on a strong frame** so the dark glassmorphic scrubber/controls HUD (`bg-black/75 backdrop-blur-2xl`) stays visible at the bottom of the player! | **Slide 3 (`featureGroups[4].slides[2]`):** Dedicated case-study cinema player with custom glassmorphic scrubbing controls and 3D-tilting bento breakdowns.                  |

_(Optional bonus capture if Awais wants a 4th visual for social/gallery use: `saif-contact-3d.webp` at `/contact` showing the transparent editorial inquiry form alongside the Three.js dark studio workstation.)_

### C. Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/conversion-motion-lab/`)

> Frame inside the central `88%` safe zone (`6%` margin), `60fps` CFR, Desktop `16:9` (`1920×1080` or `2560×1440`, `DPR=2`), Mobile `402×874` (`DPR=3`), realistic English copy only.

| Clip Filename                                |   Orientation    | Exact Route & Choreography                                                                                                                                                                                                                                                                                                                                                | Realistic Inputs to Type                                                                                                                                    | Mapped Video Tier(s)                                 |
| :------------------------------------------- | :--------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------- |
| **`saif-01-hero-reel-desktop.mp4`**          |  Desktop `16:9`  | Hard reload `/` → capture dark `#121212` Lottie preloader wipe into GSAP `WHERE RAW CLIPS BECOMES CINEMATICS` clip-path reveal (`2.5s`) → smooth circular cursor weave across the 3 floating metallic shapes (shows magnetic repulsion) → smooth continuous scroll down to `#section-about-me` as the inline 16:9 showreel auto-plays cleanly (`4s`).                     | N/A                                                                                                                                                         | `Tier 1A`, `Tier 1B`, **`Tier 2` (Primary Beat #5)** |
| **`saif-02-services-work-case-desktop.mp4`** |  Desktop `16:9`  | Hover steadily down `#section-services` (`01`→`05`, showing `opacity: 0.2` sibling dimming + `20px` horizontal slide) → scroll into `#section-work` (clip-path card reveal + magnetic hover tilt on _Showreel_) → click into `/work/showreel` → pause/scrub custom glassmorphic player HUD → scroll and hover across the 3D-tilting Challenge/Solution glass bento cards. | N/A                                                                                                                                                         | `Tier 1A`, `Tier 2` (Alt Beat)                       |
| **`saif-03-contact-3d-desktop.mp4`**         |  Desktop `16:9`  | Open `/contact` → smoothly orbit-drag the Three.js `Computer` studio workstation (`OrbitControls` damping) → type realistic brief fields without submitting.                                                                                                                                                                                                              | Name: `"Marcus Vance"` · Email: `"marcus@vancecreative.co"` · Message: `"60s architectural launch film edit & DaVinci Resolve color grade for Q4 release."` | `Tier 1A` (3D craft cut)                             |
| **`saif-04-mobile-flow.mp4`**                | Mobile `402×874` | Load `/` on mobile viewport → showcase staggered staircase hero + metallic shapes → scroll down (frosted mobile navbar blur activates) into inline showreel + FAQ accordion tap expand + open/close fullscreen dark mobile nav menu.                                                                                                                                      | N/A                                                                                                                                                         | `Tier 1A` (iPhone mockup)                            |

### D. Signature `1.2–1.5s` Motion Beat for Group 5's Tier 2 Montage Loop (`conversion-motion-lab-loop.mp4`)

- **Montage Slot:** **Beat #5 of 5 (`1.35s` total — `5.30s → 6.65s` inside the ~6.8s silent Group 5 showcase loop: `DB10` → `Nexar` → `Lotessa` → `Mr. Dentist` → `Saif Portfolio`).**
- **Exact Signature Motion Moment:**
  - **`0.00s–0.65s`:** Hard-cut on the iridescent mesh-grain canvas directly as the GSAP `power4.out` per-character clip-path reveal snaps **`WHERE / RAW CLIPS / BECOMES / CINEMATICS`** upward while the 3 metallic 3D shapes settle with subtle cursor parallax (`saif-01-hero-reel-desktop.mp4`).
  - **`0.65s–1.35s`:** Smooth downward whip-scroll directly into the `#section-about-me` inline 16:9 showreel playing live inside its crisp `#000000` frame — giving the Group 5 montage a high-energy "video-inside-video" crescendo before looping back cleanly to Beat #1 (`DB10`).
- **Rim-Lighting Cue for Saif:** Cross-fade a subtle `11%` **`#6366F1`** indigo edge glow behind the browser mockup during the hero typography reveal, kissing the bottom rim with a `6%` **`#F59E0B`** amber specular accent as the dark 16:9 showreel frame scrolls into center.

---

## 7. Portfolio 5th Tab Copy Draft (Ready-to-Drop for `src/config/portfolio-data.ts`)

> All inline rich-text tokens strictly follow `EditorialRichText` (`**bold**`, `==metric==`, `*italic*`, `__mechanism__`). Zero invented business KPIs.

### A. `caseStudy.featureGroups[]` — 5th Tab (`id: "saif"`)

```ts
{
  id: "saif",
  label: "Saif · Video Editor",
  subtitle: "Edge-streamed cinema showreel & 3D desk",
  lineOne: "Cinema",
  lineTwo: "Cut",
  slides: [
    {
      id: "lb-sf-1",
      image: "/assets/projects/conversion-motion-lab/saif-hero.webp",
      title: "Brutalist Agrandir Hero & Magnetic 3D Shapes",
      calloutTag: "GSAP Clip-Path",
      calloutNote:
        "Per-character clip-path reveals, ScrollTrigger parallax, and 350px cursor repulsion at 60fps.",
      desktopSlot: "center-left",
      calloutSide: "right",
    },
    {
      id: "lb-sf-2",
      image: "/assets/projects/conversion-motion-lab/saif-showreel.webp",
      title: "Edge-Proxied Inline 16:9 Showreel",
      calloutTag: "Vercel Blob Edge",
      calloutNote:
        "Private Vercel Blob MP4s stream via /api/video with byte-range seeking and off-screen IO pause.",
      desktopSlot: "top-right",
      calloutSide: "left",
    },
    {
      id: "lb-sf-3",
      image: "/assets/projects/conversion-motion-lab/saif-case-study.webp",
      title: "Custom Cinema HUD & 3D Bento Case Studies",
      calloutTag: "4 Static Reels",
      calloutNote:
        "Custom glassmorphic scrubber, replay overlay, 3D-tilting bento cards, and 7 JSON-LD schemas.",
      desktopSlot: "bottom-left",
      calloutSide: "right",
    },
  ],
},
```

### B. `caseStudy.surfaces[]` — 5th Surface Item

```ts
{
  id: "saif",
  label: "Saif Latif (Video Editorial)",
  summary:
    "Next.js 16 & React 19 video editor portfolio featuring Edge-proxied private Vercel Blob showreels, GSAP clip-path & magnetic motion, 3D-tilting case studies, and a bandwidth-aware R3F studio desk.",
},
```

### C. `caseStudy.specTable[]` — 5th Row

```ts
{
  layer: "Saif Portfolio (Video UX)",
  technology:
    "Next.js 16 · GSAP 3.15 · Vercel Blob Edge Proxy · React Three Fiber",
  purpose:
    "==4 private-Blob cinema reels==, __Edge byte-range streaming__ & *viewport-gated 3D desk*",
},
```

### D. `caseStudy.gallerySlides[]` (3 Items) & `storyChapters[]` (5th Chapter)

```ts
// Append to caseStudy.gallerySlides[]
{
  id: "lab-s11",
  surfaceId: "saif",
  tag: "Saif Portfolio · Hero",
  title: "Staggered Agrandir Display & Magnetic 3D Hero",
  image: "/assets/projects/conversion-motion-lab/saif-hero.webp",
  caption:
    "Per-character GSAP clip-path unmasking paired with cursor-repelled metallic 3D shapes over an iridescent mesh-grain canvas.",
},
{
  id: "lab-s12",
  surfaceId: "saif",
  tag: "Saif Portfolio · Showreel",
  title: "Edge-Streamed Inline 16:9 Showreel & Editorial Split",
  image: "/assets/projects/conversion-motion-lab/saif-showreel.webp",
  caption:
    "Streams compressed masters from private Vercel Blob storage via an Edge Runtime proxy with automatic IntersectionObserver and tab-visibility pause.",
},
{
  id: "lab-s13",
  surfaceId: "saif",
  tag: "Saif Portfolio · Case Study",
  title: "Custom Glassmorphic Cinema Player & 3D Bento Grid",
  image: "/assets/projects/conversion-motion-lab/saif-case-study.webp",
  caption:
    "Static SSG video case studies with custom scrubbing HUD, replay overlay, GSAP 3D-tilting breakdown cards, and VideoObject JSON-LD.",
},

// Append to caseStudy.storyChapters[]
{
  id: "lab-c5",
  tag: "Saif Portfolio · Cinema + 3D",
  title: "Edge-proxied private video reels paired with a bandwidth-aware 3D desk",
  body: "Built in Next.js 16 and React 19 (28 app modules, 6,277 lines) for a DaVinci Resolve editor, Saif's portfolio streams private Vercel Blob masters through an Edge byte-range proxy with automatic off-screen pause, GSAP magnetic choreography, 7 Schema.org JSON-LD blocks, and an IntersectionObserver-gated Three.js contact desk with a slow-network Lite Mode fallback.",
  image: "/assets/projects/conversion-motion-lab/saif-hero.webp",
},
```

### E. Finder `files[]` Update (Including Verified Public GitHub URL)

- **New Finder Image Item (append before `lab-case-study`):**
  ```ts
  {
    id: "lab-saif",
    name: "Saif-Video-Portfolio.webp",
    icon: "/assets/apps/image.png",
    fileType: "img",
    imageUrl: "/assets/projects/conversion-motion-lab/saif-hero.webp",
  },
  ```
- **Updated `TLDR.txt` Paragraph 2 Snippet (adds Build #5 + Public Links):**
  > `"Includes: DB10 (Dennis Bergkamp interactive tribute with Lenis-in-GSAP-ticker sync), Nexar Dispatch (400vh GSAP MotionPath freight showcase + R3F Contact Desk), Lotessa (UK GLP-1 healthtech with zero-cookie Supabase UUID telemetry + Recharts CMS), Mr. Dentist (luxury dental conversion funnel), and Saif Latif (Next.js 16 DaVinci Resolve video portfolio with Edge private-Blob streaming, GSAP clip-path motion, and a bandwidth-aware R3F 3D desk — live at https://saiflatif.me/ · public source at https://github.com/MuhammmadAwais/saif-portfolio)."`

### F. Verified Engineering Bullets (Case Study Highlights / Resume / LinkedIn)

1. **Edge Private-Blob Showreel Architecture:** Engineered an Edge Runtime streaming proxy (`app/api/video/route.ts`, `@vercel/blob`) serving private compressed MP4 masters with `Accept-Ranges: bytes` and 1-year immutable caching, paired with an `IntersectionObserver` + `visibilitychange` lifecycle controller (`components/About.tsx`) and a custom glassmorphic scrubbing/replay cinema HUD (`CaseStudyView.tsx`), eliminating local video bundle bloat while preserving instant 60fps playback (`[NEEDS AWAIS METRIC]` for live lead conversion lift).
2. **Progressive WebGL Studio & Extension-Proof Motion:** Built a Next.js 16 + React 19 portfolio (`28` core source modules, `6,277` lines) combining GSAP `3.15` per-character clip-path reveals, `350px` cursor-magnetic hero physics, `±7.5°` 3D-tilting bento cards, and an `IntersectionObserver`-gated React Three Fiber 3D workstation featuring `navigator.connection` slow-network Lite Mode fallback and deterministic `WebGLCleaner` GPU disposal.
3. **Full Entity SEO & AI-Crawler Architecture:** Implemented `generateStaticParams` static generation across 4 video case studies (with 17 legacy slug aliases and redirect routes), dynamic `sitemap.ts`, explicit AI-crawler `robots.ts`, and 7 Schema.org JSON-LD blocks (`Person`, `ProfessionalService`, `WebSite`, `VideoObject`, `FAQPage`, `ContactPage`, `BreadcrumbList`), achieving `100` SEO and `100` Best Practices on local Lighthouse `13.4.0` audit (`[NEEDS AWAIS METRIC]` for live production Lighthouse & search ranking impact).

---

## 8. Open `[NEEDS AWAIS METRIC]` & Pre-`content-06` Verification Checklist

- [ ] **Capture `3` `NEW GAP` `16:10` WebP screenshots** from live `https://saiflatif.me/` (or local `npm run dev` with Blob token) and save into `public/assets/projects/conversion-motion-lab/`: `saif-hero.webp`, `saif-showreel.webp`, `saif-case-study.webp`.
- [ ] **Capture `4` raw `60fps` clips** (`saif-01-hero-reel-desktop.mp4`, `saif-02-services-work-case-desktop.mp4`, `saif-03-contact-3d-desktop.mp4`, `saif-04-mobile-flow.mp4`) + copy `public/images/logo.png` into `04-raw-60fps-captures/conversion-motion-lab/` for Saif's edit.
- [ ] **Verify `CaseStudyReader` specTable layout** during `content-06` when expanding `conversion-motion-lab` from 4 rows to 5 rows (plus updating Group 5 copy from "four industries / 4 builds" → "five industries / 5 builds").
- [ ] **Confirm optional business KPIs (`[NEEDS AWAIS METRIC]`):** Live production Lighthouse score on `https://saiflatif.me/` and any real client inquiry/booking lift Saif wants cited (omit if unverified).
