# Integri AI — 3-App Ecosystem Architecture & Technical Blueprint (100% Code-Verified)

**Repositories:**

1. **Core AI Workspace (`www.integri.app`):** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\integri-updated\integri-web-chatbot` (**31** routes · **16** feature slices · **28** models across **9** providers · **29** locales)
2. **Enterprise 3D Showcase (`enterprise.integri.app`):** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\Integri-Landing` (**5** routes · **8** WebGL/AR scenes · **23-card** 3D ring carousel · **6,000px** GSAP ScrollTrigger timeline)
3. **AI Operations & Memory Admin (`integri-ai-admin` v4.1.0):** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\datta-able-free-react-admin-template` (**27** routes · **31,842** LOC · virtualized ops tables & **5-page** Personalization/Memory calibration suite)

---

## 1. Executive Thesis

Integri AI is a three-application commercial AI ecosystem unifying **28 chat models + 1 realtime 16kHz PCM voice model across 9 LLM providers** (`OpenAI GPT-5.4/5.2`, `Anthropic Claude Haiku 4.5`, `Google Gemini 3/2.5`, `xAI Grok 4`, `DeepSeek Reasoner`, `Perplexity Sonar`, `Mistral`, `GLM`, `Integri`) under one persistent **Global Memory** layer—allowing users to stream up to **6 concurrent WebSocket Multi-Chat lanes**, pack entire GitHub repositories up to **1,000,000 tokens** off-main-thread, deploy RAG-backed Custom Agents, and administer personalization memory thresholds from a virtualized operations console.

## 2. Verified Tech Stack Matrix (`package.json`)

- **Core Workspace (`integri-web-chatbot`):** React `19.2.0`, TypeScript `5.9.3`, Vite `7.2.4` (SWC), React Router `7.9.6`, Redux Toolkit `2.11.0` (7 slices), Tailwind CSS v4 (`4.1.17`), Framer Motion `12.38.0`, GSAP `3.14.2`, `i18next` `25.8.0` (**29 locales**), Vitest `4.0.18`
- **Streaming, Workers, PDF & Repo Tooling:** Native `WebSocket` (`WebSocketsService.ts` + `VoiceWebSocketService.ts` 16kHz PCM + VAD), Web Workers (`repoPackerWorker.ts` with `JSZip` `3.10.1` + `js-tiktoken` `1.0.21` + `jsPDF` `4.2.1` + `octokit` `5.0.5`), `pdf-lib` `1.17.1` + `react-pdf` `10.2.0`, `katex` `0.16.38`, **3 Vercel Edge Functions** (`api/proxy-repo.ts`, `api/preview.ts`, `api/home-preview.ts` + 14 crawler UA rewrites)
- **Auth, Cloud & Billing:** FastAPI/WS Backend (`integri.cloud`), AWS S3 Presigned Uploads + OCR Polling, Firebase `12.6.0` (Auth + Firestore `Users`/`Blogs`), RevenueCat Web SDK (`@revenuecat/purchases-js` `1.23.0`)
- **Enterprise 3D Site (`Integri-Landing`):** React, Three.js `0.152.2`, `@react-three/fiber` `8.13.0`, `@react-three/drei` `9.76.0`, `<model-viewer>` `3.4.0` (WebXR / Quick Look AR), GSAP `ScrollTrigger`
- **Operations Console (`integri-ai-admin`):** React `19.2.0`, TanStack Query `5.100.9`, TanStack Table `8.21.3` + `@tanstack/react-virtual` `3.13.23`, Redux Toolkit, single-flight Axios 401 refresh queue (`2,578`-line `backendApi.ts`)

## 3. System Architecture & 3-Tier Data Flow

```mermaid
flowchart LR
  Playground["Multi-Chat UI (Up to 6 WS Lanes)"] --> Sockets["Isolated Per-Lane WebSockets"]
  Worker["Web Worker Repo Packer (1M Tokens)"] --> Edge["Vercel Edge Proxy + S3 Presigned OCR"]
  Sockets --> Cloud["Integri Cloud (9 Providers · 28 Models + Global Memory)"]
  Admin["Virtualized Ops & Memory Calibration Console"] --> Cloud
```

### Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "lanes"` · `label: "6-Lane Multi-Chat"` · `sublabel: "Isolated WS per Model"`
- **Node 2 (`col: 0, row: 1`):** `id: "worker"` · `label: "Repo & PDF Workers"` · `sublabel: "1M-Tok Tiktoken + S3"`
- **Node 3 (`col: 1, row: 0`):** `id: "gateway"` · `label: "9-Provider Router"` · `sublabel: "28 LLMs + 16kHz Voice"`
- **Node 4 (`col: 1, row: 1`):** `id: "memory"` · `label: "Global Memory & RAG"` · `sublabel: "Cross-Model + Agents"`
- **Node 5 (`col: 2, row: 0`):** `id: "edge"` · `label: "Edge Proxy & SEO"` · `sublabel: "3 Edge Fns · 14 Bots"`
- **Node 6 (`col: 2, row: 1`):** `id: "ops"` · `label: "Ops & Memory Admin"` · `sublabel: "Virtualized Calibration"`
- **Edges:** `lanes -> gateway ("Fan-Out WS")`, `worker -> edge ("Pack & OCR")`, `edge -> memory ("Ground")`, `memory -> gateway ("Hydrate")`, `ops -> memory ("Calibrate")`

## 4. Deep-Dive Engineering Subsystems (Verified Source Paths)

1. **Concurrent Multi-Lane WebSocket Fan-Out** (`src/pages/Playground.tsx`, `src/features/playground/hooks/usePlaygroundLane.tsx`, `src/services/WebSocketsService.ts`):
   - Broadcasts a single `globalPrompt`/`triggerId` across up to **6 concurrent lanes** (`2 Free / 4 Premium / 6 Pro`), mixing standard models and RAG-backed Custom Agents (`gpt_id` + system `instructions`). Each lane lazily provisions its own `session_id` and isolated `WebSocketService` instance with independent optimistic rollback.
2. **Off-Main-Thread 1M-Token GitHub Repo Packer & 4-Step S3 OCR Pipeline** (`src/features/chat/services/repoPackerWorker.ts`, `api/proxy-repo.ts`, `src/utils/uploadFilesPipeline.ts`, `src/pages/PdfChat.tsx`):
   - Fetches repo zipballs through a Vercel Edge proxy (`ETag` + `GITHUB_TOKEN`, `50MB` guard) into a Web Worker (`JSZip`) that strips binaries/lockfiles, prioritizes `logic → config → docs`, counts `cl100k_base` tokens (`js-tiktoken`) up to **1,000,000 tokens**, renders a compact PDF (`jsPDF`), and stores blobs outside Redux (`repoBlobStore.ts`).
   - File attachments run a 4-step presigned AWS S3 `PUT` + `/files/process` OCR polling loop (`2s` interval, `90s` ceiling), while `PdfChat.tsx` exports sticky-note annotations client-side via `pdf-lib`.
3. **3D/WebGL Enterprise Ring & Virtualized AI Operations Console** (`Integri-Landing/src/components/three/FeatureCarousel.jsx`, `AboutUsPage.jsx`; `integri-ai-admin/src/api/backendApi.ts`):
   - `FeatureCarousel.jsx` orbits **23 feature cards** in R3F (`radius = 22`) with back-face angle culling and Framer Motion HUD sync alongside a `6,000px` GSAP `ScrollTrigger` refractive glass (`transmission: 0.98`, `ior: 1.5`) timeline and WebXR `<model-viewer>` AR.
   - `integri-ai-admin` manages AI models, tier limits, `@tanstack/react-virtual` news/blog tables, and a 5-route Personalization Memory calibration & backfill suite.
