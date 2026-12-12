# DB10 — System Architecture & Motion Runtime Blueprint (100% Code-Verified)

**Repository:** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\DB10`
**Live Deployment:** `https://db10.vercel.app`
**Scale:** **63** TypeScript/React modules (**6,400** LOC) · **8** editorial feature slices · **9** archival career chapters (`1988–2006`) · **Lenis + GSAP `scrollerProxy`** ticker runtime

---

## 1. Executive Thesis

DB10 is an Awwwards-inspired archival digital exhibition honoring Dennis Bergkamp—engineered around a frame-locked **Lenis `1.3` + GSAP `ScrollTrigger` `scrollerProxy` runtime** driving CSS `polygon()` trapezoid hero framing, `+=6000px` velocity-skewed kinetic marquees (`15deg → -15deg`), a pinned 2-column 9-era career chronicle, and a custom `requestAnimationFrame` cubic-easing wheel-to-horizontal exhibition portal.

## 2. Verified Tech Stack Matrix (`package.json`)

- **Core & Styling:** React `19.2.0`, TypeScript `5.9.3`, Vite `7.2.4` (SWC), React Router `7.13.0`, Tailwind CSS v4 (`4.1.18`), `react-responsive` `10.0.1`
- **Motion & Scroll Choreography:** `gsap` `3.14.2` + `@gsap/react` `2.1.2`, `lenis` `1.3.17` (`autoRaf: false` driven directly inside `gsap.ticker`), Framer Motion `12.29.2`
- **Editorial Typography & Vector Craft:** Self-hosted `PP Telegraf` + `PP Neue Machina` OTF families (26 font files) + `Lalezar`/`Poppins`, custom `footballfield.svg` vector tactical schematic, notched SVG brand morphing (`logos-01.svg → logos-03.svg`)

## 3. System Architecture & Motion Pipeline

```mermaid
flowchart LR
  Ticker["gsap.ticker -> Lenis (scrollerProxy)"] --> Morph["Scroll-Linked SVG Logo & Section Header Morph"]
  Ticker --> Pin["Pinned 9-Chapter Chronicle + +=6000px Skew Marquee"]
  Wheel["Non-Passive Wheel deltaY"] --> Portal["rAF Cubic-Ease Horizontal Exhibition Portal"]
```

### Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "ticker"` · `label: "Lenis + GSAP Ticker"` · `sublabel: "Frame-Locked Proxy"`
- **Node 2 (`col: 0, row: 1`):** `id: "media"` · `label: "Dual-Device Tree"` · `sublabel: "matchMedia + Mobile"`
- **Node 3 (`col: 1, row: 0`):** `id: "pin"` · `label: "Pinned 9-Era Split"` · `sublabel: "1988–2006 + MP4 Inset"`
- **Node 4 (`col: 1, row: 1`):** `id: "marquee"` · `label: "6000px Skew Type"` · `sublabel: "+15° to -15° Scrub"`
- **Node 5 (`col: 2, row: 0`):** `id: "portal"` · `label: "rAF Wheel Gallery"` · `sublabel: "Cubic Horizontal Modal"`
- **Edges:** `ticker -> pin ("Scrub")`, `ticker -> marquee ("Skew")`, `media -> pin ("Adapt")`, `pin -> portal ("Open Portal")`

## 4. Deep-Dive Motion Subsystems (Verified Source Paths)

1. **Frame-Locked Lenis-to-GSAP `scrollerProxy` & SVG Header Morphing** (`src/layout/Layout.tsx`, `src/layout/navbar/components/Navbar.tsx`):
   - Disables Lenis internal RAF (`autoRaf: false`) and ticks it inside `gsap.ticker` with `ScrollTrigger.scrollerProxy(window, ...)` to eliminate scroll-pin jitter; morphs centered `logos-01.svg` to top-left `logos-03.svg` (`scale: 0.7`) and swaps SVG chapter titles (`the-legacy.svg`, `the-artist.svg`) on `[data-section-title]` overlap.
2. **Pinned 9-Chapter Chronicle & `+=6000px` Skew Marquees** (`src/features/GaintText/`, `src/features/CareerHighlights/components/DesktopCareerHighlights.tsx`, `Hero.tsx`):
   - Pairs a CSS `polygon()` trapezoid hero cutout and `force3D: true` rotated word reveals with `gsap.matchMedia()` horizontal skew marquees (`+=6000` desktop / `+=3000` mobile) and a `ScrollTrigger`-pinned right media column crossfading 9 career chapters (`1988–2006`) behind a looping `Artistic.mp4` inset.
3. **Custom `rAF` Momentum Horizontal Exhibition Portal** (`src/features/ShowcaseModal/components/ShowcaseModal.tsx`, `hooks/useHorizontalScroll.ts`):
   - Full-screen `createPortal` (`z-[100]`) intercepting vertical `wheel` `deltaY` (`passive: false`) into a cubic ease-out `requestAnimationFrame` horizontal gallery that fades sticky editorial copy as archival photography glides across via scroll-linked `translateX`.
