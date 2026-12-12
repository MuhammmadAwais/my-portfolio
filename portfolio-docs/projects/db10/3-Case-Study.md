# DB10 — Dual-Audience Case Study & Asset Map (Code-Verified)

## 1. Hero Metadata

- **Slug:** `db10`
- **Title:** DB10 — Dennis Bergkamp Digital Monograph & GSAP Motion Exhibition
- **Short Name:** DB10
- **Tagline:** Magazine-grade art direction powered by a frame-locked Lenis + GSAP `scrollerProxy` runtime, `6,000px` kinetic marquees, and custom `rAF` horizontal galleries.
- **Role:** Creative Frontend & Motion Engineer
- **Year:** 2025
- **Live URL:** `https://db10.vercel.app`
- **Top Stack Pills:** `React 19` · `TypeScript` · `GSAP ScrollTrigger` · `Lenis Ticker Proxy` · `Tailwind CSS v4` · `SVG Geometry`

## 2. Editorial Narrative

- **Executive Summary:** Built across 63 TypeScript modules (`6,400` LOC) with bespoke `PP Telegraf` and `PP Neue Machina` typography, DB10 is an interactive exhibition celebrating football artist Dennis Bergkamp (_"The Iceman"_). Every scroll beat is choreographed like an archival monograph—blending notched trapezoid frames, tactical pitch schematics, 9-era pinned video/photo crossfades, and momentum horizontal portals.
- **The Product Friction (Problem):** Standard tribute and heritage brand sites flatten rich archival photography into static vertical templates—or suffer from jarring scroll-pin jitter when mixing smooth-scrolling libraries with pinned horizontal typography and video insets.
- **The Architectural & UX Solution:** We slaved `Lenis` (`autoRaf: false`) directly to `gsap.ticker` via `ScrollTrigger.scrollerProxy` so every pinned transition stays locked to the sub-pixel. As visitors scroll, the centered SVG crest morphs into the top-left corner, `[data-section-title]` sensors swap vector chapter headers, `+=6000px` marquees skew `±15°`, a pinned 2-column chronicle crossfades 9 career eras (`1988–2006`) over `Artistic.mp4`, and a custom `requestAnimationFrame` cubic-easing portal translates vertical wheel energy into a horizontal gallery.

## 3. Implementation Highlights

- `Lenis` (`autoRaf: false`) slaved to `gsap.ticker` + `scrollerProxy` for zero-jitter pinned scroll timelines
- CSS `polygon()` notched hero framing, scroll-linked SVG logo morphing & vector football-pitch canvas
- `+=6000px` scrub-skewed kinetic marquees (`±15°`) + pinned 2-column 9-chapter (`1988–2006`) chronicle
- Custom `requestAnimationFrame` cubic-easing `ShowcaseModal` translating vertical wheel `deltaY` into horizontal slides

## 4. Curated Asset Mapping (`C:\Users\Prime\Downloads\projects\db10`)

| Case Study Slot               | Source File            | Framing Note                                                              |
| :---------------------------- | :--------------------- | :------------------------------------------------------------------------ |
| **Hero Poster & Carousel 01** | `db10-journey.png`     | `9/10` — Best magazine-grade asymmetric split layout                      |
| **3D Loop Carousel 02**       | `db10-artisit.png`     | `8.5/10` — Stark white pitch line-art canvas _(note filename `artisit`)_  |
| **3D Loop Carousel 03**       | `db10-navmodel.png`    | `8.5/10` — Full-bleed burgundy navigation curtain (`EN / IT / FR`)        |
| **3D Loop Carousel 04**       | `db10-main.png`        | `8/10` — Notched-frame vintage stadium hero                               |
| **3D Loop Carousel 05**       | `db10-sideprofile.png` | `7.5/10` — Angled 3D depth-of-field macro shot _(skip `db10-mockup.png`)_ |
