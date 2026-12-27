# Project Dossier — Five High-Converting Pages (`conversion-motion-lab`)

> **Forensic Synthesis & Traceability:**
>
> - **Unified Anthology Dossier (Shard `content-05`):** Synthesizes 5 independent, strictly read-only repository audits — [05a-db10.md](./05a-db10.md), [05b-lotessa.md](./05b-lotessa.md), [05c-nexar-dispatch.md](./05c-nexar-dispatch.md), [05d-novasmile.md](./05d-novasmile.md), and [05e-saif-portfolio.md](./05e-saif-portfolio.md) — cross-checked against `src/config/portfolio-data.ts` (lines `2050–2605`) and `public/assets/projects/conversion-motion-lab/`.
> - **Zero Hallucinations:** Every package version, route count, table count, LOC total, hex token, and component symbol below is verified directly in source files. Unverified business/conversion/field-CWV outcomes are explicitly marked **`[NEEDS AWAIS METRIC]`**.
> - **Zero Secrets / Zero PII / Locked NDA Policy:** Zero `.env*`, API keys, private git remotes, client phone numbers, or real emails appear anywhere in this dossier. Top-level `githubUrl` is strictly **`""`** because 3 of 5 builds (`DB10`, `Lotessa`, `Nexar Dispatch`) are private Office repositories under NDA; only the 2 approved clean public HTTPS URLs (`novasmile-main` and `saif-portfolio`) are documented for Finder `files[]` and case-study references.
> - **Rich-Text Syntax (`EditorialRichText`):** Portfolio narrative, spec, and trade-off copy uses exclusively `**bold**`, `==metric==`, `*italic*`, and `__mechanism__`.

---

## 1. Executive Snapshot, Combined Telemetry & Phase 7.1 Fact-Check Diff

### Canonical Portfolio Metadata (`PortfolioProject` Contract)

| Field                                            | Verified Value                                                                                                                                              | Source Citation / Rule                                                                                                                                                  |
| :----------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`id` / `slug`**                                | `conversion-motion-lab`                                                                                                                                     | Matches `src/config/portfolio-data.ts#L2051-L2052`                                                                                                                      |
| **`name`**                                       | `Conversion & Motion Lab — Five High-Converting Pages`                                                                                                      | Expanded from 4 to **5** verified builds (`05a`–`05e`)                                                                                                                  |
| **`shortName`**                                  | `Motion Lab`                                                                                                                                                | Left editorial header & Finder folder label                                                                                                                             |
| **`tagline`**                                    | `Five shipped conversion & editorial builds: DB10, Nexar Dispatch, Lotessa, Mr. Dentist & Saif's Video Portfolio`                                           | `111` chars (`<= 140` chars)                                                                                                                                            |
| **`role`**                                       | `Lead Frontend, Motion & Full-Stack Engineer` (Nexar Solutions builds [tenure ended Dec 2, 2026] & independent commissions)                                 | Verified across `05a`–`05e`                                                                                                                                             |
| **`year`**                                       | `2025–2026`                                                                                                                                                 | Lotessa foundation Aug 2025; all 5 builds shipped/modernized Jan–Nov 2026                                                                                               |
| **`liveUrl`**                                    | `https://saiflatif.me/` _(verified in code; confirm `https://www.nexardispatch.com`, `https://www.lotessa.app`, DB10 & Mr. Dentist live DNS in Section 7D)_ | `05e-saif-portfolio.md`, `05b-lotessa.md`, `05c-nexar-dispatch.md`                                                                                                      |
| **`githubUrl`**                                  | **`""`** _(Top-level locked empty — 3 of 5 repos are private Office NDA builds)_                                                                            | **Public repos exposed in Finder `files[]` / case study only:** `https://github.com/MuhammmadAwais/novasmile-main` & `https://github.com/MuhammmadAwais/saif-portfolio` |
| **Video Tier Scope**                             | `Tier 1A` (Showreel) + `Tier 1B` (Widget Teaser) + `Tier 2` (`conversion-motion-lab-loop.mp4` — single `6.60s` 5-beat silent loop) · **`Tier 3: N/A`**      | Locked in Phase `7.1b` / `content-05` plan (Tier 3 reserved for Top 3 Flagships)                                                                                        |
| **Showcase Watermark (`ProjectDetailShowcase`)** | `headlineLead`: `"Conversion &"` · `headlineItalic`: `"motion lab"` · `overviewLineOne`: `"Motion"` · `overviewLineTwo`: `"Lab"`                            | 2-line staggered giant `Instrument Serif` watermark                                                                                                                     |

### Unified 5-Repo Telemetry & Governance Comparison Table (Strictly Read-Only Audited)

| Build (Tab `id`)                                         | Local Path Audited (Read-Only)                        | Core Framework & Build                                         |                  Core App Files / LOC _(Active Runtime)_                  |               Full Repo Code Files / LOC                | Routes / Landing Sections                                                                                                           | DB Tables / Edge / Locales                                                             | Live URL                                                   | GitHub Policy                                                  |
| :------------------------------------------------------- | :---------------------------------------------------- | :------------------------------------------------------------- | :-----------------------------------------------------------------------: | :-----------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------- |
| **1. DB10 — Dennis Bergkamp** (`db10`)                   | `Office Projects\db-updated\db10`                     | React `19.2.0` + Vite `7.2.4` SPA + TW `4.1.18`                |                      `65` / `7,277` _(`65` active)_                       |      `71` / `7,447` _(+4 locale JSON / 612 lines)_      | `3` cfg (`1` active `/`, `2` stubs) · `8` chapters                                                                                  | `0` DB · `0` Edge · **`4` locales** (`en/nl/it/fr`)                                    | `[NEEDS AWAIS CONFIRMATION]` _(links `dbergkamp.com`)_     | Private NDA (`""`)                                             |
| **2. Lotessa — UK GLP-1** (`lotessa`)                    | `Office Projects\Lotessa-updated\lotessa-style-guide` | React `18.3.1` + Vite `8.0.3` SPA (`HashRouter`) + TW `3.4.17` |       `94` / `11,063` _(`44` custom `6,756` + `50` shadcn `4,307`)_       | `117` / `12,193` _(`src/+supabase/`: `102` / `11,379`)_ | `5` routes · `5` landing sections + **`11`-tab CMS** (`10` Recharts)                                                                | **`10` PG tables** · **`1` Deno Resend Edge Fn** · `1` locale                          | `https://www.lotessa.app` _(`[NEEDS CONFIRMATION]`)_       | Private NDA (`""`)                                             |
| **3. Nexar Dispatch** (`nexar`)                          | `Office Projects\nexar-dispatch`                      | Next.js `16.3.0` + React `19.2.8` + TW `4`                     |       `63` / `6,784` _(`43` active `6,433` + `20` scaffold `351`)_        |          `67` / `6,830` _(`6,182` non-empty)_           | `4` App Router pages (`/`, `/about`, `/contact`, `/tokens`) · `10` desktop + `10` mobile `/` sections                               | `0` DB · `0` API (`@emailjs/browser`) · `1` locale                                     | `https://www.nexardispatch.com` _(`[NEEDS CONFIRMATION]`)_ | Private NDA (`""`)                                             |
| **4. Mr. Dentist / NovaSmile** (`mrdentist`)             | `Office Projects\novasmile`                           | Next.js `16.3.5` + React `19.2.8` + TW `4` (dual theme)        |      `61` / `7,775` _(`45` active `6,292` + `16` scaffold `1,483`)_       |         `66` / `7,872` _(+5 root cfg / 97 LOC)_         | `1` App Router page (`/`) · **`14` sections** + 3-step `BookingModal`                                                               | `0` DB · `0` API · `1` locale (`en`)                                                   | `""` _(`[NEEDS AWAIS CONFIRMATION]`)_                      | **Public:** `https://github.com/MuhammmadAwais/novasmile-main` |
| **5. Saif's Video Portfolio** (`saif`) — **NEW 5th Tab** | `Personal Projects\saif-portflio`                     | Next.js `16.2.12` + React `19.2.4` + TW `4`                    |            `28` / `6,277` _(`28` active · `5,729` non-empty)_             |    `28` core / `6,277` _(excl. legacy `reference/`)_    | `6` SSG pages (`3` patterns: `/`, `/contact`, `4× /work/[slug]`) + `2` redirects + `2` SEO · `6` `/` sections                       | `0` DB · **`1` Edge API** (`GET /api/video` `@vercel/blob`) · `7` JSON-LD              | **`https://saiflatif.me/`** _(verified in code)_           | **Public:** `https://github.com/MuhammmadAwais/saif-portfolio` |
| **Combined Totals (5 Builds)**                           | **5 Independent Repos**                               | **3× Next.js 16 + 2× Vite SPA**                                | **`311` core files · `39,176` LOC** _(`275` active wired · `37,342` LOC)_ |        **`349` total code files · `40,619` LOC**        | **`16` active concrete pages** (+ `2` redirects, `2` SEO, `2` stubs) · **`43` desktop `/` sections** (+ `10` mobile + `11`-tab CMS) | **`10` PG tables · `2` Edge/Deno runtimes · `2` R3F 3D desks · `4` live i18n locales** | `1` code-verified + `2` pending DNS confirm                | **Top-level `""`** (`3` Private NDA · **`2` Public Approved**) |

### Unified Phase 7.1 Fact-Check Diff Ledger (Cross-Check Against Existing `src/config/portfolio-data.ts` L2050–2605)

| Build / Scope               | Existing Claim in `portfolio-data.ts`                                                                                    | Actual Verified Reality Across `05a`–`05e`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Forensic Proof (Sub-Dossier & Source)                                                                                            |                     Status                     |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------: |
| **Top-Level Anthology**     | `githubUrl: "https://github.com/MuhammmadAwais"` · `"4 Industries"` / `"4 Shipped Client Builds"`                        | Top-level `githubUrl` must be **`""`** (3 of 5 repos are private Office NDA builds); expose only `novasmile-main` and `saif-portfolio` in Finder `files[]` / case study. Anthology expands to **5 builds / 5 industries** with Saif's Video Portfolio.                                                                                                                                                                                                                                                                   | `content-05.md`, `05d-novasmile.md`, `05e-saif-portfolio.md`                                                                     |            **Corrected + Expanded**            |
| **DB10**                    | `Slaving Lenis inside gsap.ticker (lagSmoothing 0)` (`lb-db-1`, `approach`, `solution`, `lab-c1`)                        | `Layout.tsx` slaves `Lenis 1.3` (`autoRaf: false`) inside `gsap.ticker` with `ScrollTrigger.scrollerProxy(window, ...)`, **but `gsap.ticker.lagSmoothing(0)` is NOT called anywhere in `db10/src/` (`0` hits)**. _(Note: `lagSmoothing(0)` IS verified in Nexar Dispatch and Mr. Dentist.)_                                                                                                                                                                                                                              | `05a-db10.md` §2 (`db10/src/layouts/Layout.tsx` L20–66)                                                                          |                 **Corrected**                  |
| **DB10**                    | `db10-artist.webp` paired with `"Precision SVG Bézier masks respond cleanly without JS resize overhead"`                 | **Conflated two components:** The responsive `objectBoundingBox` quadratic-Bézier (`Q`) SVG cutout mask lives on **`Hero.tsx`** (`HERO_MASK_PATH` / `HERO_MASK_PATH_MOBILE`), whereas `db10-artist.webp` (`TheArtistSection.tsx`) renders static `footballfield.svg` as CSS `backgroundImage`.                                                                                                                                                                                                                           | `05a-db10.md` §2 (`Hero.tsx` L31–195, `TheArtisticSection.tsx` L64–75)                                                           |                 **Corrected**                  |
| **DB10**                    | `"EN · IT · FR UI"` + `"interactive hover art & language switcher UI"` (`lb-db-3`, `lab-s3`)                             | **Major upgrade + fix:** `NavModal` ships **live 4-locale `EN · NL · IT · FR` `i18next`** (`4 × 153`-line JSON bundles), NOT 3-language UI-only. Left column renders 3 static Instagram `NewsCard`s with GSAP entrance (no hover-swapping art).                                                                                                                                                                                                                                                                          | `05a-db10.md` §2 (`constants/index.ts`, `lib/i18n.ts`, `NavModal.tsx`)                                                           |            **Corrected (Upgraded)**            |
| **DB10**                    | `"skew marquees"` & `"horizontal wheel-glide showcase modals"` (`specTable`, `approach`, `highlights`)                   | `GiantTextSection` / `ReverseGiantText` apply **zero `skew`** — they are pinned horizontal scrubbed quote bands (`+6000px` / `+4000px`). `ShowcaseModal` wheel-glide (`useHorizontalScroll.ts`) is live on mobile (`MobileCards.tsx`) but disabled on desktop (`CardsSection.tsx` L14–18). Also Vite `7.2.4` SPA (not Next.js); `three`/`redux` unused.                                                                                                                                                                  | `05a-db10.md` §2 (`GaintTextSection.tsx`, `CardsSection.tsx`, `MobileCards.tsx`)                                                 |                 **Corrected**                  |
| **Lotessa**                 | Shared Group 5 stack implies `React 19`, `Next.js`, `Tailwind CSS v4`                                                    | Lotessa runs **React `18.3.1` + Vite `8.0.3` + Tailwind CSS `3.4.17` + React Router `6.30.1` (`HashRouter`)**. Confirmed: `94` `src/` files / `11,063` LOC, `10` Supabase tables (`4` migrated + `1` root SQL + `5` Dashboard), `11`-tab CMS with `10` Recharts charts, Framer Motion `useMotionValue` 3D Bento cards.                                                                                                                                                                                                   | `05b-lotessa.md` §1–2 (`package.json`, `AdminDashboard.tsx`, `LibrarySection.tsx`)                                               |            **Corrected + Verified**            |
| **Lotessa**                 | `"Streamed batched interaction events"` & `"Deno Resend Edge Function lead delivery"`                                    | Zero-cookie Web Storage UUID telemetry (`useAnalytics.ts`) is verified, **but inserts per event (NOT batched)**. `supabase/functions/send-contact-email` exists (Deno + Resend), **but Apr 2026 `ContactSection.tsx` removed `functions.invoke(...)`** (confirm whether DB webhook triggers it). No medical eligibility wizard exists (`WaitlistDialog.tsx` is unmounted).                                                                                                                                               | `05b-lotessa.md` §2 (`useAnalytics.ts`, `ContactSection.tsx`, `WaitlistDialog.tsx`)                                              |                 **Corrected**                  |
| **Nexar Dispatch**          | `"400vh GSAP MotionPath highway"` + `"4-Step Dispatch Lifecycle Blueprint ... detention recovery, ending at a 3D desk"`  | **Understated + 2 corrections:** `/` actually ships **3× `400vh` GSAP pinned sequences** (`ServicesShowcase`, `ServicesDetail`, `RoadJourney`) + 5-card Framer Motion 3D Rolodex (`ProcessStack`). `HowItWorks.tsx` has **zero "detention recovery" copy** and ends with a 2D truck + clipped `NEXAR` wordmark. The real R3F 3D Desk lives on **`/contact`** (`frameloop="demand"`, `BakeShadows`, Lite Mode) using client-side **`@emailjs/browser`** (`0` API routes). Hardcoded `TrustBar` stats are unverified copy. | `05c-nexar-dispatch.md` §2 (`RoadJourney.tsx`, `HowItWorks.tsx`, `ContactExperience.tsx`, `TrustBar.tsx`)                        |            **Corrected + Enriched**            |
| **Mr. Dentist / NovaSmile** | `React · Tailwind CSS · Masked Arch Video · Framer Motion` & `"Inline Arch Video Storytelling"` (`mrdentist-video.webp`) | **CRITICAL CORRECTION:** **ZERO Framer Motion** and **ZERO `<video>` / `.mp4` / `.webm` tags** exist anywhere in the repo. Actual stack: **Next.js `16.3.5` + React `19.2.8` + GSAP `3.15` + Lenis `1.3.26` (`lagSmoothing(0)`) + Tailwind CSS v4** (dual `data-brand-theme`). `mrdentist-video.webp` actually captures **`ServicesRowAccordion`** split-word GSAP portals (`width: 0→260px`, layout-affecting, not strictly GPU-only). Live booking lift / CWV unmeasured.                                              | `05d-novasmile.md` §2 (`package.json`, `services-row-accordion.tsx`, `smooth-scroll.tsx`, `transformations-stacked-section.tsx`) | **Corrected (Major) + `[NEEDS AWAIS METRIC]`** |
| **Saif Portfolio**          | Completely absent from `portfolio-data.ts` & `public/assets/projects/conversion-motion-lab/`                             | **BRAND-NEW 5th BUILD:** Next.js `16.2.12` + React `19.2.4` + Tailwind v4 + GSAP `3.15` + Framer Motion `12.42.2` + `lottie-react` + Three.js/R3F `9.6.1` + `@vercel/blob` `2.6.1` Edge video proxy (`GET /api/video`), `4` SSG `/work/[slug]` pages (`17` aliases), `7` JSON-LD schemas, live at `https://saiflatif.me/`, public repo `saif-portfolio`. Requires **`3` `NEW GAP` WebPs**.                                                                                                                               | `05e-saif-portfolio.md` §1–2 (`package.json`, `app/api/video/route.ts`, `data/caseStudies.ts`)                                   |               **New 5th Build**                |

---

## 2. Verified Tech Stack & Capabilities Matrix (Zero Drift)

### Cross-Build Capabilities Matrix

| Capability Layer          | DB10 (`05a`)                                                                                                   | Lotessa (`05b`)                                                                                                               | Nexar Dispatch (`05c`)                                                                                            | Mr. Dentist / NovaSmile (`05d`)                                                                             | Saif Portfolio (`05e`)                                                                                         |
| :------------------------ | :------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| **Framework & Build**     | React `19.2.0` · Vite `7.2.4` · TS `5.9.3` · React Router `7.13.0`                                             | React `18.3.1` · Vite `8.0.3` · TS `5.8.3` · `HashRouter` `6.30.1`                                                            | Next.js `16.3.0` · React `19.2.8` · TS `^5` (App Router)                                                          | Next.js `16.3.5` · React `19.2.8` · TS `^5` (App Router)                                                    | Next.js `16.2.12` · React `19.2.4` · TS `^5` (App Router + SSG)                                                |
| **Styling & Theming**     | Tailwind `4.1.18` + `styled-components` `6.3.8` (`NavButton` only)                                             | Tailwind `3.4.17` + `27` Radix `shadcn/ui` primitives + CVA                                                                   | Tailwind `^4` · Obsidian dark-only tokens + film grain SVG                                                        | Tailwind `^4` · **Zero-runtime dual `data-brand-theme`** (`blue-gold` \| `original`)                        | Tailwind `^4` · Iridescent mesh backdrop + `1,783`-line CSS tokens                                             |
| **Smooth Scroll & GSAP**  | **Lenis `1.3.17`** (`autoRaf: false` in `gsap.ticker` + `scrollerProxy`) · **GSAP `3.14.2`** (`ScrollTrigger`) | **GSAP `3.14.2`** (`ScrollTrigger`, `TrackingButton`, `ArticleDialog`) · No Lenis                                             | **Lenis `1.3.26`** (`gsap.ticker` + `lagSmoothing(0)`) · **GSAP `3.15.0`** (`ScrollTrigger` + `MotionPathPlugin`) | **Lenis `1.3.26`** (`gsap.ticker` + `lagSmoothing(0)`) · **GSAP `3.15.0`** (`ScrollTrigger` + `matchMedia`) | **GSAP `3.15.0`** (`ScrollTrigger`, clip-path char reveals, magnetic cursor, 3D tilt) · No Lenis               |
| **React Motion / Lottie** | Framer Motion `12.29.2` (`NavModal` curtain, spring links)                                                     | Framer Motion `12.38.0` (`useMotionValue` `±3°` 3D Bento)                                                                     | Framer Motion `13.1.0` (3D `rotateX` Rolodex, magnetic `Button`, `Faq`)                                           | **None (`0` Framer Motion)** — GSAP + CSS Grid + RAF lerp cursor                                            | Framer Motion `12.42.2` + **`lottie-react` `2.4.1`** (`Preloader`, nav icons)                                  |
| **3D WebGL & Video**      | Local MP4s (`Hero.mp4`, `Artistic.mp4` PiP) · Zero active WebGL                                                | Static clinical mockups · Zero WebGL / video                                                                                  | **R3F `9.7.0` / Three `0.185.1`** (`/contact` FBX + 5 PBR props, `frameloop="demand"`)                            | **Zero `<video>` / Zero WebGL** (`next/image` AVIF/WebP + CSS `clip-path` slider)                           | **R3F `9.6.1` / Three `0.185.1`** (`/contact` GLB desk) + **`@vercel/blob` `2.6.1` Edge MP4 proxy**            |
| **Backend, Data & Forms** | Static SPA (`0` APIs/DB) · **4-locale `i18next` `26.0.8`**                                                     | **Supabase `2.55.0`** (`10` PG tables, RLS, `1` Deno Resend Edge Fn) · TanStack Query `5.83` · Zod `3.25` · Recharts `2.15.4` | `@emailjs/browser` `4.4.1` + `sonner` `2.0.8` (`0` APIs/DB)                                                       | Static `PracticeConfig` (`1,068` LOC) + client 3-step `BookingModal` + `tel:` (`0` APIs/DB)                 | **Edge `/api/video`** + `@emailjs/browser` `4.4.1` + `sonner` `2.0.7` + Vercel Analytics + `7` JSON-LD schemas |

### Portfolio UI Stack Mapping (`src/config/portfolio-data.ts` & `editorial-data.ts`)

- **`PortfolioProject.stack` (8 crisp labels for Swiss Core Stack Strip):**
  `["Next.js 16", "React 18/19", "GSAP 3.15 + Lenis", "MotionPath & 3D", "Framer Motion", "React Three Fiber", "Supabase + Edge Blob", "Tailwind CSS v3/v4"]`
- **`EDITORIAL_PROJECTS` 4-Tag Icons (best 4 matching existing icon assets):**
  1. `Next.js`
  2. `GSAP`
  3. `Three.js`
  4. `Supabase`

---

## 3. System Architecture (Mermaid + 3×2 Portfolio SVG Grid + 5-Row Spec Table)

### A. Unified Five-Build System Architecture Diagram

```mermaid
flowchart LR
    DB10["DB10 Tribute - React 19 + Vite 7 (4-Locale i18next)"] -->|"autoRaf false + scrollerProxy"| GSAP["Shared GSAP 3.15 + Lenis Core (Single Ticker + MatchMedia)"]
    NEXAR["Nexar Dispatch - Next.js 16.3 (3x 400vh + Dual Tree)"] -->|"lagSmoothing 0 + MotionPath"| GSAP
    DENT["Mr. Dentist - Next.js 16.3 (14 Sections + Dual Theme)"] -->|"lagSmoothing 0 + Clip Slider"| GSAP
    LOT["Lotessa UK - React 18 + Vite 8 (HashRouter SPA)"] -->|"useMotionValue 3D Bento"| MOTION["Interactive UI & 3D Layer (Framer + On-Demand R3F)"]
    SAIF["Saif Portfolio - Next.js 16.2 (4 SSG Reels + 7 JSON-LD)"] -->|"GSAP Clip-Path + Lottie"| MOTION

    NEXAR -->|"IO 250px + frameloop demand"| R3F["WebGL Studio Desks (/contact FBX & GLB + Lite Mode)"]
    SAIF -->|"IO 250px + WebGLCleaner"| R3F

    LOT -->|"Zero-Cookie UUID + CMS Hooks"| SB["Supabase PostgreSQL (10 Tables + RLS + 11-Tab Recharts)"]
    LOT -.->|"Companion Mailer"| RESEND["Deno Resend Edge Function (send-contact-email)"]
    SAIF -->|"GET /api/video Byte-Range"| BLOB["Vercel Edge Blob Proxy (Private MP4 Masters)"]
    NEXAR -->|"Client Form Submit"| MAIL["EmailJS + Sonner Toast Delivery"]
    SAIF -->|"Client Form Submit"| MAIL
```

### B. Exact 3×2 SVG Grid Contract (`CaseStudyReader` — `column: 0|1|2`, `row: 0|1`)

> Verified strictly within `CaseStudyReader`'s `194×68` SVG bounds (`label <= 22` chars, `sublabel <= 26` chars, edge `label <= 14` chars).

| Node `id`         | `label` (`<= 22` chars) | `sublabel` (`<= 26` chars)  | `column` (`0\|1\|2`) | `row` (`0\|1`) |
| :---------------- | :---------------------- | :-------------------------- | :------------------: | :------------: |
| `gsap-lenis`      | `GSAP 3.15 + Lenis`     | `Single Ticker · 400vh Pin` |         `0`          |      `0`       |
| `motion-r3f`      | `Framer + R3F WebGL`    | `3D Tilt · On-Demand Desks` |         `0`          |      `1`       |
| `media-i18n`      | `Edge Blob & 4x i18n`   | `Byte-Range MP4 · Dual CSS` |         `1`          |      `0`       |
| `telemetry-leads` | `UUID Telemetry & Mail` | `0-Cookie · EmailJS/Resend` |         `1`          |      `1`       |
| `supabase-cms`    | `Supabase + Recharts`   | `10 Tables · 11-Tab CMS`    |         `2`          |      `0`       |
| `seo-edge`        | `SSG + 7x JSON-LD`      | `Vercel Edge · AI Robots`   |         `2`          |      `1`       |

**Edges (`architectureEdges` — `label <= 14` chars):**

- `gsap-lenis` → `media-i18n` (`"60fps Scroll"`)
- `motion-r3f` → `telemetry-leads` (`"CTAs & Forms"`)
- `telemetry-leads` → `supabase-cms` (`"UUID & Leads"`)
- `media-i18n` → `seo-edge` (`"Edge Stream"`)

### C. Architecture Spec Table (`caseStudy.specTable` — 5 Rows, 1 Per Build)

> **Implementation Note for `Execute content-06`:** Confirm `CaseStudyReader` renders all 5 rows cleanly without a hardcoded 4-row slice.

| `layer`                     | `technology`                                                          | `purpose` _(with `EditorialRichText` tokens)_                                                                                 |
| :-------------------------- | :-------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `DB10 (Sports Editorial)`   | `React 19 · Vite 7 · GSAP 3.14 · Lenis 1.3 · i18next`                 | `==60fps archival tribute== with __Lenis-in-GSAP ticker__, **Bézier SVG hero cutout**, *9-chapter split* & ==4-locale i18n==` |
| `Nexar Dispatch (B2B)`      | `Next.js 16.3 · GSAP 3.15 MotionPath · Lenis · R3F 9.7`               | `==3× 400vh scroll scenes==, __Lenis-in-GSAP ticker sync__, *3D Rolodex* & on-demand /contact **R3F Desk**`                   |
| `Lotessa (Healthtech)`      | `React 18 · Vite 8 · Framer Motion · Supabase (10 Tables) · Recharts` | `==Zero-cookie UUID== telemetry, __11-tab Recharts CMS__ & GPU-only *3D clinical Bento*`                                      |
| `Mr. Dentist (Local UX)`    | `Next.js 16.3 · React 19 · GSAP 3.15 · Lenis · Tailwind CSS v4`       | `==14-section== dual-theme clinic with __split-word GSAP portals__, *pinned card deck* & **3-step booking**`                  |
| `Saif Portfolio (Video UX)` | `Next.js 16 · GSAP 3.15 · Vercel Blob Edge Proxy · R3F 9.6`           | `==4 private-Blob cinema reels==, __Edge byte-range streaming__, *7× JSON-LD* & **bandwidth-gated 3D desk**`                  |

---

## 4. Code-Backed Hard Problems → Solutions & Architectural Trade-Offs

> Curated strongest **2 code-backed engineering problems per build (10 total)** verified directly from `05a`–`05e`.

### DB10 — Dennis Bergkamp Tribute (`05a-db10.md`)

#### Hard Problem 1 — Single-Ticker Lenis v1.3 Sync Across Multi-Thousand-Pixel Pinned Scenes

- **Problem:** Running Lenis's internal RAF loop alongside long pinned GSAP timelines (`+6000px` horizontal quote bands and a `9 × 100vh` career split) causes double-scheduling drift and pin-jump jitter.
- **Code-Backed Solution:** Disabled Lenis `autoRaf` (`autoRaf: false`), tracked `scrollY` explicitly inside `scrollHandler` for Lenis `1.3` compatibility, registered `ScrollTrigger.scrollerProxy(window, ...)` delegating scroll reads/writes to Lenis, and drove `lenis.raf(time * 1000)` exclusively from `gsap.ticker.add(tickerFn)` with `ScrollTrigger.update()` + delayed `ScrollTrigger.refresh()` after Hero mount.
- **Source Proof:** `db10/src/layouts/Layout.tsx::Layout` (L16–91), `db10/src/features/CareerHighlights/components/DesktopCareerHighlights.tsx::DesktopCareerHighlights`.
- **Verified Outcome:** Deterministic single-ticker scheduling across 8 viewport-branched chapters (`< 768px` / `< 1280px` splits); live engagement `[NEEDS AWAIS METRIC]`.

#### Hard Problem 2 — Responsive Zero-JS-Resize Quadratic-Bézier SVG Hero Mask & Contrast-Aware Navbar Morph

- **Problem:** Carving a recessed corner notch for `NavButton` out of a fullscreen autoplaying `Hero.mp4` without pixel resize listeners or CLS, while preventing contrast collisions as the fixed burgundy `DB10` logo scrolls across alternating white and dark photographic bands.
- **Code-Backed Solution:** Authored normalized `0..1` SVG paths (`HERO_MASK_PATH`, `HERO_MASK_PATH_MOBILE`) using three quadratic Bézier (`Q`) corner fillets inside `<mask maskContentUnits="objectBoundingBox">`, swapped purely via CSS `.hero-mask-responsive` at `768px`. Tagged sections with `data-section` and `data-logo="light"` so `Navbar.tsx` runs a rAF-throttled visibility observer swapping burgundy (`logos-03.svg`) vs. white (`logos-01.svg`) marks and scrubbing logo scale/position over `min(50vh, 400px)`.
- **Source Proof:** `db10/src/features/hero/components/Hero.tsx::HERO_MASK_PATH`, `HERO_MASK_PATH_MOBILE`; `db10/src/layouts/navbar/components/Navbar.tsx::Navbar` (L68–178).
- **Verified Outcome:** Resolution-independent architectural video mask with zero JS resize overhead and automatic brand-mark contrast across all 8 chapters.

---

### Lotessa — UK GLP-1 Healthtech (`05b-lotessa.md`)

#### Hard Problem 3 — Zero-Re-Render 3D Perspective Bento Grid & Scannable Clinical Reader

- **Problem:** Pointer-driven 3D tilt cards powered by React `useState` trigger 60+ component re-renders per second across a 6-card Bento grid, while dense UK GLP-1 copy loses readability without structured emphasis.
- **Code-Backed Solution:** Bound pointer coordinates inside `LibraryCard` directly to Framer Motion's imperative `useMotionValue(0)` → `useSpring` → `useTransform([-0.5, 0.5] → ±3deg)` (`transformStyle: "preserve-3d"`), updating GPU transforms outside React reconciliation. Paired `HighlightedText` and `ArticleDialog::renderContent` to highlight clinical anchors (`GLP-1`, `NHS`, `Mounjaro`, `Wegovy`, `Ozempic`, `UK`) inside a GSAP slide-in modal (`x: 40 → 0`, `0.45s power2.out`) with a sticky iPhone dosage reference.
- **Source Proof:** `src/features/landing/components/LibrarySection.tsx::LibraryCard`, `HighlightedText`; `src/components/ArticleDialog.tsx::ArticleDialog`, `renderContent`.
- **Verified Outcome:** `0` React re-renders during hover tilt interactions and crisp `0.45s` modal transitions; article engagement lift `[NEEDS AWAIS METRIC]`.

#### Hard Problem 4 — Zero-Cookie UUID Telemetry, Resilient CMS Hydration & Hardened 11-Tab Admin Console

- **Problem:** Third-party heatmap/analytics scripts bloat bundles and create UK PECR/GDPR cookie friction; database-only CMS copy risks blank above-the-fold renders; static SPA refreshes 404 on deep admin routes; permissive `SELECT` policies risked exposing waitlist rows.
- **Code-Backed Solution:** Built a 79-LOC Web Storage UUID hook (`useAnalytics.ts`) minting `crypto.randomUUID()` in `localStorage`/`sessionStorage` (`0` telemetry cookies) to upsert `visitors` and insert `interactions` via GSAP-animated `TrackingButton`s. Paired live Supabase queries (`useHeroContent`, `useCommunityContent`, `useArticlesContent`) with instant local fallback state. Routed the `11`-tab / `10`-Recharts `AdminDashboard` via `HashRouter` for zero-404 static hosting, and applied RLS migration `20250819074131` revoking anonymous `SELECT` on `waitlist`, `visitors`, and `interactions` + `SECURITY DEFINER SET search_path = public` PL/pgSQL triggers.
- **Source Proof:** `src/features/telemetry/hooks/useAnalytics.ts::useAnalytics`, `src/features/telemetry/components/TrackingButton.tsx`, `src/features/landing/hooks/useHeroContent.ts`, `src/features/admin/components/AdminDashboard.tsx::AdminDashboard`, `supabase/migrations/20250819074131_*.sql`, `supabase/functions/send-contact-email/index.ts::handler`.
- **Verified Outcome:** Self-service 11-tab Recharts telemetry + 4-table CMS operations across `94` `src/` modules (`11,063` LOC) with zero third-party tracker payload.

---

### Nexar Dispatch — US Freight Logistics (`05c-nexar-dispatch.md`)

#### Hard Problem 5 — Zero-Jitter `400vh` Top-Down `MotionPathPlugin` Highway Counter-Pan

- **Problem:** Three back-to-back `400vh` pinned GSAP sequences (`ServicesShowcase`, `ServicesDetail`, `RoadJourney`) suffer RAF drift under independent smooth scrolling, and centering a semi truck along a rotated `2882×1440` S-curve highway requires exact inverse vertical counter-panning synchronized with milestone reveals.
- **Code-Backed Solution:** Slaved `Lenis 1.3.26` inside `gsap.ticker` (`lagSmoothing(0)`, `lenis.on("scroll", ScrollTrigger.update)`) gated by `useReducedMotion()`. Inside `RoadJourney`, rotated a `200vw × 100vw` road+SVG wrapper `90deg` and synced four tweens on one `scrub: 1` timeline: `MotionPathPlugin` (`#road-path`, `autoRotate: true`), inverse `.road-pan-wrapper` vertical counter-pan, `.timeline-progress` fill, and staggered `.feature-1..3` emerald glows (`back.out(2)`). Wrapped high-frequency pointer/scroll state updates in React 19 `startTransition`.
- **Source Proof:** `src/components/layout/SmoothScroll.tsx::SmoothScroll`, `src/lib/gsap.ts`, `src/components/sections/RoadJourney.tsx::RoadJourney`, `src/components/sections/Hero.tsx::handleMouseMove`, `src/components/sections/ServicesDetail.tsx::ServicesDetail`.
- **Verified Outcome:** Locked single-ticker choreography across 3× `400vh` scenes + 5-card Framer Motion 3D `rotateX` Rolodex with full `prefers-reduced-motion` support; carrier conversion lift `[NEEDS AWAIS METRIC]`.

#### Hard Problem 6 — Zero-Idle-GPU `/contact` R3F 3D Executive Desk with Hybrid FBX + Procedural PBR

- **Problem:** Loading Three.js and a `983.9 KB` `Computer_Desk.FBX` eagerly would inflate the homepage bundle, waste GPU cycles when idle, and stall slow mobile networks.
- **Code-Backed Solution:** Isolated WebGL strictly to `/contact` via `next/dynamic(..., { ssr: false })` behind a `250px` `IntersectionObserver` (`hidden lg:flex`), added a `navigator.connection` slow-network (`2g`/`3g`/`saveData`) **Fast-Load Lite Mode** fallback, configured `<Canvas shadows frameloop="demand" dpr={[1, 2]}>` with `<BakeShadows />` and unmount `WebGLCleaner` disposal, welded duplicate FBX vertices via `BufferGeometryUtils.mergeVertices(..., 0.001)`, and procedurally built 5 workstation props (`OfficeChair`, `Monitor`, `Keyboard`, `Mouse`, `DeskLamp` with `#50C878` bulb light).
- **Source Proof:** `src/components/sections/contact/ContactPageSection.tsx::ContactPageSection`, `ContactExperience.tsx::ContactExperience`, `ContactExperience.tsx::WebGLCleaner`, `Computer.tsx::Computer`.
- **Verified Outcome:** `0` Three.js bytes on `/`, `0` idle GPU frames on `/contact`, and deterministic geometry/material disposal on route exit.

---

### Mr. Dentist / NovaSmile — Luxury Cosmetic Dentistry (`05d-novasmile.md`)

#### Hard Problem 7 — Desktop-Only Pinned Card Deck + Pointer-Captured CSS `clip-path` Before/After Slider

- **Problem:** Multi-card pinned timelines (`1.35×vh` per card across 4 clinical cases) create mobile scroll-traps, while dragging horizontal Before/After dividers inside a pinned stage drops pointer tracking at container edges or conflicts with touch scrolling.
- **Code-Backed Solution:** Slaved `Lenis 1.3.26` into `gsap.ticker` (`lagSmoothing(0)`) with `#anchor` offset interception (`offset: -70`). Isolated pinned card-deck depth stacking (`scale -= 0.035`, `y -= 16px`, `scrub: 1.2`) inside `gsap.matchMedia().add("(min-width: 1024px)", ...)` so mobile falls back to natural vertical stacks. In `BeforeAfterSlider`, locked `touchAction: "none"`, captured pointer ownership via `setPointerCapture(e.pointerId)`, clamped drag bounds `2%–98%`, and masked `"Before"` photography via CSS `clipPath: polygon(...)` alongside a fine-pointer-only `mix-blend-difference` RAF-lerp cursor (`InteractiveBubbleCursor`).
- **Source Proof:** `components/ui/smooth-scroll.tsx::SmoothScroll`, `features/transformations/components/transformations-stacked-section.tsx::TransformationsStackedSection`, `features/transformations/components/before-after-slider.tsx::BeforeAfterSlider`, `components/ui/interactive-cursor.tsx::InteractiveBubbleCursor`.
- **Verified Outcome:** Reliable mouse/touch clinical slider comparison inside desktop pinned stages with zero mobile scroll-jacking and clean `mm.revert()` teardown.

#### Hard Problem 8 — Zero-Runtime Dual-Brand White-Label Engine & Context-Aware 3-Step Booking Funnel

- **Problem:** White-labeling one 14-section hospitality clinic across distinct brand identities (_NovaSmile_ espresso/gold vs. _Mr. Dentist_ cerulean/gold) without CSS-in-JS runtime tax, while carrying treatment context from every section CTA into a low-anxiety booking flow.
- **Code-Backed Solution:** Resolved `NEXT_PUBLIC_BRAND_THEME` / `practiceData.brandTheme` onto `<html data-brand-theme={brandTheme}>` in `RootLayout`, switching 7 semantic Tailwind v4 `@theme inline` tokens with zero client JS. Isolated all 14 sections into `PracticeConfig` (`330` LOC types, `1,068` LOC data) powering 8 split-word GSAP procedure portals (`ServicesRowAccordion::ProcedureRowItem`) and routing every CTA through `handleBookVisit(treatmentName?)` to pre-select the procedure + `"Gentle & Anxiety-Free Care"` sedation toggle inside `BookingModal`.
- **Source Proof:** `app/layout.tsx::RootLayout`, `app/globals.css`, `lib/types/practice.ts::PracticeConfig`, `features/services/components/services-row-accordion.tsx::ProcedureRowItem`, `features/booking/components/booking-modal.tsx::BookingModal`.
- **Verified Outcome:** Single-attribute re-theming across 12 feature slices and contextual pre-filled booking UX (`[NEEDS AWAIS METRIC]` for live booking conversion; client-state confirmation only).

---

### Saif's Video Editor Portfolio (`05e-saif-portfolio.md`)

#### Hard Problem 9 — Edge Private-Blob Video Streaming, Autoplay Compliance & Custom Cinema HUD

- **Problem:** Committing compressed MP4 showreels in `public/` bloats deployments and exposes raw masters, while autoplaying an inline 16:9 reel plus 4 case-study players drains off-screen GPU/battery and hits browser autoplay blocks.
- **Code-Backed Solution:** Removed all local MP4s from Git and built an Edge Runtime streaming proxy (`app/api/video/route.ts::GET`, `runtime = "edge"`) calling `@vercel/blob` `get(pathname, { access: "private" })` with `Accept-Ranges: bytes`, 1-year immutable caching, and `nosniff`. In `About.tsx`, enforced `muted`/`defaultMuted`, tracked user pause intent (`isManuallyPausedRef`), paused on `visibilitychange`, and suspended off-screen playback via `IntersectionObserver` (`rootMargin: "300px"`). In `CaseStudyView.tsx`, built a custom glassmorphic scrubbing bar, auto-hiding HUD, fullscreen toggle, and ended-state thumbnail replay overlay.
- **Source Proof:** `app/api/video/route.ts::GET`, `components/About.tsx::togglePlayPause`, `components/case-study/CaseStudyView.tsx::handleSeekClick`, `handleReplay`, `toggleFullscreen`.
- **Verified Outcome:** Zero local MP4 bundle weight, instant byte-range seeking across 4 statically generated `/work/[slug]` reels (`17` slug aliases), and automatic off-screen GPU suspension; client inquiry lift `[NEEDS AWAIS METRIC]`.

#### Hard Problem 10 — Extension-Proof React 19 Hydration & Bandwidth-Gated Three.js Workstation

- **Problem:** Third-party browser extensions inject child `<div>`s into positioned media wrappers causing React 19 hydration crashes that `suppressHydrationWarning` cannot hide, while loading a GLB 3D workstation eagerly hurts mobile connections and risks GPU leaks across route changes.
- **Code-Backed Solution:** Added targeted `hasMounted` client-mount guards around extension-sensitive media wrappers (`Hero.tsx`, `Work.tsx`, `FAQ.tsx`) while keeping SEO headings/copy fully SSR'd and matching initial inline styles to GSAP `fromTo()` start states (`gsap.context` + `ctx.revert()`, `useServiceHover.ts` spotlight dimming). Isolated `/contact`'s R3F `Computer` workstation behind `next/dynamic(..., { ssr: false })`, a `250px` `IntersectionObserver`, `navigator.connection` slow-network **Fast-Load Lite Mode**, adaptive `dpr`, and unmount `WebGLCleaner` geometry/material/`gl` disposal.
- **Source Proof:** `components/Hero.tsx::Hero`, `components/Work.tsx::Work`, `hooks/useServiceHover.ts::useServiceHover`, `components/contact-page/ContactPageSection.tsx`, `ContactExperience.tsx::WebGLCleaner`, `Computer.tsx::Computer`.
- **Verified Outcome:** Zero hydration crashes under DOM-mutating extensions, `0` Three.js bytes on `/` or `/work/[slug]`, and `100` SEO / `100` Best Practices on local Lighthouse `13.4.0` audit (`[NEEDS AWAIS METRIC]` for live production Lighthouse).

### Portfolio Case-Study Structural Mapping (For `src/config/portfolio-data.ts`)

- **Standalone Act 4 Italic Pull-Quote (`caseStudy.highlights[0]`):**
  > `"Standardized single-ticker GSAP/Lenis choreography, zero-cookie Supabase telemetry, Edge private-Blob video streaming, and viewport-gated R3F 3D desks across five independent commercial builds totaling 311 core modules and 39,176 LOC."`
- **`caseStudy.tradeOffs` (Exactly 3 Cards):**
  1. **`Single-Ticker Smooth Scroll (Lenis + GSAP)`** — _Decision:_ `Disabled independent Lenis RAF loops and drove __Lenis__ inside **gsap.ticker** (ScrollTrigger.update, plus lagSmoothing(0) on Nexar Dispatch & Mr. Dentist and scrollerProxy on DB10).` | _Impact:_ `Eliminated *pin-jump artifacts* across 9 × 100vh career splits, ==3× 400vh== highway sequences, and desktop card decks.`
  2. **`Viewport-Gated WebGL & Edge Media Isolation`** — _Decision:_ `Isolated R3F 3D workstations strictly to /contact via __next/dynamic (ssr: false)__, 250px IntersectionObserver, frameloop="demand", and slow-network Lite Mode while streaming Saif's MP4 masters through a **Vercel Edge Blob proxy**.` | _Impact:_ `==0 Three.js bytes== on landing routes, ==0 local MP4 repo bloat==, and deterministic GPU disposal on unmount.`
  3. **`Zero-Cookie First-Party Telemetry & Fallbacks`** — _Decision:_ `Replaced third-party analytics/heatmap bloat on **Lotessa** with Web Storage __UUID session telemetry__ writing to Supabase PostgreSQL alongside instant local CMS fallback state.` | _Impact:_ `==0 analytics cookies==, zero blank-screen CMS waits, and ==10 live Recharts views== inside an 11-tab admin console.`
- **`narrative.challenge` (2 Paragraphs, `EditorialRichText`):**
  1. `Creative marketing builds routinely polarize into two failure modes: agency showpieces that dazzle on high-end laptops while **dropping frames, leaking WebGL memory, and breaking mobile touch ergonomics**; or safe templates that ship quickly but fail to *differentiate the brand* or measure real funnel behavior without heavy third-party trackers.`
  2. `Across **five distinct sectors** — archival sports heritage, US freight dispatch, UK GLP-1 healthtech, luxury cosmetic dentistry, and DaVinci Resolve video post-production — each client demanded a completely distinct visual language backed by *production-grade frontend architecture*, clean lead pipelines, and zero-bloat media delivery.`
- **`narrative.goals` (4 Numbered Objectives, `EditorialRichText`):**
  1. `Synchronize __Lenis smooth scroll__ and **GSAP ScrollTrigger** inside one deterministic ticker loop while branching heavy pinned scenes cleanly for mobile touchscreens.`
  2. `Keep high-frequency hover physics (__Framer Motion useMotionValue__, RAF-lerped cursors, magnetic tilts) off React's render path for ==0 unnecessary hover re-renders==.`
  3. `Replace heavy third-party trackers on **Lotessa** with ==zero-cookie UUID== Supabase telemetry (10 tables, 11-tab Recharts CMS) and stream **Saif's** reels via a private __Vercel Edge Blob proxy__.`
  4. `Isolate interactive **React Three Fiber** 3D workstations behind IntersectionObserver, frameloop="demand", and bandwidth-aware Lite Mode fallbacks so landing routes stay fast.`
- **`narrative.approach` (2 Paragraphs, `EditorialRichText`):**
  1. `On **DB10** (65 src/ files, ==7,277 LOC==), we drove Lenis 1.3 (autoRaf: false) inside __gsap.ticker__ with scrollerProxy, pairing responsive quadratic-Bézier SVG video masks (Hero.tsx), a *9-chapter sticky career split* with floating PiP footage, and live ==4-locale i18next== (EN · NL · IT · FR). On **Nexar Dispatch** (67 files, ==6,830 LOC==), we choreographed ==3× 400vh== GSAP ScrollTrigger scenes — headlined by a top-down MotionPathPlugin highway counter-pan — plus a 3D rotateX Rolodex and an on-demand /contact **R3F 3D Desk**.`
  2. `On **Lotessa** (94 src/ files, ==11,063 LOC==), we modernized a __10-table Supabase__ platform with hardened RLS migrations, a companion Deno Resend Edge Function, zero-re-render useMotionValue 3D Bento cards, and ==0-cookie UUID telemetry== powering an **11-tab Recharts CMS**. On **Mr. Dentist** (61 app files, ==7,775 LOC==), we engineered a zero-runtime dual-theme (data-brand-theme) hospitality clinic with split-word GSAP procedure portals and a desktop-pinned *Before/After clip-path card deck*. On **Saif's Video Portfolio** (28 core modules, ==6,277 LOC==), we combined an Edge private **Vercel Blob** byte-range video proxy, GSAP clip-path choreography, 7 JSON-LD schemas, and a bandwidth-gated **R3F 3D Desk**.`
- **`narrative.results` (4 Bullets, `EditorialRichText` — zero invented KPIs):**
  1. `Delivered ==5 production builds== across ==5 industries== totaling **311 core source modules (39,176 LOC)** with zero cross-project template recycling.`
  2. `Locked single-ticker scroll choreography across **DB10** (9-chapter pinned split + 4-locale i18next), **Nexar Dispatch** (==3× 400vh== MotionPath scenes), and **Mr. Dentist** (8 split-word portals + pinned BeforeAfterSlider deck).`
  3. `Shipped **Lotessa's** __10-table Supabase__ + ==0-cookie UUID telemetry== platform (11-tab, 10-chart Recharts CMS) and **Saif's** __Edge private-Blob__ byte-range video proxy with 0 local MP4 bundle weight.`
  4. `Enforced strict WebGL discipline on **Nexar Dispatch** and **Saif Portfolio** (0 Three.js bytes on /, 250px IntersectionObserver, frameloop="demand" / Lite Mode, and unmount GPU disposal) — business conversion & live CWV metrics tracked under [NEEDS AWAIS METRIC].`

---

## 5. UI/UX, Motion Tokens & Luxury Video Palette (For Saif's `#07080D` Obsidian Edit)

### Consolidated 5-Site Design, Motion & Studio Rim-Lighting Matrix

> Apply **restrained Apple Keynote studio rim-lighting** (`8%–14%` opacity radial edge bloom behind tilted glass frames on `#07080D` Deep Obsidian) — never loud neon.

| Build (Tab `id`)                 | Typography (Code-Verified)                                                                 | Primary Motion Engines & Signature Physics                                                                                                                                       | Native Canvas Contrast                                                       |       Rim Accent 1 (Primary)        |        Rim Accent 2 (Secondary)        | Brand Logo Path Inside Repo & SVG Status                                                                                                                                              |
| :------------------------------- | :----------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :---------------------------------: | :------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **1. DB10** (`db10`)             | **`Telegraph Ultrabold`** (`800` + oblique) · **`Neue Machina`** (`400`/`800`)             | Lenis `1.3` (`duration: 1.8`, `autoRaf: false`) + GSAP `3.14` (`+6000px` / `+4000px` scrub `1.5`, `9×100vh` pin) + Framer `NavModal` (`[0.22,1,0.36,1]`)                         | High-key Light (`#FFFFFF` / `#F4EEE9`) + `#4C0E12` curtain                   | **`#4C0E12`** _(Highbury Burgundy)_ | **`#9C824A`** _(Heritage Brass Gold)_  | **SVG READY:** `db10/public/images/favicon.svg` (tight white `#fff` mark, `2.2 KB`) + `logos-01.svg` / `logos-03.svg`                                                                 |
| **2. Nexar Dispatch** (`nexar`)  | **`Montserrat`** (`800/900` display) · **`Instrument Sans`** (`400–700`) · `Georgia` rates | Lenis `1.3.26` (`lagSmoothing(0)`) + GSAP `3.15` (`3× 400vh` `scrub: 1`, `MotionPathPlugin`, `back.out(2)`) + Framer 3D `rotateX` Rolodex + R3F `/contact`                       | Pitch-Black (`#000000` + `2%` grain + dark emerald glass)                    |   **`#50C878`** _(Nexar Emerald)_   | **`#0B3D2E`** _(Deep Forest Emerald)_  | **PNG-only:** `public/longForm-colored-logo.png` (`1.03 MB`), `public/longForm-white-logo.png` (`188 KB`), `public/shortForm-white-logo.png` _(vector-trace if stroke reveal needed)_ |
| **3. Lotessa** (`lotessa`)       | **`Antonio`** (`700` display) · **`Sora`** (`100–800` body/UI) · `Comfortaa`               | Framer Motion `12.38` (`useMotionValue` `±3°` 3D Bento, `stiffness: 100`, `damping: 20`) + GSAP `3.14` (`ArticleDialog` `0.45s`, `TrackingButton` press)                         | Luminous Clinical Light (`#F6F8F7` / `#FFFFFF`, `#1A2D2B` ink)               |   **`#2FB4A5`** _(Clinical Teal)_   |      **`#FF8A73`** _(Warm Coral)_      | **PNG-only:** `public/lovable-uploads/69f7fc17-c67d-4671-ade7-a76320c0adb8.png` (`644×120` dark navy) + `heart.png` _(trace inverted white + `#2FB4A5` SVG for `#07080D`)_            |
| **4. Mr. Dentist** (`mrdentist`) | **`EB Garamond`** (`400–700` serif) · **`Plus Jakarta Sans`** (`300–800` UI)               | Lenis `1.3.26` (`lagSmoothing(0)`) + GSAP `3.15` (`ServicesRowAccordion` `0.6s` split-word portals, `matchMedia` pinned card deck) + `clip-path` slider + `mix-blend` RAF cursor | Alternating Warm Linen (`#FCF9F6`) & Deep Navy (`#071624`)                   |   **`#1488CC`** _(Cerulean Blue)_   | **`#C4A96A`** _(Champagne Ochre Gold)_ | **PNG-only:** `public/images/brand/mr-dentist-logo.png` (`772×192`), `mr-dentist-icon.png` _(higher-res alt in `context/mr-dentist/logo/`)_                                           |
| **5. Saif Portfolio** (`saif`)   | **`Agrandir`** (`100–900` `.otf` brutalist display) · **`Inter`** (`swap`) · System Mono   | GSAP `3.15` (`0.95s power4.out` char clip-path, `350px` magnetic 3D shapes, `±7.5°` 3D bento, `0.2` row spotlight) + Framer `12.42` + Lottie + R3F `/contact`                    | Iridescent Pastel Mesh (`group-204.png`) + `#000000`/`#121212` cinema frames | **`#6366F1`** _(Editorial Indigo)_  |  **`#F59E0B`** _(Studio Amber Gold)_   | **PNG-only:** `public/images/logo.png` (`2049×466` black stencil `SAIF°`) + `tab-logo.png` _(1-click vector trace to SVG)_                                                            |

### Raw Vault Logo Export Checklist (`04-raw-60fps-captures/conversion-motion-lab/`)

- `db10-logo.svg` ← copy `db10/public/images/favicon.svg` (and optional `logos-03.svg`)
- `nexar-logo-colored.png` + `nexar-logo-white.png` ← copy `public/longForm-colored-logo.png` & `public/longForm-white-logo.png`
- `lotessa-logo.png` ← copy `public/lovable-uploads/69f7fc17-c67d-4671-ade7-a76320c0adb8.png` (trace white + `#2FB4A5` SVG for dark obsidian slates)
- `mr-dentist-logo.png` ← copy `public/images/brand/mr-dentist-logo.png`
- `saif-logo.png` ← copy `public/images/logo.png` (invert/trace white stencil SVG for dark obsidian slates)

---

## 6. Visual Asset Inventory, Screenshot Audit & Unified Video Tier Blueprint

### A. Complete Audit of All 10 Existing WebPs + Every `NEW GAP` Screenshot (`public/assets/projects/conversion-motion-lab/`)

| File                                                     | Build            | Current Specs / Coverage                                                                                             |              Verdict              | Exact Action Required                                                                                                                                                                    |
| :------------------------------------------------------- | :--------------- | :------------------------------------------------------------------------------------------------------------------- | :-------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `db10-journey.webp`                                      | DB10             | `81.8 KB` · `DesktopCareerHighlights` (`JOURNEY` + Arsenal portrait + floating `Artistic.mp4` PiP)                   | **`KEEP` _(Optional Recapture)_** | Usable immediately; optionally recapture edge-to-edge native `16:10` to drop top/bottom warm-gray matte bars.                                                                            |
| `db10-artist.webp`                                       | DB10             | `51.2 KB` · `TheArtistSection` (Ajax photos over `footballfield.svg` pitch art)                                      |    **`KEEP`** _(fix caption)_     | Keep image; update caption to `TheArtistSection` diagonal reveals + pitch canvas (move Bézier mask copy to `db10-hero.webp`).                                                            |
| `db10-nav.webp`                                          | DB10             | `37.4 KB` · Full-bleed `#4C0E12` `NavModal` visibly showing `EN NL IT FR` + 3 `NewsCard`s                            | **`KEEP` _(Optional Recapture)_** | Fix tag/caption to live **4-locale `EN · NL · IT · FR` (`i18next`)**; optionally recapture edge-to-edge `16:10` without matte bars.                                                      |
| **`db10-hero.webp`**                                     | DB10             | _Missing_ — `Hero.tsx` (`THE ICEMAN`, looping `Hero.mp4`, top-right quadratic-Bézier SVG cutout, `DB10 Shop`)        |   **`NEW GAP` (High Priority)**   | Capture native `16:10` on `http://localhost:5173/` at `scrollY = 0` (`~2s` post-load settle).                                                                                            |
| `nexar-hero.webp`                                        | Nexar            | `1600×1000` (`64.8 KB`) · `/` obsidian hero + red semi truck + emerald glow                                          |            **`KEEP`**             | Clean native `16:10`; zero defects.                                                                                                                                                      |
| `nexar-highway.webp`                                     | Nexar            | `1600×1000` (`65.4 KB`) · `/` `RoadJourney.tsx` rotated S-curve highway (`~85%` progress)                            |            **`KEEP`**             | Clean native `16:10`; crisp top-down truck + emerald milestone glow.                                                                                                                     |
| `nexar-workflow-tall.webp`                               | Nexar            | `1390×2106` (`86.6 KB`, `0.66:1` tall) · `/` `HowItWorks.tsx` 4 onboarding steps + 2D truck + clipped `NEXAR`        |      **`CONFINE TO STORY`**       | Keep **strictly in `storyChapters` (`isTallScroll: true`)**; remove false `"detention recovery"` & `"R3F Contact Desk"` copy; replace carousel slot 3 with `nexar-contact-3d.webp`.      |
| **`nexar-contact-3d.webp`**                              | Nexar            | _Missing_ — `/contact` R3F 3D Executive Desk (`Computer_Desk.FBX` + emerald lighting) + form                         |   **`NEW GAP` (High Priority)**   | Capture native `16:10` (`1600×1000`) on `http://localhost:3000/contact` to visually prove the R3F 3D desk claim. _(Optional bonus: `nexar-equipment-rail.webp`.)_                        |
| `lotessa-hero.webp`                                      | Lotessa          | `1600×1000` (`67.5 KB`) · Clipped bottom `"DOWNLOAD THE APP"`, removed legacy store badges, right scrollbar sliver   |          **`RECAPTURE`**          | Recapture clean `16:10` on `http://localhost:8080/#/` with scrollbars hidden and full above-the-fold CTAs intact.                                                                        |
| `lotessa-bento.webp`                                     | Lotessa          | `1600×1000` (`71.4 KB`) · Full 6-card `LibrarySection` Bento grid with `#2FB4A5` `GLP-1` highlights                  |            **`KEEP`**             | Clean, zero PII, matches live `LibrarySection.tsx` (optional tighter crop during session).                                                                                               |
| **`lotessa-admin-cms.webp`**                             | Lotessa          | _Missing_ — `/#/admin-dashboard` `Overview` tab showing Recharts Pie/Line/Bar funnel visualizations                  |   **`NEW GAP` (High Priority)**   | Capture `16:10` on `/#/admin-dashboard` scrolled cleanly below the Debug card so **zero PII/names/emails** appear. _(Optional bonus: `lotessa-article-modal.webp`.)_                     |
| `mrdentist-hero.webp`                                    | Mr. Dentist      | `78.8 KB` · `HeroSection` + `Navbar` — thick gray letterbox bars + stray white bubble cursor over `"CONTACT"`        |          **`RECAPTURE`**          | Recapture clean edge-to-edge `16:10` on `http://localhost:3000/` with mouse parked off-viewport.                                                                                         |
| `mrdentist-video.webp` → **`mrdentist-procedures.webp`** | Mr. Dentist      | `44.3 KB` · Actually shows `ServicesRowAccordion` (`/01 Crowns & Bridges`), NOT a video; has gray bars + navbar crop |      **`REPLACE & RENAME`**       | Delete/replace `mrdentist-video.webp` with clean `16:10` **`mrdentist-procedures.webp`** framing 2–3 dark-navy rows with `/02 Dental Implants` or `/01 Crowns & Bridges` expanded.       |
| **`mrdentist-transformations.webp`**                     | Mr. Dentist      | _Missing_ — `#transformations` pinned GSAP card deck + pointer-captured gold `BeforeAfterSlider`                     |   **`NEW GAP` (High Priority)**   | Capture native `16:10` on `#transformations` (`Case 01`, slider at `~48%` showing `Before`/`After` badges cleanly).                                                                      |
| **`saif-hero.webp`**                                     | **Saif (Tab 5)** | _Missing_ — `/` `SAIF°` header + staggered `WHERE / RAW CLIPS / BECOMES / CINEMATICS` + 3 metallic 3D shapes         |     **`NEW GAP` (Mandatory)**     | Capture native `16:10` on live **`https://saiflatif.me/`** at `scrollY = 0` (`~2.5s` post-load after Lottie preloader settles).                                                          |
| **`saif-showreel.webp`**                                 | **Saif (Tab 5)** | _Missing_ — `/#section-about-me` editorial split + live Edge-streamed `16:9` inline showreel                         |     **`NEW GAP` (Mandatory)**     | Capture native `16:10` on live **`https://saiflatif.me/#section-about-me`** paused on a vivid color-graded showreel frame (not a black fade).                                            |
| **`saif-case-study.webp`**                               | **Saif (Tab 5)** | _Missing_ — `/work/showreel` header pills + `16:9` cinema player with dark glassmorphic scrubber HUD                 |     **`NEW GAP` (Mandatory)**     | Capture native `16:10` on live **`https://saiflatif.me/work/showreel`** (`~140px` scroll, paused once so bottom scrubber HUD stays visible). _(Optional bonus: `saif-contact-3d.webp`.)_ |

### B. Unified Awais Local Startup & Capture Environment Guide

| Build              | Working Directory                                     | Dev Script                    | Default URL / Port                                                      | Key Capture Routes                                      | Environment / Auth / Capture Hygiene Notes (NO Secrets)                                                                                                                                                                                                                  |
| :----------------- | :---------------------------------------------------- | :---------------------------- | :---------------------------------------------------------------------- | :------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **DB10**           | `Office Projects\db-updated\db10`                     | `npm run dev`                 | `http://localhost:5173`                                                 | `/`                                                     | **100% offline/static.** Zero `.env`, zero backend; local `Hero.mp4` + `Artistic.mp4` + 4 locales load directly from `public/`.                                                                                                                                          |
| **Lotessa**        | `Office Projects\Lotessa-updated\lotessa-style-guide` | `npm run dev`                 | `http://localhost:8080`                                                 | `/#/`, `/#/article/1`, `/#/admin-dashboard`             | Boots with zero `.env` + instant fallback copy. For `/#/admin-dashboard`, sign in locally via `AdminLogin.tsx` and **film ONLY PII-free `Overview` Recharts & CMS tabs** (never expose `Contacts`/`Waitlist`/`Reports` rows or Debug summary card).                      |
| **Nexar Dispatch** | `Office Projects\nexar-dispatch`                      | `npm run dev`                 | `http://localhost:3000`                                                 | `/`, `/contact`, `/about`                               | Zero DB/auth needed. Wait `~2s` on `/` (`road-bg.png` is `7.7 MB`). On `/contact`, type synthetic copy only without submitting EmailJS.                                                                                                                                  |
| **Mr. Dentist**    | `Office Projects\novasmile`                           | `npm run dev`                 | `http://localhost:3000`                                                 | `/` (`#services-suite`, `#transformations`)             | Zero `.env`/DB/auth (`blue-gold` default). Park pointer off-canvas for static screenshots so `InteractiveBubbleCursor` leaves no dot.                                                                                                                                    |
| **Saif Portfolio** | `Personal Projects\saif-portflio`                     | `npm run dev` _(or live URL)_ | **`https://saiflatif.me/`** _(local `localhost:3000` needs Blob token)_ | `/`, `/#section-about-me`, `/work/showreel`, `/contact` | **LIVE URL RECOMMENDED:** `GET /api/video` proxies private `@vercel/blob` MP4s (requires local Blob token if run locally). Capture directly on **`https://saiflatif.me/`** so all 4 Edge-cached reels play smoothly at `60fps`; wait `2.5s` for Lottie `Preloader` wipe. |

### C. Unified Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/conversion-motion-lab/`)

> **Capture Standard:** `60fps` CFR, clean Incognito viewport (no extensions/bookmarks/scrollbars), framed inside the **central `88%` safe zone (`6%` margin)** — Desktop `16:9` (`2560×1440` or `1920×1080` at `DPR=2`), Mobile `402×874` (`DPR=3`). Use strictly synthetic English inputs.

| Clip Filename                                     | Build       |   Orientation    | Exact Choreography & Synthetic Inputs                                                                                                                                                                                                                       | Mapped Video Tier(s)                         |
| :------------------------------------------------ | :---------- | :--------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------- |
| `db10-01-hero-morph-desktop.mp4`                  | DB10        |  Desktop `16:9`  | Hard-reload `/` (`THE ICEMAN` reveal over `Hero.mp4` inside top-right Bézier cutout) → scroll down as white `DB10` morphs center-to-top-left burgundy into staircase stat cards (`~6s`).                                                                    | `Tier 1A`, `Tier 1B`                         |
| **`db10-02-career-split-desktop.mp4`**            | DB10        |  Desktop `16:9`  | Continuous smooth scroll across `DesktopCareerHighlights` (`JOURNEY` → `1988` → `1995` → `1998` → `2004`) showing pinned portrait crossfade (`700ms`) + floating `Artistic.mp4` PiP (`~7s`).                                                                | **`Tier 2` (Beat #1)**, `Tier 1A`            |
| `db10-03-quote-and-nav-desktop.mp4`               | DB10        |  Desktop `16:9`  | Scrub horizontal `GiantTextSection` → open full-bleed `#4C0E12` `NavModal` → toggle `NL` → `EN` live `i18next` (`~6s`).                                                                                                                                     | `Tier 1A`                                    |
| `db10-04-mobile-journey-402x874.mp4`              | DB10        | Mobile `402×874` | Touch-scroll mobile Hero cutout through `MobileLegend` into `MobileCareerHighlights` vertical burgundy-to-gold scrubbed timeline (`~6s`).                                                                                                                   | `Tier 1A` (iPhone)                           |
| `nexar-01-hero-spotlight-desktop.mp4`             | Nexar       |  Desktop `16:9`  | `/` hero stagger → diagonal cursor sweep triggering radial emerald spotlight mask & grid illumination (`3–4s`).                                                                                                                                             | `Tier 1A`                                    |
| **`nexar-02-highway-motionpath-desktop.mp4`**     | Nexar       |  Desktop `16:9`  | Continuous smooth scroll through `RoadJourney.tsx` (`400vh`) from top bend through middle hairpin as top-down semi auto-rotates across `Smarter Load Matching` → `Always in the Loop` → `Paid On Time` (`6–8s`).                                            | **`Tier 2` (Beat #2)**, `Tier 1A`, `Tier 1B` |
| `nexar-03-services-equipment-rolodex-desktop.mp4` | Nexar       |  Desktop `16:9`  | Continuous scroll across `ServicesShowcase` horizontal rail → `ServicesDetail` equipment cards → `ProcessStack` 3D `rotateX` Rolodex (`6–8s`).                                                                                                              | `Tier 1A`                                    |
| `nexar-04-contact-3d-desk-desktop.mp4`            | Nexar       |  Desktop `16:9`  | `/contact` smooth mouse orbit drag on emerald-lit R3F Executive Desk + type synthetic inquiry (`Marcus Vance` / `dispatch@example.com` / `"Operating 3 dry vans on Midwest-Southeast lanes, looking for dedicated dispatch."`, no submit) (`4–5s`).         | `Tier 1A`, `Tier 2` alt                      |
| `nexar-05-mobile-highway-flow.mp4`                | Nexar       | Mobile `402×874` | Vertical touch scroll through `MobileHero` → `MobileRoadJourney` emerald vertical line fill + truck pin (`5–6s`).                                                                                                                                           | `Tier 1A` (iPhone)                           |
| **`lotessa-01-hero-bento-desktop.mp4`**           | Lotessa     |  Desktop `16:9`  | `/#/` spring hero + dual iPhone tracker → scroll to `LibrarySection` → diagonal cursor sweep across Featured `2×2` & sibling cards (`±3°` `useMotionValue` tilt + `#2FB4A5` highlights) → click into GSAP slide-in `ArticleDialog` (`~7s`).                 | **`Tier 2` (Beat #3)**, `Tier 1A`, `Tier 1B` |
| `lotessa-02-recharts-cms-desktop.mp4`             | Lotessa     |  Desktop `16:9`  | `/#/admin-dashboard` (`Overview` tab, scrolled cleanly onto Recharts Pie/Line/Bar grid with **zero PII visible**) → switch to `Hero Content` CMS tab (`~5s`).                                                                                               | `Tier 1A`, `Tier 2` alt                      |
| `lotessa-03-contact-footer-desktop.mp4`           | Lotessa     |  Desktop `16:9`  | `ContactSection` teal underline input focus (`Claire Bennett` / `claire.bennett@example.co.uk` / `"Interested in publishing UK clinician guidance in the Lotessa Library."`, no submit) + kinetic footer social icons (`~5s`).                              | `Tier 1A`                                    |
| `lotessa-04-mobile-flow.mp4`                      | Lotessa     | Mobile `402×874` | Mobile hero → toggle teal drawer → scroll stacked Library cards → tap responsive `ArticleDialog` (`~6s`).                                                                                                                                                   | `Tier 1A` (iPhone)                           |
| `novasmile-01-hero-to-metrics-desktop.mp4`        | Mr. Dentist |  Desktop `16:9`  | Fresh `/` load (GSAP hero stagger) → Lenis smooth scroll into dark-navy `TrustMetricsSection` & marquee (`5–6s`).                                                                                                                                           | `Tier 1A`                                    |
| **`novasmile-02-accordion-portal-desktop.mp4`**   | Mr. Dentist |  Desktop `16:9`  | Dark-navy `ServicesRowAccordion`: smooth hover sweep across `/01 Crowns & Bridges` → `/02 Dental Implants` → `/08 Porcelain Veneers` showing split-word `260px` photo portals, halo pop, and SVG wireframes (`6–8s`).                                       | **`Tier 2` (Beat #4)**, `Tier 1A`, `Tier 1B` |
| `novasmile-03-transformations-slider-desktop.mp4` | Mr. Dentist |  Desktop `16:9`  | `#transformations` drag gold `BeforeAfterSlider` (`20% → 85% → 50%` with `DRAG` blend cursor) → scroll into pinned GSAP card-deck stack (`7–9s`).                                                                                                           | `Tier 1A`, `Tier 2` alt                      |
| `novasmile-04-booking-modal-desktop.mp4`          | Mr. Dentist |  Desktop `16:9`  | Click `"Book Implant Consultation"` → `BookingModal` (`Tomorrow`, `11:15 AM`, `"Gentle & Anxiety-Free Care"`, `Claire Bennett` / `(210) 555-0148` / `claire.bennett@example.com` → `"Reservation Received"`) (`5–6s`).                                      | `Tier 1A`                                    |
| `novasmile-05-mobile-flow.mp4`                    | Mr. Dentist | Mobile `402×874` | Mobile hero → 3-col `SmileHookSection` → tap `/01 Crowns & Bridges` → finger-drag `BeforeAfterSlider` (`6–7s`).                                                                                                                                             | `Tier 1A` (iPhone)                           |
| **`saif-01-hero-reel-desktop.mp4`**               | Saif        |  Desktop `16:9`  | Live `https://saiflatif.me/` hard reload (dark Lottie preloader wipe → GSAP `WHERE RAW CLIPS BECOMES CINEMATICS` char clip-path reveal) → circular cursor weave repelling 3 metallic shapes → smooth scroll into live auto-playing `16:9` showreel (`~7s`). | **`Tier 2` (Beat #5)**, `Tier 1A`, `Tier 1B` |
| `saif-02-services-work-case-desktop.mp4`          | Saif        |  Desktop `16:9`  | Hover `#section-services` (`01`→`05` sibling dimming `0.2`) → `#section-work` magnetic tilt → click `/work/showreel` → scrub glassmorphic player HUD + hover 3D bento cards (`~8s`).                                                                        | `Tier 1A`, `Tier 2` alt                      |
| `saif-03-contact-3d-desktop.mp4`                  | Saif        |  Desktop `16:9`  | `/contact` smooth `OrbitControls` drag on Three.js studio desk + type synthetic brief (`Marcus Vance` / `marcus@example.com` / `"60s architectural launch film edit & DaVinci Resolve color grade for Q4 release."`, no submit) (`4–5s`).                   | `Tier 1A`                                    |
| `saif-04-mobile-flow.mp4`                         | Saif        | Mobile `402×874` | Mobile staircase hero → frosted mobile navbar → inline showreel + FAQ accordion + dark fullscreen mobile menu (`~6s`).                                                                                                                                      | `Tier 1A` (iPhone)                           |

### D. Locked Tier 2 Silent Micro UI Loop Blueprint (`conversion-motion-lab-loop.mp4` — Single `6.60s` Silent `60fps` Rhythmic 5-Beat Montage)

> **Master Spec:** Single silent `60fps` seamless loop (`6.60s` total — inside the locked `6–8s` window) mapped to `PortfolioProject.microLoopUrl`. Uses a **Light → Dark → Light → Dark → Iridescent-to-Cinema** rhythmic tonal cadence over `#07080D` Deep Obsidian so every `~1.3s` beat hits with instant visual contrast and loops seamlessly back to `0.00s`.

|     Beat & Timecode      | Duration | Build              | Source Raw Clip                             | Exact Motion Choreography Inside Cut                                                                                                                                                                                                       | Saif Rim-Light Hexes (`8%–14%` on `#07080D`) | Transition Into Next Beat                                                              |
| :----------------------: | :------: | :----------------- | :------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------: | :------------------------------------------------------------------------------------- |
| **Beat 1** `0.00s–1.30s` | `1.30s`  | **DB10**           | `db10-02-career-split-desktop.mp4`          | High-key editorial white split scrolling `JOURNEY` → `1995/1998` as the sticky Arsenal portrait crossfades (`700ms`) behind the live floating `Artistic.mp4` PiP reel.                                                                     |            `#4C0E12` + `#9C824A`             | Match-velocity upward whip cut into dark asphalt highway                               |
| **Beat 2** `1.30s–2.60s` | `1.30s`  | **Nexar Dispatch** | `nexar-02-highway-motionpath-desktop.mp4`   | `RoadJourney.tsx` mid-highway hairpin sweep (`progress 0.35 → 0.65`): top-down semi auto-rotates around the S-curve as `#50C878` illuminates `Always in the Loop`.                                                                         |            `#50C878` + `#0B3D2E`             | Hard rhythmic light/dark inversion cut to clinical sage Bento                          |
| **Beat 3** `2.60s–3.90s` | `1.30s`  | **Lotessa**        | `lotessa-01-hero-bento-desktop.mp4`         | `0.8s` diagonal cursor sweep across the 6-card `LibrarySection` (`±3°` `useMotionValue` tilt + `#2FB4A5` `GLP-1` highlights) → `0.5s` crisp click sliding in GSAP `ArticleDialog` with sticky iPhone tracker.                              |            `#2FB4A5` + `#FF8A73`             | Horizontal motion-match cut (following `ArticleDialog` slide) into deep navy accordion |
| **Beat 4** `3.90s–5.25s` | `1.35s`  | **Mr. Dentist**    | `novasmile-02-accordion-portal-desktop.mp4` | `ServicesRowAccordion` on `#071624` dark navy: `EB Garamond` words split open over `0.65s` revealing the expanding `260px` photo portal, de-zooming image, halo dot (`back.out(2)`), and geometric wireframes.                             |            `#1488CC` + `#C4A96A`             | Crisp kinetic punch cut into iridescent brutalist hero                                 |
| **Beat 5** `5.25s–6.60s` | `1.35s`  | **Saif Portfolio** | `saif-01-hero-reel-desktop.mp4`             | `0.65s` GSAP `power4.out` per-character clip-path snap (`WHERE RAW CLIPS BECOMES CINEMATICS`) with magnetic 3D shapes → `0.70s` rapid downward scroll into the live Edge-streamed `16:9` inline showreel ("video-inside-video" crescendo). |            `#6366F1` + `#F59E0B`             | Match-scroll upward wipe back to Beat 1 (`DB10` `0.00s` seamless loop)                 |

### E. Tier 1A / Tier 1B / Tier 3 Edit Scope

- **Tier 1A (`showreel-full.mp4` — `30–45s` Master Showreel):** Owns a `4.5–5.5s` high-velocity multi-industry montage sprint combining 4–5 rapid desktop beats (`0.8–1.0s` each) paired with angled floating iPhone `402×874` overlays (`db10-04`, `nexar-05`, `novasmile-05`, `saif-04`) to prove responsive breadth across 5 industries.
- **Tier 1B (`showreel-widget-6s.mp4` — `5–6s` Silent Widget Teaser):** Contribute one `1.2s` magnetic highlight cut — primary pick: **`nexar-02-highway-motionpath-desktop.mp4`** mid-hairpin sweep (alternate: **`novasmile-02-accordion-portal-desktop.mp4`** split-word portal) keeping the bottom-left widget safe zone unobstructed.
- **Tier 2 (`conversion-motion-lab-loop.mp4`):** The locked `6.60s` 5-beat silent loop detailed in Section 6D above.
- **Tier 3 (`walkthrough` + `.vtt`):** **`N/A`** — Covered by Tier 2 5-Beat Micro-Loop + Tier 1A/1B Showreel (Tier 3 narrated walkthroughs are reserved strictly for the Top 3 Flagships: `Zentris`, `Integri AI`, `AutoNexa`).

---

## 7. Portfolio, LinkedIn & Resume Copy Pack (Zero Hallucinations)

### A. Ready-to-Drop Schema Draft for `src/config/portfolio-data.ts` (`conversion-motion-lab`)

> Ready for `Execute content-06` once Awais completes the confirmation checklist and captures the `NEW GAP` WebPs.

#### 1. Top-Level Metadata & Finder `files[]` (Locked `githubUrl: ""`, 2 Approved Public Repos Inside `TLDR.txt`)

```ts
// Top-level overrides for id: "conversion-motion-lab"
name: "Conversion & Motion Lab — Five High-Converting Pages",
shortName: "Motion Lab",
tagline:
  "Five shipped conversion & editorial builds: DB10, Nexar Dispatch, Lotessa, Mr. Dentist & Saif's Video Portfolio",
role: "Lead Frontend, Motion & Full-Stack Engineer",
year: "2025–2026",
liveUrl: "https://saiflatif.me/", // Confirm preferred primary anthology URL during content-06
githubUrl: "", // LOCKED: 3 of 5 are private Office NDA repos; 2 public repos listed in files[] / case study
stack: [
  "Next.js 16",
  "React 18/19",
  "GSAP 3.15 + Lenis",
  "MotionPath & 3D",
  "Framer Motion",
  "React Three Fiber",
  "Supabase + Edge Blob",
  "Tailwind CSS v3/v4",
],
files: [
  {
    id: "lab-tldr",
    name: "TLDR.txt",
    icon: "/assets/apps/txt.png",
    fileType: "txt",
    paragraphs: [
      "A curated anthology of five shipped commercial and editorial web builds (311 core source modules, 39,176 LOC) pairing single-ticker GSAP/Lenis motion craft and viewport-gated React Three Fiber 3D scenes with lean serverless lead, video, and telemetry pipelines.",
      "Includes: DB10 (Dennis Bergkamp tribute with Lenis-in-GSAP-ticker sync, Bézier SVG cutout & 4-locale i18next), Nexar Dispatch (3x 400vh GSAP MotionPath freight journey & on-demand R3F Contact Desk), Lotessa (UK GLP-1 healthtech with 10 Supabase tables, zero-cookie UUID telemetry & 11-tab Recharts CMS), Mr. Dentist (dual-theme Next.js 16 clinic with split-word GSAP portals & pinned Before/After deck — public code: https://github.com/MuhammmadAwais/novasmile-main), and Saif Latif (DaVinci Resolve video portfolio with Edge private Vercel Blob streaming & bandwidth-gated R3F desk — live: https://saiflatif.me/ · public code: https://github.com/MuhammmadAwais/saif-portfolio).",
    ],
  },
  {
    id: "lab-db10",
    name: "DB10-Editorial.webp",
    icon: "/assets/apps/image.png",
    fileType: "img",
    imageUrl: "/assets/projects/conversion-motion-lab/db10-hero.webp",
  },
  {
    id: "lab-nexar",
    name: "Nexar-Dispatch.webp",
    icon: "/assets/apps/image.png",
    fileType: "img",
    imageUrl: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
  },
  {
    id: "lab-lotessa",
    name: "Lotessa-Healthtech.webp",
    icon: "/assets/apps/image.png",
    fileType: "img",
    imageUrl: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
  },
  {
    id: "lab-saif",
    name: "Saif-Video-Portfolio.webp",
    icon: "/assets/apps/image.png",
    fileType: "img",
    imageUrl: "/assets/projects/conversion-motion-lab/saif-hero.webp",
  },
  {
    id: "lab-case-study",
    name: "Full case study",
    icon: "/assets/apps/folder.png",
    fileType: "casestudy",
  },
],
```

#### 2. Expanded 5-Tab `caseStudy.featureGroups[]` (`db10`, `nexar`, `lotessa`, `mrdentist`, `saif`)

```ts
featureGroups: [
  {
    id: "db10",
    label: "DB10 · Bergkamp",
    subtitle: "60fps archival editorial · 4-locale i18n",
    lineOne: "The",
    lineTwo: "Iceman",
    slides: [
      {
        id: "lb-db-1",
        image: "/assets/projects/conversion-motion-lab/db10-hero.webp",
        title: "Bézier SVG Cutout Hero & Looping Video",
        calloutTag: "SVG Q-Mask",
        calloutNote:
          "Responsive objectBoundingBox quadratic-Bézier mask carves the Hero video notch with zero JS resize listeners.",
        desktopSlot: "center-left",
        calloutSide: "right",
      },
      {
        id: "lb-db-2",
        image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
        title: "9-Chapter Sticky Career Split & PiP Reel",
        calloutTag: "Lenis + GSAP",
        calloutNote:
          "Driving Lenis 1.3 (autoRaf: false) inside gsap.ticker with scrollerProxy locks sticky splits & PiP video.",
        desktopSlot: "top-right",
        calloutSide: "left",
      },
      {
        id: "lb-db-3",
        image: "/assets/projects/conversion-motion-lab/db10-artist.webp",
        title: "The Artist Pitch Canvas & Contrast Chrome",
        calloutTag: "Editorial Pitch",
        calloutNote:
          "Diagonal useGSAP reveals over football-pitch line art paired with a scroll-reactive contrast-aware Navbar.",
        desktopSlot: "mid-right",
        calloutSide: "left",
      },
      {
        id: "lb-db-4",
        image: "/assets/projects/conversion-motion-lab/db10-nav.webp",
        title: "Full-Bleed Burgundy Nav & 4-Locale Runtime",
        calloutTag: "EN · NL · IT · FR",
        calloutNote:
          "Framer Motion curtain modal powered by live 4-locale i18next translation bundles (153 lines per locale).",
        desktopSlot: "bottom-left",
        calloutSide: "right",
      },
    ],
  },
  {
    id: "nexar",
    label: "Nexar Dispatch",
    subtitle: "3× 400vh GSAP motion & R3F contact desk",
    lineOne: "Nexar",
    lineTwo: "Dispatch",
    slides: [
      {
        id: "lb-nx-1",
        image: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
        title: "Obsidian Freight Operations Hero",
        calloutTag: "B2B Authority",
        calloutNote:
          "Pitch-black + emerald #50C878 hero with cursor-masked headline spotlight and staggered GSAP reveal.",
        desktopSlot: "center-left",
        calloutSide: "right",
      },
      {
        id: "lb-nx-2",
        image: "/assets/projects/conversion-motion-lab/nexar-highway.webp",
        title: "400vh Highway MotionPath Counter-Pan",
        calloutTag: "GSAP MotionPath",
        calloutNote:
          "Scroll-scrubbed top-down semi tracks a rotated 2882×1440 SVG highway synced to emerald milestones.",
        desktopSlot: "top-right",
        calloutSide: "left",
      },
      {
        id: "lb-nx-3",
        image: "/assets/projects/conversion-motion-lab/nexar-contact-3d.webp",
        title: "On-Demand WebGL Executive Contact Desk",
        calloutTag: "R3F 3D Desk",
        calloutNote:
          "Viewport-gated frameloop=\"demand\" R3F desk blending a vertex-merged FBX mesh with 5 procedural props.",
        desktopSlot: "bottom-left",
        calloutSide: "right",
      },
    ],
  },
  {
    id: "lotessa",
    label: "Lotessa · UK Health",
    subtitle: "GLP-1 aftercare & zero-cookie telemetry",
    lineOne: "UK",
    lineTwo: "Health",
    slides: [
      {
        id: "lb-lt-1",
        image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
        title: "UK GLP-1 Clinical Aftercare Launch",
        calloutTag: "10 Supabase Tables",
        calloutNote:
          "94-module React 18 + Vite 8 clinical platform backed by hardened RLS migrations and resilient CMS fallbacks.",
        desktopSlot: "center-left",
        calloutSide: "right",
      },
      {
        id: "lb-lt-2",
        image: "/assets/projects/conversion-motion-lab/lotessa-bento.webp",
        title: "6-Card 3D Clinical Bento & GSAP Reader",
        calloutTag: "0-Re-Render Tilt",
        calloutNote:
          "Framer Motion useMotionValue spring tilt cards with clinical keyword highlighting and slide-in ArticleDialog.",
        desktopSlot: "top-right",
        calloutSide: "left",
      },
      {
        id: "lb-lt-3",
        image: "/assets/projects/conversion-motion-lab/lotessa-admin-cms.webp",
        title: "11-Tab Recharts Telemetry & Live CMS",
        calloutTag: "0-Cookie UUID",
        calloutNote:
          "First-party Web Storage UUID analytics powering 10 Recharts views and 4 live content editors with zero cookies.",
        desktopSlot: "bottom-left",
        calloutSide: "right",
      },
    ],
  },
  {
    id: "mrdentist",
    label: "Mr. Dentist",
    subtitle: "Hospitality dental UX & GSAP choreography",
    lineOne: "Mr.",
    lineTwo: "Dentist",
    slides: [
      {
        id: "lb-md-1",
        image: "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
        title: "Dual-Theme Hospitality Clinical Hero",
        calloutTag: "Tailwind v4 Theme",
        calloutNote:
          "Zero-runtime data-brand-theme palette & warm EB Garamond spacing replace sterile dental clichés.",
        desktopSlot: "center-left",
        calloutSide: "right",
      },
      {
        id: "lb-md-2",
        image:
          "/assets/projects/conversion-motion-lab/mrdentist-procedures.webp",
        title: "Split-Word GSAP Procedure Portals",
        calloutTag: "GSAP 3.15 + SVG",
        calloutNote:
          "8 dark-navy rows split serif titles around expanding 260px image portals, halo dots & diamond wireframes.",
        desktopSlot: "top-right",
        calloutSide: "left",
      },
      {
        id: "lb-md-3",
        image:
          "/assets/projects/conversion-motion-lab/mrdentist-transformations.webp",
        title: "Pinned Before/After Card Deck",
        calloutTag: "MatchMedia + Clip",
        calloutNote:
          "Desktop ScrollTrigger stacking deck embeds pointer-captured CSS clip-path smile sliders & blend cursor.",
        desktopSlot: "bottom-left",
        calloutSide: "right",
      },
    ],
  },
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
          "Per-character clip-path reveals, ScrollTrigger parallax, and 350px cursor repulsion over mesh grain.",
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
          "Custom glassmorphic scrubber, replay overlay, 3D-tilting bento cards, and 7 Schema.org JSON-LD blocks.",
        desktopSlot: "bottom-left",
        calloutSide: "right",
      },
    ],
  },
],
```

#### 3. Expanded 5-Item `surfaces[]`, 5-Item `storyChapters[]`, `narrative` Counters & Homepage Card

- **`surfaces[]` (5 items):**
  1. `db10` — **DB10 (Dennis Bergkamp):** Archival sports editorial SPA (`65` `src/` files, `7,277` LOC) with Lenis-in-`gsap.ticker` + `scrollerProxy`, quadratic-Bézier SVG hero cutout, 9-chapter pinned career split, and live 4-locale `i18next`.
  2. `nexar` — **Nexar Dispatch:** Obsidian + emerald Next.js `16.3` freight platform (`67` files, `6,830` LOC) with 3× `400vh` GSAP sequences, 5-card 3D Rolodex, dual desktop/mobile trees, and an on-demand `/contact` R3F 3D Desk.
  3. `lotessa` — **Lotessa (UK GLP-1):** React `18` + Vite `8` clinical launch platform (`94` `src/` files, `11,063` LOC) backed by 10 Supabase PostgreSQL tables, zero-cookie UUID telemetry, Framer Motion `useMotionValue` 3D Bento cards, and an 11-tab / 10-Recharts CMS.
  4. `mrdentist` — **Mr. Dentist (NovaSmile):** Next.js `16.3` dual-theme hospitality clinic (`61` app files, `7,775` LOC) featuring 8 split-word GSAP procedure portals, a desktop-pinned `BeforeAfterSlider` card deck, and a context-aware 3-step booking modal (`https://github.com/MuhammmadAwais/novasmile-main`).
  5. `saif` — **Saif Latif (Video Editorial):** Next.js `16.2` video editor portfolio (`28` core files, `6,277` LOC) combining an Edge private `@vercel/blob` byte-range video proxy, GSAP clip-path choreography, 7 JSON-LD schemas, and a bandwidth-gated R3F 3D desk (`https://saiflatif.me/` · `https://github.com/MuhammmadAwais/saif-portfolio`).
- **`storyChapters[]` (5 items — `nexar-workflow-tall.webp` confined strictly here with corrected copy):**
  1. `lab-c1` (`db10-hero.webp` / `db10-journey.webp`) — **DB10 · Editorial Motion:** Single-ticker Lenis `1.3` (`autoRaf: false`) + `scrollerProxy`, responsive quadratic-Bézier Hero cutout, 9-chapter sticky career split, and live `EN · NL · IT · FR` `i18next`.
  2. `lab-c2` (`nexar-workflow-tall.webp`, `isTallScroll: true`) — **Nexar Dispatch · Scroll Story:** Pairs a 4-step carrier onboarding timeline (paperwork, first 2 free loads, VIP dispatch, lane-rate tracking) with 3× `400vh` GSAP sequences and a `/contact` R3F 3D Desk.
  3. `lab-c3` (`lotessa-admin-cms.webp` / `lotessa-hero.webp`) — **Lotessa · Telemetry + UX:** Zero-cookie Web Storage UUID telemetry across `94` modules (`11,063` LOC) and `10` Supabase tables feeding `10` Recharts visualizations inside an `11`-tab HashRouter CMS.
  4. `lab-c4` (`mrdentist-procedures.webp` / `mrdentist-hero.webp`) — **Mr. Dentist · Conversion:** Zero-runtime dual-theme clinical hospitality with `8` split-word GSAP portals, desktop-pinned `BeforeAfterSlider` deck, and anxiety-aware 3-step booking.
  5. `lab-c5` (`saif-hero.webp`) — **Saif Portfolio · Cinema + 3D:** Edge Runtime private Vercel Blob byte-range video proxy (`0` local MP4s), off-screen `IntersectionObserver` playback pause, `7` JSON-LD schemas, and bandwidth-gated Three.js studio desk.
- **`narrative.sidebarSummary` (`EditorialRichText`):**
  `"A curated anthology of ==five shipped builds== — **DB10**, **Nexar Dispatch**, **Lotessa**, **Mr. Dentist**, and **Saif's Video Portfolio** — uniting *single-ticker motion craft*, on-demand 3D, and zero-bloat backend pipelines."`
- **`narrative.stats` (5 items for Desktop Ledger):**
  1. `5` — `Shipped Client Builds`
  2. `39.2k` — `Verified Core LOC`
  3. `3× 400vh` — `Pinned GSAP Scenes`
  4. `10` — `Lotessa PG Tables`
  5. `0` — `Analytics Cookies`
- **`caseStudy.metrics` (3 compact KPIs):**
  1. `Shipped Builds`: `5 Industries`
  2. `Verified Scope`: `311 Modules · 39.2k LOC`
  3. `Backend & Edge`: `10 PG Tables · 2 Edge Fns`
- **`EDITORIAL_PROJECTS` Homepage Card (`src/features/editorial/data/editorial-data.ts`):**
  - `title`: `"Conversion & Motion Lab — 5 High-Converting Pages"`
  - `desc`: `"A five-industry commercial and editorial anthology spanning sports heritage (DB10), US freight logistics (Nexar Dispatch), UK GLP-1 healthtech (Lotessa), luxury cosmetic dentistry (Mr. Dentist), and DaVinci Resolve cinema (Saif Portfolio)."`
  - `subdesc`: `"Engineered across 311 verified core modules (39,176 LOC) with single-ticker GSAP/Lenis choreography, viewport-gated React Three Fiber 3D desks, a 10-table Supabase zero-cookie telemetry CMS, and an Edge private Vercel Blob video streaming proxy."`
- **`BLOG_POSTS` / `GALLERY_PHOTOS` Candidate Line:**
  `"Five Industries, Zero Templates: Single-Ticker GSAP/Lenis, Zero-Cookie Supabase Telemetry & Edge Video Streaming Across 39k LOC"`

### B. LinkedIn Featured Project Entry (ATS-Clean Plain Text — No Unicode Bold)

- **Project Title:** Conversion & Motion Lab — Five High-Converting Web Experiences (DB10, Nexar Dispatch, Lotessa, Mr. Dentist, Saif Portfolio)
- **Associated With:** Nexar Solutions (Sep 2025 – Dec 2026) & Independent Commissions
- **Description:**
  Engineered five commercial and editorial web builds across sports heritage, US freight dispatch, UK GLP-1 healthtech, cosmetic dentistry, and video post-production (311 core source modules, 39,176 LOC; 3 Next.js 16 apps + 2 Vite React SPAs).
  Standardized single-ticker GSAP 3.15 + Lenis scroll choreography (3x 400vh MotionPath sequences, 9-chapter pinned splits, responsive quadratic-Bezier SVG masks, desktop-pinned Before/After clip-path decks, and 0-re-render Framer Motion useMotionValue 3D Bento cards).
  Delivered lean production backends where required: a 10-table Supabase PostgreSQL + zero-cookie UUID telemetry + 11-tab Recharts CMS platform for Lotessa, an Edge Runtime private Vercel Blob byte-range video proxy with 7 JSON-LD schemas for Saif Latif (https://saiflatif.me/), and viewport-gated React Three Fiber 3D contact desks with slow-network Lite Mode fallbacks.
  Public code available for Mr. Dentist (https://github.com/MuhammmadAwais/novasmile-main) and Saif Portfolio (https://github.com/MuhammmadAwais/saif-portfolio); remaining client repos remain private under NDA.
- **Skills Tagged:** `Next.js`, `React`, `TypeScript`, `GSAP ScrollTrigger`, `Three.js`, `React Three Fiber`, `Supabase`, `Tailwind CSS`

### C. Resume Bullet Points (3 High-Impact Lines, Past Tense)

- **Multi-Industry Motion & Conversion Engineering:** Built 5 production web platforms (`311` core modules, `39,176` LOC across Next.js 16 and Vite React) synchronizing Lenis inside `gsap.ticker` to drive `3× 400vh` `MotionPathPlugin` freight storytelling (Nexar Dispatch), a 9-chapter pinned sports editorial with live 4-locale `i18next` and quadratic-Bézier SVG video masks (DB10), and a dual-theme cosmetic clinic with split-word GSAP portals and pointer-captured Before/After decks (Mr. Dentist) — `[NEEDS AWAIS METRIC]`.
- **Zero-Cookie Healthtech Telemetry & CMS (Lotessa):** Modernized a `94`-module (`11,063` LOC) React 18 + Supabase UK GLP-1 aftercare platform across `10` PostgreSQL tables with hardened RLS migrations, zero-re-render Framer Motion `useMotionValue` 3D Bento cards, and first-party Web Storage UUID telemetry (`0` analytics cookies) powering `10` Recharts funnel visualizations inside an `11`-tab HashRouter admin CMS.
- **Edge Video Streaming & On-Demand WebGL Workstations:** Engineered a Next.js 16 Edge Runtime private `@vercel/blob` streaming proxy (`Accept-Ranges: bytes`, `0` local MP4 bundle bloat, off-screen `IntersectionObserver` pause, `7` JSON-LD schemas) for `saiflatif.me` alongside two `/contact` React Three Fiber 3D workstations isolated behind `next/dynamic` (`ssr: false`), `250px` `IntersectionObserver`, `frameloop="demand"`, `navigator.connection` slow-network Lite Mode, and explicit GPU resource disposal.

### D. Consolidated `[NEEDS AWAIS CONFIRMATION]` & `[NEEDS AWAIS METRIC]` Checklist (Before `Execute content-06`)

- [ ] **Confirm Live Production URLs:**
  - Verify `https://www.nexardispatch.com` resolves live to the Next.js 16.3 build (`layout.tsx` omits `metadataBase`).
  - Verify `https://www.lotessa.app` live availability & HTTPS status.
  - Confirm DB10 public deployment URL (`https://dbergkamp.com` vs. staging/preview) and approved client attribution phrasing ("Official Dennis Bergkamp tribute" vs. "Interactive Dennis Bergkamp editorial tribute built for Midas Marketing").
  - Confirm whether Mr. Dentist (`novasmile-main`) has a live Vercel / custom domain URL (currently `""` in repo).
  - Confirm preferred top-level `liveUrl` for the `conversion-motion-lab` anthology (`https://saiflatif.me/` is currently the only URL code-verified across `layout.tsx`, `robots.ts`, and `sitemap.ts`).
- [ ] **Verify Business KPIs & Unbacked Marketing Copy (`[NEEDS AWAIS METRIC]`):**
  - Confirm whether Nexar Dispatch `TrustBar.tsx` stats (`"500+ Active Drivers"`, `"4.9 Rating"`, `"98% Satisfaction"`) are verified client numbers or placeholder UI copy before quoting externally.
  - Supply any verified live Lighthouse / Core Web Vitals scores or real lead/booking conversion lifts across any of the 5 builds (otherwise retain strictly code-verified engineering metrics).
- [ ] **Confirm Lotessa Edge Mailer Trigger:** Verify whether `supabase/functions/send-contact-email` is triggered via a Supabase Dashboard Database Webhook on `contacts` `INSERT` (since `ContactSection.tsx` removed direct `functions.invoke` in commit `f314dc3`).
- [ ] **Execute `16:10` Screenshot Recaptures & `NEW GAP` Captures (`public/assets/projects/conversion-motion-lab/`):**
  - Mandatory `NEW GAP` captures (`7` files): **`saif-hero.webp`**, **`saif-showreel.webp`**, **`saif-case-study.webp`** (capture on live `https://saiflatif.me/`), **`db10-hero.webp`**, **`nexar-contact-3d.webp`**, **`lotessa-admin-cms.webp`** (zero PII!), and **`mrdentist-transformations.webp`**.
  - Mandatory recaptures/replacements (`3` files): **`lotessa-hero.webp`** (fix clipped CTA / store badges / scrollbar), **`mrdentist-hero.webp`** (drop gray bars & stray cursor dot), and replace **`mrdentist-video.webp` → `mrdentist-procedures.webp`**.
  - Optional polish recaptures: clean edge-to-edge `16:10` versions of `db10-journey.webp` and `db10-nav.webp` (dropping top/bottom matte bars).
- [ ] **Execute Local `60fps` Raw Capture Vault (`04-raw-60fps-captures/conversion-motion-lab/`):** Record the 5 signature Tier 2 desktop clips (`db10-02`, `nexar-02`, `lotessa-01`, `novasmile-02`, `saif-01`) + supporting B-roll & `402×874` mobile clips, and export all 5 brand logo files listed in Section 5.
- [ ] **Verify `CaseStudyReader` 5-Row `specTable` Layout:** Confirm during `Execute content-06` that expanding `conversion-motion-lab` from 4 to 5 `specTable` rows, 5 `featureGroups[]` tabs, and 5 `surfaces[]` renders cleanly on desktop & mobile.

### E. Traceable Forensic Appendices

1. **[05a-db10.md](./05a-db10.md)** — DB10 (Dennis Bergkamp Tribute) forensic audit (`db-updated/db10`, `65` `src/` files / `7,277` LOC, 4-locale `i18next`, NDA private).
2. **[05b-lotessa.md](./05b-lotessa.md)** — Lotessa (UK GLP-1 Healthtech) forensic audit (`lotessa-style-guide`, `94` `src/` files / `11,063` LOC, `10` Supabase tables, `11`-tab Recharts CMS, NDA private).
3. **[05c-nexar-dispatch.md](./05c-nexar-dispatch.md)** — Nexar Dispatch (US Freight Logistics) forensic audit (`nexar-dispatch`, `67` code files / `6,830` LOC, 3× `400vh` GSAP scenes, `/contact` R3F desk, NDA private).
4. **[05d-novasmile.md](./05d-novasmile.md)** — Mr. Dentist / NovaSmile (Luxury Cosmetic Dentistry) forensic audit (`novasmile`, `61` app files / `7,775` LOC, zero Framer Motion / zero `<video>`, public GitHub `novasmile-main`).
5. **[05e-saif-portfolio.md](./05e-saif-portfolio.md)** — Saif's Video Editor Portfolio forensic audit (`saif-portflio`, `28` core files / `6,277` LOC, Edge `@vercel/blob` proxy, live `saiflatif.me`, public GitHub `saif-portfolio`).
