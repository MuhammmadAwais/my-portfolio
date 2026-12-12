# Nexar Dispatch — System Architecture & Motion Blueprint (100% Code-Verified)

**Repository:** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\nexar-dispatch`
**Live Domain:** `https://www.nexardispatch.com`
**Scale:** **64** TypeScript/React modules (**6,105** LOC) · **4** Next.js 16 App Router routes (`/`, `/about`, `/contact`, `/tokens`) · **GSAP `MotionPathPlugin` `400vh`** scroll highway + **R3F 3D Contact Desk**

---

## 1. Executive Thesis

Nexar Dispatch is a high-converting B2B freight-dispatch web platform built on Next.js `16.3.0`, React `19.2.8`, and Tailwind CSS v4—combining `next/dynamic` lazy-loaded viewport architecture, a **`400vh` GSAP `MotionPathPlugin` scroll-scrubbed truck highway timeline**, a procedural + FBX **React Three Fiber 3D Contact Workstation**, and a self-documenting `/tokens` design-system route.

## 2. Verified Tech Stack Matrix (`package.json`)

- **Core & Styling:** Next.js `16.3.0` (App Router), React `19.2.8`, TypeScript `5`, Tailwind CSS v4, live `/tokens` token-inspection route
- **Motion & 3D WebGL:** GSAP `3.15.0` (`ScrollTrigger` + `MotionPathPlugin`) + `@gsap/react`, Lenis `1.3.26`, Framer Motion `13.1.0`, Three.js `0.185.1` + `@react-three/fiber` `9.7.0` + `@react-three/drei` `10.7.8`

## 3. Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "shell"` · `label: "Next.js 16 Split UI"` · `sublabel: "Desktop/Mobile Dynamic"`
- **Node 2 (`col: 1, row: 0`):** `id: "path"` · `label: "GSAP MotionPath"` · `sublabel: "400vh SVG Truck Scrub"`
- **Node 3 (`col: 1, row: 1`):** `id: "r3f"` · `label: "R3F 3D Contact Desk"` · `sublabel: "FBX + Procedural Scene"`
- **Node 4 (`col: 2, row: 0`):** `id: "tokens"` · `label: "Live /tokens Spec"` · `sublabel: "Tailwind v4 Governance"`
- **Edges:** `shell -> path ("Lazy-Load")`, `shell -> r3f ("Mount")`, `tokens -> shell ("Tokenize")`
