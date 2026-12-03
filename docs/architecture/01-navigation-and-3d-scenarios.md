# 01 — Frontend Navigation, 3D & Animation Scenarios

## Problem Statement

A macOS portfolio enforces a locked `100dvh` (`overflow: hidden`) desktop viewport, yet our flagship goals also require:

1. **Scroll-triggered Awwwards storytelling** (`Lenis` + `GSAP ScrollTrigger`) for project case studies.
2. **Interactive 3D `.glb` scenes** (`React Three Fiber`) and a **Dynamic Shader Wallpaper** without dropping Lighthouse Performance below `95`.
3. **Mobile excellence** (`<768px`) where 50%+ of social/recruiter clicks originate.
4. **Crawlable URLs** for Google SEO, AI search engines (ChatGPT/Perplexity), and direct deep-linking on resumes.

---

## Scenario 1A — Direct-to-OS + Next.js Dual Routes + Code-Split 3D/GSAP _(Accepted)_

### How It Works

- **Desktop (`>=768px`):** Lands directly in the interactive `100dvh` macOS Sequoia/Tahoe Desktop (`<0.8s` LCP).
- **Mobile (`<768px`):** Automatically renders the touch-native **iOS Shell** from Figma (`Home Screen`, app icons, spring bottom sheets).
- **Dual-Route Case Studies & Editorial Mode:**
  - Every flagship project has a real static/cached Next.js route: `/projects/[slug]`.
  - Navigating from inside macOS opens the case study inside a maximizable **macOS Safari / Reader Window** (via Next.js Intercepting/Parallel Routes or shared Case Study view component), while direct links, search crawlers, and the Menu Bar **Editorial View** toggle render a full-bleed scrollable Apple-product-page layout.
- **Strict Code-Splitting Budget:**
  - **Initial `/` Critical Path:** `Motion` (`motion/react`) springs + CSS/lightweight canvas shader wallpaper only (`0 KB` of Three.js, GSAP, or Lenis in the root bundle).
  - **Lazy 3D (`next/dynamic`, `ssr: false`):** `React Three Fiber` + `@react-three/drei` (Draco `.glb`) loads on demand when opening `Contact.app` (3D Globe), `About.app`, or `.glb` Quick Look, enforcing at most **1 active WebGL `<Canvas>`** (`frameloop="demand"` when idle).
  - **Scoped `Lenis` + `GSAP ScrollTrigger`:** Loaded dynamically strictly inside scrollable Case Study & Editorial containers so native desktop pointer/drag events are never hijacked.

### Pros & Tradeoffs

- **Pros:** Zero entry delay for busy recruiters; `95–100` Lighthouse; 100% crawlable URLs; genuine Next.js 16 App Router mastery.
- **Tradeoffs:** Requires disciplined boundary between OS window state and Next.js route state.

---

## Scenario 1B — 3D MacBook Hardware Scroll-Zoom Intro → macOS _(Rejected)_

### How It Works

- Visitor lands in a 3D studio scene with a `.glb` MacBook Pro; scrolling opens the lid and zooms the camera into the screen before unlocking the `100dvh` macOS desktop.

### Why Rejected

- Forces a `~150–250 KB` Three.js + `.glb` download onto the critical LCP path, adds 3–4 seconds of friction before recruiters see a single project, and hurts mobile battery/INP.

---

## Scenario 1C — Pure Single-Page `100dvh` OS Only _(Rejected)_

### How It Works

- Everything lives inside `/` React state (`isOpen` flags) with no `/projects/[slug]` routes and no Editorial Scroll View.

### Why Rejected

- Cannot share a direct link to a specific case study on LinkedIn/resumes, weakens SEO/AIO indexing, and traps recruiters who want a quick top-to-bottom scan.
