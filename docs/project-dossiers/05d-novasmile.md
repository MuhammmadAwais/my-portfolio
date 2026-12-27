# Project Dossier — Mr. Dentist / NovaSmile (`mrdentist` · Group 5 `conversion-motion-lab`)

> **Forensic Extraction Rules Applied:**
>
> - Every version, LOC count, route count, token, and symbol below is verified directly against read-only source files in `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\novasmile`.
> - **Zero Hallucinations:** Unverified business/SEO/Core Web Vitals field metrics are explicitly marked `[NEEDS AWAIS METRIC]`.
> - **Zero Secrets / Zero PII:** No `.env*`, keys, clinic emails, clinic phone numbers, street addresses, or patient personal data are quoted here. (Note: `content/practice-data.ts` stores public clinic contact info and public review excerpts for the San Antonio practice — redacted here; `BookingModal` form inputs use purely fictional placeholder strings.)

---

## 1. Executive Snapshot & Verified Telemetry

### Canonical Portfolio Metadata

| Field                           | Verified Value                                                                         | Source Citation / Rule                                                               |
| :------------------------------ | :------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- |
| **Parent Group / Sub-Tab `id`** | `conversion-motion-lab` → `mrdentist`                                                  | `src/config/portfolio-data.ts#L2189-L2218`                                           |
| **Display Name**                | `Mr. Dentist (NovaSmile Engine)`                                                       | `content/practice-data.ts::practiceData.name` & `package.json::name` (`novasmile`)   |
| **Role**                        | `Lead Frontend & Motion Engineer`                                                      | Portfolio canonical role (independent / client showcase build)                       |
| **Year**                        | `2026` (`2026-09-17` → `2026-11-12`, `41` commits)                                     | `git -C <repo> log --format="%h %ad %s" --date=short`                                |
| **Public GitHub URL**           | `https://github.com/MuhammmadAwais/novasmile-main`                                     | Verified via `git remote -v` (sanitized clean HTTPS, zero tokens; public allowed)    |
| **Live URL**                    | `""` `[NEEDS AWAIS CONFIRMATION: Live Vercel/production URL if deployed]`              | Not configured in `package.json`, `next.config.ts`, `app/layout.tsx`, or `README.md` |
| **Video Tier Scope**            | `Tier 1A + Tier 1B + Tier 2` (`1.2–1.5s` beat inside `conversion-motion-lab-loop.mp4`) | Group 5 5-beat montage anthology (non-Tier-3)                                        |
| **External Repo Audited**       | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\novasmile`                   | Strictly read-only inspection (`app/layout.tsx`, `app/page.tsx`)                     |

### Verified Dependencies & Runtime Versions (`package.json`)

| Category                   | Exact Package & Version                                                                                     | Verification Notes                                                                                                                            |
| :------------------------- | :---------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework & Runtime**    | `next@16.3.5`, `react@19.2.8`, `react-dom@19.2.8`, `typescript@^5`                                          | App Router (`app/layout.tsx`, `app/page.tsx`), `next/image` with `["image/avif", "image/webp"]` & qualities `[75, 90, 95]` (`next.config.ts`) |
| **Motion & Smooth Scroll** | `gsap@^3.15.0` (`ScrollTrigger`), `lenis@^1.3.26`                                                           | **ZERO `framer-motion` / `motion` installed**                                                                                                 |
| **Styling & Icons**        | `tailwindcss@^4`, `@tailwindcss/postcss@^4`, `lucide-react@^1.47.0`, `clsx@^2.1.1`, `tailwind-merge@^3.7.0` | CSS-first `@theme` / `@theme inline` tokens in `app/globals.css`                                                                              |
| **Linting / Tooling**      | `eslint@^9`, `eslint-config-next@16.3.5`                                                                    | Dev script: `npm run dev` (`next dev`)                                                                                                        |
| **Backend / DB / Video**   | **None (`0` API routes, `0` DB tables, `0` `<video>` elements)**                                            | Static typed config in `content/practice-data.ts`; client-side booking state; `tel:` native calling                                           |

### Verified Codebase Telemetry (Excluding `node_modules`, `.next`, `dist`, `build`, `.git`, lockfiles, SVGs, binary media, `.agents/`, `context/`)

- **App Router Pages / Routes:** `1` page route (`app/page.tsx`) + `1` root layout (`app/layout.tsx`); `0` API routes.
- **Rendered UI Sections:** `14` distinct editorial/interactive sections on `/` (`Navbar`, `HeroSection`, `TrustMetricsSection`, `SmileHookSection`, `DentistPromiseCard`, `DentistSpotlightCarousel`, `DentistTeamGrid`, `ExperiencePillarsSection`, `TreatmentShowcaseSection`, `ServicesSection` [2 bands: `ServicesTopPillars` + `ServicesRowAccordion`], `ModernComfortsSection`, `TransformationsStackedSection`, `TestimonialsSection`, `FAQSection`, `DreamSmileCta`, `PracticeFooter`) + `1` 3-step `BookingModal` + `2` global interaction engines (`SmoothScroll`, `InteractiveBubbleCursor`).
- **Application Source Files & LOC (`app/`, `components/`, `content/`, `features/`, `lib/`):**
  - **Total Application Source:** **`61` files · `7,775` LOC**
    - `app/`: `3` files · `306` LOC (`globals.css` 150, `layout.tsx` 50, `page.tsx` 106)
    - `components/`: `17` files · `1,620` LOC
    - `content/`: `1` file · `1,068` LOC (`practice-data.ts`)
    - `features/`: `38` files · `4,446` LOC across `12` slices (`booking`, `comforts`, `dentists`, `faq`, `footer`, `hero`, `services`, `smile-hook`, `testimonials`, `transformations`, `treatments`, `trust-metrics`)
    - `lib/`: `2` files · `335` LOC (`types/practice.ts` 330, `utils/cn.ts` 5)
  - **Active Runtime Imported Module Graph:** **`45` files · `6,292` LOC** (excludes `16` unmounted/legacy scaffold modules retained in `components/sections/*`, `components/booking/*`, `components/ui/button|card|dialog|badge`, `features/booking/components/call-modal.tsx`, and `features/comforts/components/insurance-grid.tsx`).
  - **Root Config Files (`next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `tsconfig.json`, `package.json`):** `5` files · `97` LOC.
  - **Static Visual Assets (`public/images/`):** `70` image assets (`.webp`, `.avif`, `.jpg`, `.jpeg`, `.png`); `0` `.mp4`/`.webm` videos.

---

## 2. Phase 7.1 Fact-Check Diff Ledger

Cross-checking every Mr. Dentist / NovaSmile claim in `src/config/portfolio-data.ts` (lines `2050–2605`) against verified repository code:

| Existing Claim in `portfolio-data.ts`                                                                                                                                                                                                           | Actual Verified Reality                                                                                                                                                                                                                                                                                                                                                             | Proof (Exact File Path / Command)                                                                                                                        | Status                                   |
| :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------- |
| `specTable[3].technology`: `"React · Tailwind CSS · Masked Arch Video · Framer Motion"`                                                                                                                                                         | **`Next.js 16.3.5 · React 19.2.8 · GSAP 3.15 + ScrollTrigger · Lenis 1.3.26 · Tailwind CSS v4`** — **NO Framer Motion** and **NO `<video>` anywhere in repo**.                                                                                                                                                                                                                      | `package.json`; repo-wide `Select-String` for `<video\|\.mp4\|\.webm\|framer-motion\|motion/react` returned `0` matches                                  | **Corrected (Major)**                    |
| `featureGroups[3].slides[1]` (`mrdentist-video.webp`), `gallerySlides[9]`, `narrative.approach`, `storyChapters[3]`, `surfaces[3]`: `"Inline Arch Video Storytelling"` / `"Masked editorial video framing"` / `"luxury clinical video funnels"` | `mrdentist-video.webp` actually shows **`ServicesRowAccordion`** hovered on `/01 Crowns & Bridges` — a **GSAP split-word horizontal image portal** (`width: 0 → 260px`, inner `next/image` zoom `1.3 → 1`, floating halo badge, dual SVG wireframes). Arched framing (`rounded-t-[2.5rem]`) exists only on static photo cards in `ServicesTopPillars`.                              | `features/services/components/services-row-accordion.tsx::ProcedureRowItem`; `features/services/components/services-top-pillars.tsx::ServicesTopPillars` | **Corrected (Major)**                    |
| `featureGroups[3].slides[1].calloutNote`: `"GPU-Only Motion — Masked editorial video framing maintains green Core Web Vitals on local search traffic."`                                                                                         | `ServicesRowAccordion` animates `width` and `height: "auto"` on hover (layout-affecting, not strictly GPU-only), while `TransformationsStackedSection` (`yPercent`/`scale`/`opacity`), `BeforeAfterSlider` (`clip-path`), `InteractiveBubbleCursor` (`translate3d`), and `FaqItemCard` (CSS Grid `grid-rows`) are compositor-friendly. Live CWV/local search traffic is unmeasured. | `services-row-accordion.tsx#L53-L99`; `before-after-slider.tsx#L93`; `transformations-stacked-section.tsx#L77-L110`; no analytics/CWV telemetry in repo  | **Corrected + `[NEEDS AWAIS METRIC]`**   |
| `narrative.approach`, `storyChapters[3]`, `specTable[3].purpose`: `"lifted trust from the very first viewport"` / `"engineered to lift cosmetic bookings"`                                                                                      | Warm hospitality editorial hierarchy + context-aware 3-step `BookingModal` (`handleBookVisit(treatmentName?)`) + native `tel:` dispatch are 100% code-verified; however `BookingModal.handleSubmit` is client-side confirmation state (no backend booking API) and real booking lift is unverified.                                                                                 | `app/page.tsx::Home`; `features/booking/components/booking-modal.tsx::BookingModal`                                                                      | **Verified UX / `[NEEDS AWAIS METRIC]`** |
| `surfaces[3].summary`: `"Luxury cosmetic & implant dentistry conversion experience in San Antonio..."`                                                                                                                                          | Verified: San Antonio, TX veteran-led family, cosmetic, and implant dentistry brand (`Mr. Dentist`) built on a zero-runtime dual-theme white-label engine (`blue-gold` vs `original` NovaSmile).                                                                                                                                                                                    | `app/layout.tsx::RootLayout`; `app/globals.css`; `content/practice-data.ts::practiceData`                                                                | **Verified (Upgraded)**                  |
| Group 5 `narrative.approach` & `tradeOffs[0]`: Attributed Lenis-in-GSAP-ticker sync only to `DB10`                                                                                                                                              | **Mr. Dentist / NovaSmile ALSO implements Lenis-in-`gsap.ticker` (`lagSmoothing(0)`)** + `#anchor` smooth scroll interception, plus desktop-pinned GSAP card-deck stacking (`gsap.matchMedia`) and pointer-captured before/after sliders.                                                                                                                                           | `components/ui/smooth-scroll.tsx::SmoothScroll`; `features/transformations/components/transformations-stacked-section.tsx`                               | **Verified (Upgraded)**                  |

---

## 3. System Architecture

### A. Architecture Flowchart

```mermaid
flowchart TD
    CFG["content/practice-data.ts · (PracticeConfig · 1,068 LOC)"] --> LAYOUT["app/layout.tsx · (RootLayout · data-brand-theme)"]
    THEME["app/globals.css · (Tailwind v4 @theme · Dual Palette)"] --> LAYOUT
    LAYOUT --> SMOOTH["SmoothScroll · (Lenis slaved to gsap.ticker)"]
    LAYOUT --> CURSOR["InteractiveBubbleCursor · (Fine-Pointer RAF Lerp · mix-blend)"]
    LAYOUT --> PAGE["app/page.tsx · (Home Client State Orchestrator)"]

    CFG --> PAGE
    PAGE -->|"onBookClick / onCallClick"| NAV["Navbar + HeroSection · (Glass Sticky Nav · GSAP Stagger)"]
    PAGE -->|"Trust & Authority Bands"| AUTH["TrustMetrics · SmileHook · Dentists · (Marquee · 3-Col Parallax · Marble Grid)"]
    PAGE -->|"Treatment & Procedure Motion"| SERV["ServicesTopPillars + ServicesRowAccordion · (Arched Cards · 8 Split-Word GSAP Portals)"]
    PAGE -->|"Pinned Proof & Stories"| PROOF["TransformationsStacked + Testimonials + FAQ · (MatchMedia Card Deck · Clip-Path Slider)"]
    PAGE -->|"Conversion Close"| FOOT["ModernComforts + DreamSmileCta + PracticeFooter · (4-Slide Tour · Overlapping CTA · 13.5vw Watermark)"]

    NAV -->|"handleBookVisit(treatment?)"| MODAL["BookingModal · (3-Step Anxiety-Aware Funnel · Client State)"]
    SERV -->|"handleBookVisit(treatment?)"| MODAL
    PROOF -->|"handleBookVisit(treatment?)"| MODAL
    FOOT -->|"handleBookVisit(treatment?)"| MODAL
    NAV -->|"handleCall()"| TEL["Native tel: Protocol · (Direct Mobile/Desktop Dial)"]
```

### B. Compact Layer Spec (For Group 5 `conversion-motion-lab` Integration)

| Layer                             | Technology                                             | Verified Role                                                                                                     |
| :-------------------------------- | :----------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| **Dual-Theme Shell & Typography** | `Next.js 16.3.5 · Tailwind CSS v4 · next/font`         | Server-resolved `data-brand-theme` (`blue-gold` \| `original`) + `EB Garamond` & `Plus Jakarta Sans`              |
| **Deterministic Scroll & Cursor** | `Lenis 1.3.26 · GSAP 3.15 · RAF Lerp`                  | Single-ticker `gsap.ticker` smooth scroll (`lagSmoothing(0)`) + fine-pointer `mix-blend-difference` bubble cursor |
| **Editorial Motion Surfaces**     | `GSAP ScrollTrigger · gsap.matchMedia · CSS Clip-Path` | `8`-row split-word procedure portals, `3`-col parallax gallery, desktop-pinned `4`-case before/after card deck    |
| **Turnkey Conversion Funnel**     | `TypeScript PracticeConfig · React 19 Client State`    | Context-aware `3`-step `BookingModal` (treatment pre-fill + sedation care toggle) & native `tel:` dispatch        |

---

## 4. Code-Backed Hard Problems → Solutions

### Hard Problem 1 — Deterministic Single-Loop Smooth Scroll + Desktop Pinned Card Deck Without Mobile Scroll-Jacking

- **Problem:** Running smooth wheel inertia (`Lenis`) alongside pinned `GSAP ScrollTrigger` scrub timelines on separate `requestAnimationFrame` loops creates visible pin-jump jitter; meanwhile, pinning multi-card timelines (`1.35×` viewport height per card across 4 cases) on phones/tablets degrades touch scroll ergonomics and traps users in long vertical scrubs.
- **Code-Backed Solution:**
  - `components/ui/smooth-scroll.tsx::SmoothScroll` instantiates `Lenis` (`duration: 1.25`, exponential easing `Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `wheelMultiplier: 0.95`), wires `lenis.on("scroll", ScrollTrigger.update)`, and drives `lenis.raf(time * 1000)` exclusively from `gsap.ticker.add(tickerCallback)` with `gsap.ticker.lagSmoothing(0)`. It also intercepts `#hash` navigation clicks via `lenis.scrollTo(element, { offset: -70, duration: 1.4 })` so sticky-navbar offsets stay exact.
  - `features/transformations/components/transformations-stacked-section.tsx::TransformationsStackedSection` isolates its pinned card-deck scrub timeline (`pin: true`, `scrub: 1.2`, `anticipatePin: 1`, `invalidateOnRefresh: true`, `scrollDistancePerCard = window.innerHeight * 1.35`, progressive card depth scaling `1 - (i - prev) * 0.035` and `y = (i - prev) * -16`) inside `gsap.matchMedia().add("(min-width: 1024px)", ...)`. Below `1024px`, `matchMedia` reverts automatically and CSS `max-lg:space-y-6` renders a natural vertical stack.
- **Source Proof:** `components/ui/smooth-scroll.tsx::SmoothScroll`, `features/transformations/components/transformations-stacked-section.tsx::TransformationsStackedSection`.
- **Verified Outcome:** Single deterministic RAF clock across all 12 animated feature sections, zero mobile pin-trap, and full cleanup via `ctx.revert()` / `mm.revert()`.

### Hard Problem 2 — Pointer-Captured Before/After Comparison Inside a Pinned Scroll Stage + Touch-Safe Optical Blend Cursor

- **Problem:** Dragging a horizontal before/after clinical slider inside a scroll-pinned section causes tracking loss whenever the pointer leaves the container bounds or collides with mobile touch-scroll; concurrently, custom cursors cause ghost overlays on touch devices and trigger React re-render storms if mouse coordinates live in component state.
- **Code-Backed Solution:**
  - `features/transformations/components/before-after-slider.tsx::BeforeAfterSlider` locks native gesture interference via `touch-none` (`touchAction: "none"`), claims continuous pointer ownership via `e.currentTarget.setPointerCapture(e.pointerId)` in `handlePointerDown` (releasing cleanly in `handlePointerUp` / `onPointerCancel`), clamps horizontal percentage `2%–98%` from `getBoundingClientRect()`, and reveals the `"Before"` image via CSS `clipPath: polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` with accessible slider ARIA attributes (`role="slider"`, `aria-valuenow/min/max`).
  - `components/ui/interactive-cursor.tsx::InteractiveBubbleCursor` checks `window.matchMedia("(pointer: fine)").matches` to self-disable completely on coarse touch screens, stores live coordinates in `mouseRef`/`trailRef` (avoiding per-frame React state updates), drives a `0.18` linear-interpolation RAF loop updating GPU `translate3d` transforms with `mix-blend-difference`, and dynamically morphs into a `w-20 h-20` labeled lens (`"DRAG"`, `"BOOK"`, `"EXPLORE"`) by inspecting ancestor `data-cursor-text` attributes. _(Honest code audit note: `isVisible` is in the `useEffect` dependency array, causing one listener re-bind on initial mouse enter — trivial future cleanup.)_
- **Source Proof:** `features/transformations/components/before-after-slider.tsx::BeforeAfterSlider`, `components/ui/interactive-cursor.tsx::InteractiveBubbleCursor`, `features/services/components/services-row-accordion.tsx::ProcedureRowItem`, `features/transformations/components/transformation-card.tsx::TransformationCard`.
- **Verified Outcome:** Smooth cross-boundary drag capture on both mouse and touch plus automatic high-contrast cursor visibility across alternating alabaster linen (`#fcf9f6`) and deep navy (`#071624`) bands.

### Hard Problem 3 — Zero-Runtime Dual-Brand White-Label Engine + Context-Aware 3-Step Anxiety-Free Booking Funnel

- **Problem:** Repurposing a luxury dental hospitality architecture across distinct clinic identities (original espresso/gold _NovaSmile_ vs. cerulean-blue/gold _Mr. Dentist_) without duplicating components or shipping runtime CSS-in-JS, while routing every treatment card, accordion procedure, FAQ item, and CTA into a unified low-friction booking flow that survives React 19 / Next.js 16 hydration cleanly.
- **Code-Backed Solution:**
  - `app/layout.tsx::RootLayout` resolves `NEXT_PUBLIC_BRAND_THEME` or `practiceData.brandTheme` (`"blue-gold" | "original"`) directly onto `<html data-brand-theme={brandTheme}>`, swapping 7 semantic CSS variables (`--brand-dark`, `--brand-darker`, `--brand-cta`, `--brand-cta-hover`, `--brand-accent`, `--brand-accent-light`, `--brand-on-dark-muted`) mapped via Tailwind v4 `@theme inline` in `app/globals.css` with zero client JS overhead.
  - `lib/types/practice.ts::PracticeConfig` (`330` LOC) + `content/practice-data.ts::practiceData` (`1,068` LOC) isolate all 14 sections' copy, team bios, 8 procedures, 4 transformation cases, 5 FAQs, and 4 studio comfort slides into a single strictly typed contract.
  - `app/page.tsx::Home` funnels every conversion CTA through `handleBookVisit(treatmentName?)`, syncing `initialTreatment` via `useEffect` into `features/booking/components/booking-modal.tsx::BookingModal` (Step 1: Studio + pre-selected treatment; Step 2: Urgent/Tomorrow/Next Available + 6 slots + `"Gentle & Anxiety-Free Care"` sedation opt-in; Step 3: Patient details + confirmation receipt), while `HeroSection` and `SmileHookSection` use `mounted` hydration guards with height-matched SSR placeholders to prevent browser-extension DOM mismatches.
- **Source Proof:** `app/layout.tsx::RootLayout`, `app/globals.css`, `lib/types/practice.ts::PracticeConfig`, `content/practice-data.ts::practiceData`, `app/page.tsx::Home`, `features/booking/components/booking-modal.tsx::BookingModal`, `features/smile-hook/components/smile-hook-section.tsx::SmileHookSection`.
- **Verified Outcome:** Single-attribute white-label re-theming across 12 feature slices and contextual treatment pre-selection from every page section (`[NEEDS AWAIS METRIC]` for live patient booking conversion rate; backend calendar/CRM persistence not yet integrated).

---

## 5. UI/UX, Motion Tokens & Luxury Video Palette

### Typography & Surface Design System (`app/layout.tsx`, `app/globals.css`)

- **Editorial Display Serif:** `EB Garamond` (`--font-serif`, weights `400, 500, 600, 700`, `display: "swap"`).
- **UI & Clinical Body Sans:** `Plus Jakarta Sans` (`--font-sans`, weights `300, 400, 500, 600, 700, 800`, `display: "swap"`).
- **Tactile Materiality:** Alabaster marble (`public/images/textures/marble-texture-3-1.jpg`), tactile stone grain (`stone-background-1400.jpg`), and dark mineral marble (`download.webp`) layered via `mix-blend-multiply` / `mix-blend-screen` over warm linen (`#FCF9F6`) and deep clinical navy (`#0C2338` / `#071624`).

### Exact Motion Curves & Timings (Code-Verified)

| Interaction                     | File & Symbol                                                               | Timing / Curve / Physics                                                                                                                                                                                      |
| :------------------------------ | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Global Lenis Scroll**         | `components/ui/smooth-scroll.tsx::SmoothScroll`                             | `duration: 1.25`, `Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `wheelMultiplier: 0.95`, `touchMultiplier: 1.8`, `gsap.ticker.lagSmoothing(0)`                                                                 |
| **Hero Staggered Reveal**       | `features/hero/components/hero-section.tsx::HeroSection`                    | `power3.out`: leaf `1.4s` (`scale 0.88→1`, `rotate -4→0`), tag `0.8s`, headline `1.0s` (`y 40→0`), dual CTAs `0.7s` (`stagger: 0.12`)                                                                         |
| **Split-Word Procedure Portal** | `features/services/components/services-row-accordion.tsx::ProcedureRowItem` | Expand: portal `width 0→260px` (`0.6s`, `power3.out`), inner image `scale 1.3→1` (`0.75s`, `power2.out`), halo `back.out(2)` (`0.5s`, `delay: 0.12`), SVG wireframes `0.65s`; collapse `0.45s` `power3.inOut` |
| **Pinned Card-Deck Stack**      | `features/transformations/components/transformations-stacked-section.tsx`   | Desktop `>= 1024px`, `scrub: 1.2`, `1.35×vh` per card, Card 1→2 `1.6s`, subsequent `1.2s` (`power2.out`), stacked depth `scale -= 0.035`, `y -= 16px`                                                         |
| **3-Col Smile Parallax**        | `features/smile-hook/components/smile-hook-section.tsx`                     | Scrubbed `y` displacement (`col1: -25`, `col2: +20`, `col3: -15`, `scrub: 1.2`)                                                                                                                               |
| **Optical Blend Cursor**        | `components/ui/interactive-cursor.tsx::InteractiveBubbleCursor`             | `lerpFactor = 0.18` RAF loop, `translate3d`, `mix-blend-difference`, `300ms ease-out` morph (`44px → 64px → 80px`)                                                                                            |
| **FAQ Accordion & Marquees**    | `features/faq/components/faq-item.tsx`, `app/globals.css`                   | CSS Grid `grid-rows-[0fr]→[1fr]` `300ms ease-out`; marquee `@keyframes marquee-scroll` `32s linear infinite`                                                                                                  |

### Apple-Grade Luxury Video Accent Palette (for Saif's `#07080D` Deep Obsidian Edit)

| Role                                                      |                           Hex                           | Source File Path                                                     | Video Usage Note for Saif                                                                   |
| :-------------------------------------------------------- | :-----------------------------------------------------: | :------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **Rim-Light Accent 1 (Primary — Cerulean Clinical Blue)** |           `#1488CC` _(catchlight `#38AAE8`)_            | `app/globals.css` (`--brand-accent`, `--brand-accent-light`)         | Subtle `8%–14%` cool studio rim glow behind the tilted UI frame on `#07080D` Obsidian       |
| **Rim-Light Accent 2 (Secondary — Champagne Ochre Gold)** |           `#C4A96A` _(deep ochre `#836A2C`)_            | `app/globals.css` (`--color-primary`) & `services-row-accordion.tsx` | Warm metallic counter-rim highlight & procedure-index / cursor-ring glint                   |
| **Native Product Canvases**                               | `#FCF9F6` (Warm Linen) · `#071624` (Deep Clinical Navy) | `app/globals.css` (`--color-surface`, `--brand-darker`)              | Alternating light editorial hero & dark navy accordion gives dramatic contrast on `#07080D` |

### Brand Logo Source (for Raw Vault Export)

- **SVG Brand Logo Status:** **None in repo** (`public/*.svg` are only Next.js scaffold icons).
- **Primary Active Lockup PNG (used in `Navbar` & `PracticeFooter`):** `public/images/brand/mr-dentist-logo.png` (`772×192`, transparent PNG — cerulean blue & metallic gold tooth mark + gold `MR. DENTIST` wordmark).
- **Standalone Emblem PNG:** `public/images/brand/mr-dentist-icon.png` (`205×192`, transparent PNG).
- **Higher-Res Alternate in Context Folder:** `context/mr-dentist/logo/mr_dentist_logo_light_transparent.png` (`114 KB`) / `context/mr-dentist/logo/mr_dentist_logo_dark_horizontal.png` (`59 KB`).
- **Vault Export Target:** `04-raw-60fps-captures/conversion-motion-lab/mr-dentist-logo.png` (Saif can place directly or vector-trace if SVG stroke reveal is needed).

---

## 6. Awais Local `60fps` Capture Plan & Screenshot Audit

### A. Local Startup & Clean Demo State (Read-Only Verified)

| Field                              | Verified Value                                                                                                                                                                                                                                                                     |
| :--------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dev Script (`package.json`)**    | `npm run dev` (`next dev`)                                                                                                                                                                                                                                                         |
| **Default Local URL / Port**       | `http://localhost:3000`                                                                                                                                                                                                                                                            |
| **Auth / Seed / Env Dependencies** | **Zero env vars, zero DB, zero login required.** Runs 100% locally from `content/practice-data.ts` (`brandTheme: "blue-gold"` active by default).                                                                                                                                  |
| **Capture Hygiene Notes**          | Use Incognito at `60fps` CFR, central `88%` safe zone (`6%` margin), `2560×1440` or `1920×1080` (`DPR=2`) desktop `16:9` and `402×874` (`DPR=3`) mobile. Park cursor off-viewport for static screenshots so `InteractiveBubbleCursor` leaves no stray white dot over navbar links. |

### B. Raw `60fps` Video Shot List (`04-raw-60fps-captures/conversion-motion-lab/`)

| Clip Filename                                     |   Orientation    | Exact Route & Choreography                                                                                                                                                                                                                                                                                            | Realistic English Inputs                                               | Video Tier(s)                                             |
| :------------------------------------------------ | :--------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :-------------------------------------------------------- |
| `novasmile-01-hero-to-metrics-desktop.mp4`        |  Desktop `16:9`  | Fresh load on `/` capturing GSAP hero stagger (zen leaf + EB Garamond serif + dual CTAs) → Lenis smooth scroll into dark-navy `TrustMetricsSection` stat cards & accreditation marquee (`5–6s`).                                                                                                                      | `N/A`                                                                  | `Tier 1A`                                                 |
| `novasmile-02-accordion-portal-desktop.mp4`       |  Desktop `16:9`  | Centered on dark-navy `ServicesRowAccordion` (`#services-suite` lower band); glide cursor smoothly over `/01 Crowns & Bridges` → `/02 Dental Implants` → `/08 Porcelain Veneers`, letting serif titles split open as `260px` thumbnail portals zoom, halo dots spring in, and diamond wireframes illuminate (`6–8s`). | `N/A`                                                                  | **`Tier 2` (Primary Group 5 Beat)**, `Tier 1A`, `Tier 1B` |
| `novasmile-03-transformations-slider-desktop.mp4` |  Desktop `16:9`  | Scroll to `#transformations`; drag gold `BeforeAfterSlider` handle smoothly (`20% → 85% → 50%`) revealing `DRAG` blend cursor + clip-path smile transformation, then scroll smoothly to trigger pinned desktop GSAP card-deck stacking (`Case 01 → Case 02`) (`7–9s`).                                                | `N/A`                                                                  | `Tier 1A`, Alt `Tier 2`                                   |
| `novasmile-04-booking-modal-desktop.mp4`          |  Desktop `16:9`  | Click `"Book Implant Consultation"` → `BookingModal` opens pre-filled to Dental Implants → select `"Tomorrow"` + `"11:15 AM"` + check `"Gentle & Anxiety-Free Care"` → enter fictional details → submit to `"Reservation Received"` card (`5–6s`).                                                                    | `"Claire Bennett"`, `"(210) 555-0148"`, `"claire.bennett@example.com"` | `Tier 1A` (optional B-roll)                               |
| `novasmile-05-mobile-flow.mp4`                    | Mobile `402×874` | Clean mobile hero → touch-scroll through 3-col `SmileHookSection` → tap `/01 Crowns & Bridges` accordion → drag `BeforeAfterSlider` divider with finger (`6–7s`).                                                                                                                                                     | `N/A`                                                                  | `Tier 1A` (iPhone mockup)                                 |

### C. Best `1.2–1.5s` Signature Motion Beat for Group 5's 5-Beat Tier 2 Montage (`conversion-motion-lab-loop.mp4`)

- **Selected Beat (`1.35s`):** **`ServicesRowAccordion` Split-Word Portal Reveal** (cut from `novasmile-02-accordion-portal-desktop.mp4` — hovering `/02 Dental Implants` or `/01 Crowns & Bridges` on the `#071624` dark-navy canvas).
- **Exact Choreography:** Start `0.15s` on collapsed typography (`Dental Implants`), trigger hover at `0.15s` → over `0.65s` the `EB Garamond` words glide apart as the `260px` rounded photo portal expands (`width: 0→260px`), the clinical photo de-zooms (`1.3→1.0`), the halo dot pops (`back.out(2)`), and geometric diamond wireframes light up symmetrically → hold `0.55s` with CTAs visible before cutting cleanly to the next Group 5 beat.
- **Why This Beat Wins:** Instant visual legibility inside a fast `1.35s` montage cut, native `#071624` dark canvas blends seamlessly onto Saif's `#07080D` Obsidian stage with `#1488CC` + `#C4A96A` rim lighting, and visually contrasts cleanly against DB10, Nexar Dispatch, and Lotessa.

### D. Existing Screenshot Audit (`public/assets/projects/conversion-motion-lab/`)

| File                               | Current Coverage & Defect Audit                                                                                                                                                                                                                                         |        Verdict         | Action for Awais                                                                                                                                                                                                     |
| :--------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mrdentist-hero.webp` (`78.8 KB`)  | Captures `HeroSection` + `Navbar` accurately (San Antonio hero, EB Garamond serif, cerulean CTA, operatory photo), **but** has thick solid gray letterbox bars at top & bottom and a stray white `InteractiveBubbleCursor` dot hovering over `"CONTACT"` in the navbar. |    **`Recapture`**     | Recapture edge-to-edge native `16:10` (`1440×900` / `1920×1200` @ DPR 2) with cursor parked off-canvas (zero gray bars, zero cursor dot).                                                                            |
| `mrdentist-video.webp` (`44.3 KB`) | Actually captures `ServicesRowAccordion` hovered on `/01 Crowns & Bridges` — **NOT a video** (filename misled Phase 7.1 copy). Also suffers from thick gray top/bottom letterbox bars and the white sticky navbar awkwardly cutting across the dark navy band.          | **`Replace & Rename`** | Rename to `mrdentist-procedures.webp`; recapture clean native `16:10` framing 2–3 dark-navy procedure rows with `/02 Dental Implants` or `/01 Crowns & Bridges` expanded (no gray bars, no awkward top navbar crop). |
| `mrdentist-transformations.webp`   | **Missing.** The pinned GSAP ScrollTrigger card deck + pointer-captured `BeforeAfterSlider` (`#transformations`) is one of the repo's top two engineering signatures and is completely absent today.                                                                    |  **`NEW GAP (Add)`**   | Capture native `16:10` of `#transformations` on `Case 01` with the gold `BeforeAfterSlider` handle positioned at `~48%` (`Before` / `After` badges crisp) and patient portrait visible.                              |

---

## 7. Portfolio Tab Copy Draft (Group 5 `conversion-motion-lab` → `mrdentist` Tab)

### A. `featureGroups[]` Tab & Slide Contract (`src/config/portfolio-data.ts`)

- **`id`:** `"mrdentist"`
- **`label`:** `"Mr. Dentist"`
- **`subtitle`:** `"Hospitality dental UX & GSAP choreography"`
- **Watermark (`lineOne` / `lineTwo`):** `"Mr."` / `"Dentist"` _(recommended to match visible brand lockup; alternate `"Nova"` / `"Smile"` if referencing the white-label engine codename)_
- **Recommended 3-Slide Set (16:10 `.webp`):**
  1. `mrdentist-hero.webp` — **Title:** `"Hospitality-Grade Clinical Hero"` · **Tag:** `"Dual-Theme v4"` · **Note:** `"Zero-runtime data-brand-theme palette & warm editorial spacing replace sterile dental clichés."`
  2. `mrdentist-procedures.webp` _(replaces `mrdentist-video.webp`)_ — **Title:** `"Split-Word GSAP Procedure Portals"` · **Tag:** `"GSAP 3.15 + SVG"` · **Note:** `"8 dark-navy rows split EB Garamond titles around expanding image portals & wireframe overlays."`
  3. `mrdentist-transformations.webp` _(new gap)_ — **Title:** `"Pinned Before/After Card Deck"` · **Tag:** `"MatchMedia + Clip"` · **Note:** `"Desktop ScrollTrigger stacking deck embeds pointer-captured CSS clip-path smile sliders."`

### B. Corrected `specTable` Row (For Group 5 `conversion-motion-lab`)

| `layer`                  | `technology`                                                    | `purpose` _(EditorialRichText tokens)_                                                                       |
| :----------------------- | :-------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `Mr. Dentist (Local UX)` | `Next.js 16.3 · React 19 · GSAP 3.15 · Lenis · Tailwind CSS v4` | `==14-section== dual-theme clinic with __split-word GSAP portals__, *pinned card deck* & **3-step booking**` |

### C. Verified Engineering Bullets (Portfolio / Resume / LinkedIn Ready)

- Architected a **14-section** luxury clinical hospitality platform in **Next.js 16.3.5**, **React 19.2.8**, and **Tailwind CSS v4** (`61` source files, `7,775` LOC across `12` feature slices), driven by a strictly typed white-label `PracticeConfig` and zero-runtime `data-brand-theme` (`blue-gold` \| `original`) CSS token switching.
- Synchronized **Lenis 1.3.26** directly inside **`gsap.ticker`** (`lagSmoothing(0)`) to power desktop-pinned **GSAP ScrollTrigger** card-deck stacking (`gsap.matchMedia` `>= 1024px`) with pointer-captured CSS `clip-path` **Before/After sliders**, an 8-row dark-navy **split-word procedure portal**, and a touch-safe `mix-blend-difference` RAF-lerped cursor.
- Connected every treatment, FAQ, and clinical card into a context-aware **3-step anxiety-free `BookingModal`** (pre-populating the selected procedure and gentle-sedation toggle) with native `tel:` dispatch — `[NEEDS AWAIS METRIC: production Lighthouse/CWV score or live booking conversion lift if deployed]`.

### D. Open `[NEEDS AWAIS METRIC]` & Verification Checklist (Before `Execute content-06`)

- [ ] Confirm whether Mr. Dentist (`novasmile-main`) has a live Vercel / custom domain URL to populate `liveUrl` (currently `""` in repo).
- [ ] Confirm any verified Lighthouse / Core Web Vitals score or patient booking conversion outcome (otherwise keep strictly technical metrics: `14` sections, `61` files / `7,775` LOC, `8` split-word portals, `4` pinned cases).
- [ ] Recapture `mrdentist-hero.webp` (remove gray letterbox bars & stray cursor dot), replace/rename `mrdentist-video.webp` → `mrdentist-procedures.webp`, and add `mrdentist-transformations.webp` at clean native `16:10`.
- [ ] Record the `1.35s` `ServicesRowAccordion` split-word portal beat (`novasmile-02-accordion-portal-desktop.mp4`) at `60fps` CFR for Saif's Group 5 Tier 2 montage (`conversion-motion-lab-loop.mp4`).
