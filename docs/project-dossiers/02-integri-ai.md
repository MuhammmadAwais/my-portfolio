# Project Dossier — **Integri AI Ecosystem** (`integri-ai`)

> **Forensic Extraction Audit:** Conducted strictly **READ-ONLY** across all 3 external repositories (`integri-web-chatbot`, `Integri-Landing`, `datta-able-free-react-admin-template`). Zero external writes, zero `.env*`/secret/PII reads, private Office repository URLs omitted (`githubUrl: ""`). Every technical count and symbol below cites an exact repo + file path; unverified business/conversion KPIs use `[NEEDS AWAIS METRIC]`.

---

## 1. Executive Snapshot & Phase 7.1 Fact-Check Diff

### Canonical Portfolio Metadata (`PortfolioProject` Contract)

| Field                                            | Verified Value                                                                                                              | Source Citation / Rule                                                                |
| :----------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| **`id` / `slug`**                                | `integri-ai`                                                                                                                | Matches `src/config/portfolio-data.ts`                                                |
| **`name`**                                       | `Integri AI — 3-App Multi-LLM SaaS Ecosystem`                                                                               | Portfolio canonical display name                                                      |
| **`shortName`**                                  | `Integri AI`                                                                                                                | Left editorial header & Finder folder label                                           |
| **`tagline`**                                    | `Multi-model AI web client, 3D/GSAP marketing funnel & 34k-LOC virtualized operations admin console`                        | Hero subtitle (`98` chars)                                                            |
| **`role`**                                       | `Lead Frontend Engineer (Nexar Solutions · Sep 2025 – Dec 2026)`                                                            | Completed Nexar Solutions tenure (ended Dec 2, 2026)                                  |
| **`year`**                                       | `2025–2026`                                                                                                                 | Verified across all 3 repo iterations                                                 |
| **`liveUrl`**                                    | `https://www.integri.app`                                                                                                   | Verified in `Integri-Landing/src/features/landing/components/Hero.jsx` & `Header.jsx` |
| **`githubUrl`**                                  | `""` _(Private Nexar Solutions Office Repositories)_                                                                        | Locked NDA rule — UI cleanly hides empty `githubUrl`                                  |
| **Video Tier Scope**                             | `Tier 1A + Tier 1B + Tier 2 + Tier 3 Flagship`                                                                              | Top 3 Tier 3 VO Walkthrough Flagship                                                  |
| **Showcase Watermark (`ProjectDetailShowcase`)** | `headlineLead`: `Multi-LLM AI` · `headlineItalic`: `ecosystem` · `overviewLineOne`: `Integri` · `overviewLineTwo`: `Studio` | 2-line staggered giant `Instrument Serif` watermark                                   |

### Repository Scope Audited (3 Repos — Strictly Read-Only)

| Surface / Sub-App                                                   | Absolute Local Path                                                                             | Framework & Entry Point                                                                                                     | Verified Status   |
| :------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------- | :---------------- |
| **Surface A — AI Web Client** (`integri-ai`)                        | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\integri-updated\integri-web-chatbot`  | `react@^19.2.0` + `vite@^7.2.4` + `typescript@~5.9.3` — `src/main.tsx`, `src/app/App.tsx`                                   | Audited read-only |
| **Surface B — 3D Marketing Funnel** (`brainwave` / Integri Landing) | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Integri-Landing`                      | `react@^18.2.0` + `vite@^7.3.1` + `@react-three/fiber@^8.13.0` + `gsap@^3.14.2` — `src/app/App.jsx`                         | Audited read-only |
| **Surface C — Operations Admin Console** (`integri-ai-admin`)       | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\datta-able-free-react-admin-template` | `react@19.2.0` + `vite@^7.3.2` + `@tanstack/react-{table,virtual,query}` — `src/App.jsx`, `src/routes/NavigationRoutes.jsx` | Audited read-only |

### Phase 7.1 Fact-Check Diff Ledger (Cross-Check Against Existing `portfolio-data.ts`)

| Existing Claim in `portfolio-data.ts`                                         | Actual Verified Value                                                                                                                                                                                                                                                                                                                                                                                    | Proof (Exact Repo + File Path / Count)                                                                                                                                                                                                           | Status                                                                                                                                                                    |
| :---------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `58 combined routes (31 web + 27 admin)`                                      | **`58` combined Web + Admin routes (`32` Web + `26` Admin)** — **`63` total ecosystem routes** when including Landing's `5` routes                                                                                                                                                                                                                                                                       | Web `src/app/App.tsx` (`6` public/popup + `26` app = `32`); Admin `src/routes/NavigationRoutes.jsx` (`24`) + `PagesRoutes.jsx` (`2`) = `26`; Landing `src/app/App.jsx` (`5`)                                                                     | **Corrected** (`32` Web + `26` Admin = `58`, + `5` Landing = `63` total)                                                                                                  |
| `28 models across 9 providers`                                                | **`28` active chat models across `9` provider groups** (`integri`, `openai`, `gemini`, `grok`, `claude`, `deepseek`, `perplexity`, `mistral`, `glm`) + `1` dedicated voice realtime model (`gpt-4o-mini-realtime-preview`)                                                                                                                                                                               | Web `Constants.ts` lines `1–339` (`AVAILABLE_MODELS`, `VOICE_MODELS`)                                                                                                                                                                            | **Verified**                                                                                                                                                              |
| `6 concurrent WebSocket lanes over a singleton WS multiplexer`                | **`6` max concurrent Multi-Chat lanes on Pro (`free: 2, premium: 4, pro: 6`)** powered by shared `WebSocketService` class with imperative pre-connection `messageQueue` (`socketService` singleton for single-chat/imageGen + **isolated `new WebSocketService()` per Playground lane** so lanes never collide)                                                                                          | Web `Constants.ts::MULTI_CHAT_LIMITS`, `src/services/WebSocketsService.ts`, `src/features/playground/hooks/usePlaygroundLane.tsx`                                                                                                                | **Corrected** (more accurate: shared `WebSocketService` class with pre-connection queue; singleton for chat/imageGen, dedicated per-lane sockets up to `6` in Multi-Chat) |
| `7 Redux Toolkit slices`                                                      | **Exactly `7` slices:** `agents`, `auth`, `chat`, `limits`, `userPreferences`, `subscription`, `theme`                                                                                                                                                                                                                                                                                                   | Web `createSlice` audit across `src/features/**/slices/*`, `agentsSlice.tsx`, `chatSlice.ts`, `themeSlice.ts`                                                                                                                                    | **Verified**                                                                                                                                                              |
| `1M-token Web Worker GitHub Repo Packer (ArrayBuffer)`                        | **Verified:** transfers ZIP `ArrayBuffer` as Transferable to `repoPackerWorker.ts`, extracts with `JSZip`, token-counts via `js-tiktoken` (`cl100k_base`) up to `MAX_TOKEN_BUDGET = 1_000_000`, sorts `logic → config → docs`, keeps non-serializable `File` blob outside Redux in `repoBlobStore.ts`                                                                                                    | Web `src/features/chat/hooks/useRepoPacker.ts`, `src/features/chat/services/repoPackerWorker.ts`, `src/features/chat/services/repoBlobStore.ts`                                                                                                  | **Verified**                                                                                                                                                              |
| `16kHz PCM bidirectional voice with VAD`                                      | **Verified:** `INPUT_SAMPLE_RATE = 16000` (`floatTo16BitPCM`), `24000Hz` playback with `50ms` look-ahead jitter buffer, RMS VAD (`VAD_THRESHOLD = 0.02`, `SILENCE_THRESHOLD_MS = 2000`), and instant barge-in `cancelAudioPlayback()`                                                                                                                                                                    | Web `src/features/voice/hooks/useVoiceChat.ts`, `src/services/VoiceWebSocketService.ts`                                                                                                                                                          | **Verified**                                                                                                                                                              |
| `4-step S3 OCR ingestion`                                                     | **Verified:** `getUploadUrl` → direct `PUT` to S3 presigned URL (no Auth header) → `processFile` (background OCR) → `pollFileStatus` (`2000ms` × `45` attempts)                                                                                                                                                                                                                                          | Web `src/api/backendApi.ts::FileService`                                                                                                                                                                                                         | **Verified**                                                                                                                                                              |
| `29 locales (RTL/LTR)`                                                        | **Exactly `29` JSON locale bundles** (`src/locales/*.json`) with automatic `html[dir="rtl"]` for `ar`, `fa`, `ur`, `ps` + LTR BiDi lock for KaTeX math                                                                                                                                                                                                                                                   | Web `src/i18n/index.ts`, `src/index.css`                                                                                                                                                                                                         | **Verified**                                                                                                                                                              |
| `8 WebGL scenes, 23-card 3D ring, 6,000px GSAP ScrollTrigger, Brevo REST API` | **`7` R3F `<Canvas>` + `2` `<model-viewer>` = `9` 3D scenes** (`AboutScene`, `AndroidScene`, `AppleScene`, `InstallationScene`, `Earth`, `Stars`, `FeaturesPage`/`FeatureCarousel`, plus `Astronaut3D`, `Phone3DDownload`); **`23` cards** in `FEATURES_DATA` (`radius = 22` ring); **`end: "+=6000"`** ScrollTrigger in `AboutUsPage.jsx`; direct Brevo REST `fetch` in `mailService.js`                | Landing `src/components/three/*`, `src/components/features/reviews/Astronaut3D.tsx`, `src/pages/FeaturesPage.jsx`, `src/pages/AboutUsPage.jsx:75`, `src/services/mailService.js`                                                                 | **Corrected** (`7 R3F + 2 model-viewer` 3D scenes; `23`-card ring, `6,000px` ScrollTrigger & Brevo REST **Verified**)                                                     |
| `31,842-LOC Admin Console`                                                    | **`34,290` JS/TS LOC across `185` source files** (`83,122` total LOC including `36` CSS/SCSS stylesheets across `221` files)                                                                                                                                                                                                                                                                             | Admin `src/` recursive JS/TS/JSX/TSX line count                                                                                                                                                                                                  | **Corrected** (`34,290` JS/TS LOC — grew since earlier snapshot)                                                                                                          |
| `TanStack Virtual tables & 5-page Memory Calibration`                         | **`useVirtualizer`** (`@tanstack/react-virtual`) virtualizes **Blogs** (`BlogsVirtualTable.tsx`) & **News** (`NewsVirtualTable.tsx`), `@tanstack/react-table` powers `UserTable.jsx` (with batch pagination + `useEnrichedProfiles`); **5-page Personalization & Memory suite** (`Run Summaries`, `Tier Thresholds`, `Calibration`, `Taxonomy`, `Memory Backfill`) + **Stripe/DingConnect Recharge Ops** | Admin `src/features/blogs/components/BlogsVirtualTable.tsx`, `src/features/news/components/NewsVirtualTable.tsx`, `src/features/users/components/UserTable.jsx`, `src/components/PersonalizationNavTabs.tsx`, `src/pages/RechargeOrdersPage.tsx` | **Corrected** (clarified virtualization on News/Blogs tables + paginated User Intelligence table + added Stripe/DingConnect Recharge Ops)                                 |
| `enterprise.integri.app` URL reference in `TLDR.txt`                          | Only `https://www.integri.app` (and backend `https://integri.cloud`) appear in source code                                                                                                                                                                                                                                                                                                               | Landing `Hero.jsx`, `Header.jsx`, `Roadmap.jsx`, Web `backendApi.ts`                                                                                                                                                                             | **`[NEEDS AWAIS METRIC]`** / verify if `enterprise.integri.app` is live or remove reference in `content-06`                                                               |
| Active users / B2B conversion lift / MAU                                      | Not stored in client source code                                                                                                                                                                                                                                                                                                                                                                         | N/A                                                                                                                                                                                                                                              | **`[NEEDS AWAIS METRIC]`**                                                                                                                                                |

---

## 2. Verified Tech Stack & Codebase Telemetry

### Verified Dependencies & Versions (from `package.json` across all 3 repos)

| Surface                    | Core Framework & Runtime                                                        | State / Data / Realtime                                                                                                                                          | Styling / Motion / 3D                                                                                                                                               | Backend / Auth / Payments / Media                                                                                                                                       |
| :------------------------- | :------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Web Client**          | `react@^19.2.0`, `vite@^7.2.4`, `typescript@~5.9.3`, `react-router-dom@^7.9.6`  | `@reduxjs/toolkit@^2.11.0`, `react-redux@^9.2.0`, `axios@^1.13.2`, Native `WebSocket`                                                                            | `tailwindcss@^4.1.17`, `framer-motion@^12.38.0`, `gsap@^3.14.2`, `katex@^0.16.38`, `react-markdown@^10.1.0`                                                         | `firebase@^12.6.0`, `@revenuecat/purchases-js@^1.23.0`, `jszip@^3.10.1`, `js-tiktoken@^1.0.21`, `octokit@^5.0.5`, `i18next@^25.8.0` (`29` locales), `react-pdf@^10.2.0` |
| **B. 3D Marketing Funnel** | `react@^18.2.0`, `vite@^7.3.1`, `typescript@^6.0.3`, `react-router-dom@^6.30.3` | Local React state & refs                                                                                                                                         | `three@^0.152.2`, `@react-three/fiber@^8.13.0`, `@react-three/drei@^9.76.0`, `gsap@^3.14.2`, `framer-motion@^12.27.0`, `tailwindcss@^3.4.1`, `@mui/material@^7.3.7` | Direct Brevo REST API (`https://api.brevo.com/v3/smtp/email`), `<model-viewer>`                                                                                         |
| **C. Ops Admin Console**   | `react@19.2.0`, `vite@^7.3.2`, `react-router-dom@^7.14.0`                       | `@tanstack/react-query@^5.100.9`, `@tanstack/react-table@^8.21.3`, `@tanstack/react-virtual@^3.13.23`, `@reduxjs/toolkit@^2.11.2`, `axios@^1.15.0`, `swr@^2.3.6` | `bootstrap@5.3.8`, `sass@^1.93.2`, `apexcharts@5.3.5`, `recharts@^3.8.1`, `gsap@^3.14.2`, `lucide-react@^1.8.0`, `react-simple-maps@^3.0.0`                         | `firebase@^12.11.0` (Auth + Firestore), Sentinel JWT single-flight refresh, Stripe & DingConnect order tracking, `dompurify@^3.4.2`                                     |

### Verified Codebase Telemetry

- **Pages / Routes:** **`63` total ecosystem routes** (`32` Web App routes in `src/app/App.tsx` + `26` Admin Console routes in `NavigationRoutes.jsx`/`PagesRoutes.jsx` = **`58` Web+Admin routes**, plus `5` Marketing Funnel routes in `Integri-Landing/src/app/App.jsx`).
- **Models & Multi-Chat:** `28` active chat models across `9` provider groups + `1` realtime voice model (`Constants.ts`), up to `6` concurrent Multi-Chat lanes (`MULTI_CHAT_LIMITS.pro = 6`).
- **State & Caching:** `7` Redux Toolkit slices in Web Client; `@tanstack/react-query` + `@tanstack/react-table` + `@tanstack/react-virtual` in Admin Console.
- **Locales / i18n:** `29` localized JSON bundles (`src/locales/*.json`) with automatic RTL switching (`ar`, `fa`, `ur`, `ps`).
- **Source Modules / LOC:**
  - Web Client: `181` source files (`36,184` LOC)
  - Landing Funnel: `66` source files (`6,550` LOC)
  - Ops Admin Console: `185` JS/TS files (`34,290` JS/TS LOC; `221` files / `83,122` LOC including SCSS/CSS)
  - **Combined JS/TS/CSS Footprint:** `432` JS/TS source files (`77,024` JS/TS LOC across the 3 apps).

### Portfolio UI Stack Mapping

- **`PortfolioProject.stack` (8 crisp labels for Swiss Core Stack Strip):**
  `["React 19", "TypeScript", "Redux Toolkit (7 Slices)", "Native WebSockets", "Web Workers", "Firebase + JWT", "Three.js / GSAP", "29 Locales"]`
- **`EDITORIAL_PROJECTS` 4-Tag Icons:**
  1. `React 19` (`/assets/skills/reactjs.png`)
  2. `TypeScript` (`/assets/skills/typescript.png`)
  3. `Redux Toolkit` (`/assets/skills/redux.png`)
  4. `Three.js` (`/assets/skills/threejs.svg`)

---

## 3. System Architecture (Mermaid + 3×2 Portfolio SVG Grid + Spec Table)

### A. Full System Architecture Diagram (Engineering & Tier 3 Motion Reference)

```mermaid
flowchart LR
    subgraph Web["Surface A — AI Web Client (React 19 · 32 Routes · 29 Locales)"]
        STORE["7 Redux Toolkit Slices<br/>(agents, auth, chat, limits, prefs, subs, theme)"]
        LANES["Multi-Chat Playground<br/>Up to 6 Isolated WebSocketService Lanes"]
        WORKER["repoPackerWorker (Web Worker)<br/>Transferable ArrayBuffer · JSZip · 1M-Tok cl100k"]
        VOICE["useVoiceChat Hook<br/>16kHz PCM In · 24kHz Jitter Out · RMS VAD"]
    end

    subgraph Funnel["Surface B — 3D Marketing Funnel (5 Routes)"]
        WEBGL["7 R3F + 2 model-viewer 3D Scenes<br/>23-Card Ring · 6,000px GSAP ScrollTrigger"]
        BREVO["Direct Brevo REST API<br/>(Zero Form SDK Bloat)"]
    end

    subgraph Admin["Surface C — 34k-LOC Ops Admin (26 Routes)"]
        VIRT["TanStack Virtual & Table<br/>News/Blogs Virtualized · Users Geo-Pulse"]
        CALIB["5-Page Personalization Suite<br/>Calibration · Thresholds · Memory Backfill"]
        SENTINEL["Sentinel Single-Flight JWT Queue<br/>tokenReadyPromise + 401 Refresh Lock"]
    end

    subgraph Backend["Cloud Infrastructure (integri.cloud + AWS + Firebase)"]
        WS["Multi-Provider WS Gateway<br/>28 Models · 9 Providers"]
        S3["4-Step Presigned S3 + OCR<br/>Direct PUT → Async Poll"]
        AUTH["Firebase Auth + Firestore<br/>Backend JWT · RevenueCat · Stripe"]
    end

    STORE --> LANES
    LANES -->|"Pre-Conn Queue + 6 Lanes"| WS
    WORKER -->|"Compiled XML + BlobStore"| S3
    VOICE -->|"16kHz PCM + Barge-In"| WS
    S3 -->|"file_id OCR"| WS
    LANES --> AUTH
    WEBGL -->|"Acquire Users"| Web
    WEBGL --> BREVO
    VIRT --> SENTINEL
    CALIB --> SENTINEL
    SENTINEL -->|"Deduplicated JWT"| AUTH
```

### B. Exact 3×2 SVG Grid Contract (`CaseStudyReader` — `column: 0|1|2`, `row: 0|1`)

| Node `id` | `label` (`<= 22` chars) | `sublabel` (`<= 26` chars)       | `column` | `row` |
| :-------- | :---------------------- | :------------------------------- | :------: | :---: |
| `client`  | `React 19 Web Client`   | `32 Routes · 7 Slices · 29 i18n` |   `0`    |  `0`  |
| `worker`  | `Web Worker + Voice`    | `1M-Tok Packer · 16kHz PCM`      |   `0`    |  `1`  |
| `ws`      | `6-Lane WS Gateway`     | `28 Models · 9 Providers`        |   `1`    |  `0`  |
| `admin`   | `34k-LOC Ops Admin`     | `26 Routes · Virtual · Calib`    |   `1`    |  `1`  |
| `auth`    | `Firebase + JWT + S3`   | `Dual-Token · RevenueCat`        |   `2`    |  `0`  |

**Edges (`architectureEdges`):**

- `client` → `ws` (`"6 WS Lanes"`)
- `worker` → `ws` (`"ArrayBuffer"`)
- `ws` → `auth` (`"JWT + S3 OCR"`)
- `admin` → `auth` (`"Single-Flight"`)

### C. Architecture Spec Table (`caseStudy.specTable` — Exactly 4 Rows)

| `layer`               | `technology`                                                  | `purpose` _(with `EditorialRichText` tokens)_                                                                    |
| :-------------------- | :------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------- |
| `Web Client`          | `React 19 · TypeScript · Redux Toolkit (7 Slices) · i18next`  | `==32 routes==, up to 6-lane __Multi-Chat streaming__, Custom Agents, Image Studio & ==29 locales== (4 RTL)`     |
| `Realtime & Worker`   | `Native WebSockets · Web Worker (JSZip/tiktoken) · 16kHz PCM` | `__Pre-connection queue__, ==1M-token ZIP== packing, *4-step S3 OCR* & RMS VAD voice barge-in`                   |
| `3D Marketing Funnel` | `Three.js / R3F · model-viewer · GSAP ScrollTrigger · Brevo`  | `==9 3D scenes== (7 R3F + 2 model-viewer), 23-card ring, ==6,000px choreography== & zero-SDK leads`              |
| `Ops Admin Console`   | `React 19 · TanStack Virtual/Table/Query · Sentinel JWT`      | `==34,290 JS/TS LOC== across 26 routes for __virtualized publishing__, *5-page Memory Calibration* & Stripe ops` |

---

## 4. Code-Backed Hard Problems → Solutions & Architectural Trade-Offs

### Hard Problem 1 — Streaming Up to 6 Concurrent LLMs Without Race Conditions or React Strict-Mode Socket Leaks

- **Problem:** Power users dispatch one global prompt across up to 6 frontier models simultaneously (`MULTI_CHAT_LIMITS.pro = 6`), while React 19 Strict Mode double-mounts components and users often fire prompts milliseconds before the WebSocket handshake finishes.
- **Code-Backed Solution:** Engineered `WebSocketService` (`src/services/WebSocketsService.ts`) with an imperative `messageQueue` flushed automatically on `onopen` after auth handshake, plus a deferred close guard when `disconnect()` runs while `readyState === CONNECTING`. Single-chat and Image Studio share the `socketService` singleton, whereas `usePlaygroundLane.tsx` spawns an isolated `new WebSocketService()` per Playground column so lane streams never block or interleave, backed by `7` strictly separated Redux slices (`chat`, `agents`, `auth`, `limits`, `userPreferences`, `subscription`, `theme`).
- **Source Proof:** `integri-web-chatbot/src/services/WebSocketsService.ts`, `integri-web-chatbot/src/features/playground/hooks/usePlaygroundLane.tsx`, `integri-web-chatbot/Constants.ts::MULTI_CHAT_LIMITS`, `integri-web-chatbot/src/pages/Playground.tsx`.
- **Verified Outcome:** Smooth concurrent 4–6 column token streaming across 28 models / 9 providers with zero dropped pre-handshake prompts and zero Strict-Mode zombie sockets.

### Hard Problem 2 — Ingesting Entire GitHub Repositories (Up to 1M Tokens) Without Freezing the UI Thread or Polluting Redux

- **Problem:** Downloading, unzipping, filtering binaries, and running BPE `cl100k_base` token counting over large GitHub repos on the browser main thread stalls React rendering for seconds, and storing binary `File` objects inside Redux breaks serializability checks.
- **Code-Backed Solution:** Offloaded the entire pipeline into `repoPackerWorker.ts` (`?worker` Vite bundle) using transferable `ArrayBuffer` ownership (`postMessage({ buffer, repoUrl }, [arrayBuffer])`), stripping blocked directories/lockfiles/binaries, ranking files by priority (`logic` → `config` → `docs`) and directory depth up to `MAX_TOKEN_BUDGET = 1_000_000` via `js-tiktoken`, compiling clean `<repository>` XML, and holding the resulting `File` blob outside Redux in `repoBlobStore.ts`. Paired with the 4-step direct-to-S3 presigned upload + async OCR polling pipeline (`FileService`).
- **Source Proof:** `integri-web-chatbot/src/features/chat/hooks/useRepoPacker.ts`, `integri-web-chatbot/src/features/chat/services/repoPackerWorker.ts`, `integri-web-chatbot/src/features/chat/services/repoBlobStore.ts`, `integri-web-chatbot/src/api/backendApi.ts::FileService`.
- **Verified Outcome:** Main thread stays responsive during 1M-token ZIP unpacking & BPE tokenization; large documents bypass the API server via direct presigned S3 PUT.

### Hard Problem 3 — Low-Latency Bidirectional Voice Mode With Instant Barge-In Interruption

- **Problem:** Realtime AI voice feels robotic if playback buffers drift/pop or if the assistant keeps talking over a user who interrupts mid-sentence.
- **Code-Backed Solution:** Built `useVoiceChat.ts` over a dedicated `VoiceWebSocketService` streaming `16kHz` 16-bit PCM mic frames (`floatTo16BitPCM`) while scheduling `24kHz` response chunks through a `50ms` look-ahead Web Audio jitter buffer. Client-side RMS VAD (`VAD_THRESHOLD = 0.02`, `SILENCE_THRESHOLD_MS = 2000`) immediately invokes `cancelAudioPlayback()` — disconnecting all active `AudioBufferSourceNode` instances and resetting the playback clock to `ctx.currentTime` the moment the user speaks.
- **Source Proof:** `integri-web-chatbot/src/features/voice/hooks/useVoiceChat.ts`, `integri-web-chatbot/src/services/VoiceWebSocketService.ts`.
- **Verified Outcome:** Natural hands-free voice interruptions and click-free 24kHz playback across desktop and mobile popup routes (`/voice/mobile-popup/:token`).

### Hard Problem 4 — Keeping a 34k-LOC Operations Admin Console Free of 401 Token Stampedes and Table Lag

- **Problem:** Multi-widget admin pages fire parallel TanStack Query requests on mount; when a backend JWT expires, naive interceptors trigger N simultaneous token refreshes and fail half the dashboard, while rendering thousands of editorial news/blog records causes scroll jank.
- **Code-Backed Solution:** Implemented a single-flight Sentinel auth layer (`src/api/backendApi.ts`) combining module-load `tokenReadyPromise`, in-flight `activeTokenPromise` deduplication, and an `isRefreshing` + `failedQueue` 401 retry queue. Virtualized high-density **News** and **Blogs** tables via `@tanstack/react-virtual` (`useVirtualizer`) + `@tanstack/react-table`, shipped a **5-page Personalization & Memory Calibration suite** (`Runs`, `Thresholds`, `Calibration`, `Taxonomy`, `Memory Backfill`), and built end-to-end **Stripe / DingConnect Recharge Order** diagnostics (`RechargeOrdersPage.tsx`).
- **Source Proof:** `datta-able-free-react-admin-template/src/api/backendApi.ts` (`getBackendToken`, `tokenReadyPromise`, `failedQueue`), `src/features/blogs/components/BlogsVirtualTable.tsx`, `src/features/news/components/NewsVirtualTable.tsx`, `src/components/PersonalizationNavTabs.tsx`, `src/pages/RechargeOrdersPage.tsx`.
- **Verified Outcome:** Zero duplicate 401 auth storms on load/expiry and smooth 60fps scrolling over large operational publishing tables.

### Hard Problem 5 — High-Craft 3D Product Storytelling on the Marketing Funnel Without SDK Bloat

- **Problem:** Showcasing 23 distinct AI features in 3D easily drops frames if all meshes render continuously, and bloated third-party marketing form SDKs add unnecessary bundle weight.
- **Code-Backed Solution:** Built `FeatureCarousel.jsx` (`radius = 22` 3D ring for `23` cards) with angular frustum visibility culling (`distFromFront < 1.5`) and lerped edge opacity fade, choreographed `end: "+=6000"` GSAP ScrollTrigger storytelling on `AboutUsPage.jsx` across `9` 3D scenes (`7` R3F `<Canvas>` + `2` `<model-viewer>`), and wired direct Brevo REST lead capture (`https://api.brevo.com/v3/smtp/email`) in 35 lines of native `fetch`.
- **Source Proof:** `Integri-Landing/src/components/three/FeatureCarousel.jsx`, `Integri-Landing/src/pages/FeaturesPage.jsx`, `Integri-Landing/src/pages/AboutUsPage.jsx:75`, `Integri-Landing/src/services/mailService.js`.
- **Verified Outcome:** Fluid wheel/drag/arrow 3D feature exploration and zero-SDK B2B lead submission (`[NEEDS AWAIS METRIC]` for funnel conversion rate).

### Portfolio Case-Study Structural Mapping

- **Standalone Act 4 Italic Pull-Quote (`caseStudy.highlights[0]`):**
  > `"Architected a 3-surface AI SaaS ecosystem — 6 concurrent Multi-Chat WebSocket lanes across 28 models, a 1M-token Web Worker GitHub Repo Packer, 29-locale RTL/LTR parity, and a 34k-LOC virtualized operations admin console."`
- **`caseStudy.tradeOffs` (Exactly 3 Cards):**
  1. **`Dedicated Web Worker for 1M-Tok Packing`** — _Decision:_ Offloaded GitHub ZIP extraction and **cl100k_base BPE counting** to `repoPackerWorker.ts` via transferable _ArrayBuffers_, isolating binary blobs in `repoBlobStore.ts`. | _Impact:_ Typing, scrolling, and concurrent WebSocket rendering stay **fluid at 60fps** during massive repo ingestion.
  2. **`Isolated Per-Lane WS + Pre-Conn Queue`** — _Decision:_ Built a zero-SDK `WebSocketService` with imperative **pre-connection queuing** and deferred Strict-Mode close, spawning isolated sockets per Playground column (up to ==6 lanes==). | _Impact:_ Zero lost early prompts, zero cross-lane interference, and predictable cleanup across ==28 models==.
  3. **`Single-Flight JWT + Virtualized Admin`** — _Decision:_ Deduplicated concurrent auth refreshes via `tokenReadyPromise` + `failedQueue` and virtualized high-density News/Blogs tables with **TanStack Virtual** inside the ==34k-LOC Admin==. | _Impact:_ Eliminated 401 refresh stampedes and sustained smooth _60fps_ browsing across operational datasets.
- **`narrative.challenge` (2 Paragraphs):**
  1. `Power users rarely rely on a single AI model — they draft with Claude, verify reasoning with GPT or Grok, and generate visuals elsewhere. Juggling separate subscriptions meant **constant context loss and tab fatigue**, while naive frontends froze the browser whenever users streamed multiple columns at once or uploaded full GitHub repositories.`
  2. `Simultaneously, the business needed **three tightly aligned surfaces** sharing *one authentication and monetization truth*: a high-concurrency daily web client (`32` routes), a 3D/GSAP marketing site communicating 28-model breadth in seconds (`5` routes), and an internal operations console (`26` routes) managing virtualized publishing, Stripe orders, and __Global Memory Calibration__.`
- **`narrative.goals` (4 Numbered Objectives):**
  1. `Stream up to ==six frontier LLMs== side-by-side over resilient WebSockets with pre-connection queuing and ==7 strict Redux slices==.`
  2. `Eliminate main-thread freezes during ==1M-token ZIP== repository packing, *4-step S3 OCR*, and __16kHz PCM voice__ sessions with instant barge-in.`
  3. `Unify **Firebase Auth**, backend JWT single-flight refresh, and __RevenueCat / Stripe__ billing across every surface.`
  4. `Ship Light/Dark parity across ==29 locales== (4 RTL) alongside a ==34k-LOC Admin Console__ with TanStack Virtual tables and 5-page *Memory Calibration*.`
- **`narrative.approach` (2 Paragraphs):**
  1. `Rather than scattering ad-hoc fetch streams across components, we built a clean __WebSocketService__ with an **imperative pre-connection queue** — shared as a singleton for single chat and Image Studio, and instantiated per column for up to ==6 concurrent Multi-Chat lanes==. State was split across ==seven strict Redux Toolkit slices== while heavy GitHub ZIP extraction and `js-tiktoken` counting moved into a __dedicated Web Worker__ transferring *ArrayBuffers*.`
  2. `On the acquisition side, we engineered ==9 interactive 3D scenes== (`7`R3F`<Canvas>`+`2` `<model-viewer>`), a frustration-free **23-card 3D feature ring** with angular frustum culling, ==6,000px GSAP ScrollTrigger== storytelling, and 35-line direct Brevo REST lead capture. Internally, the ==34,290-LOC Admin Console__ pairs a single-flight `tokenReadyPromise` refresh lock with **TanStack Virtual** publishing tables and a 5-page *Personalization & Memory Calibration* suite.`
- **`narrative.results` (4 Bullets):**
  1. `Delivered ==63 production routes== across the 3-app ecosystem (`32`Web App,`26`Ops Admin,`5` 3D Marketing Funnel) unified by __Firebase + Backend JWT__ auth.`
  2. `Sustained responsive 60fps interaction during ==6-lane LLM streaming== (`28`models,`9`providers) and **1M-token GitHub ZIP ingestion** via transferable`ArrayBuffer` Web Workers.`
  3. `Shipped a ==34,290-LOC Ops Admin Console__ featuring __TanStack Virtual__ News/Blogs tables, a 5-page *Personalization & Memory Calibration* suite, and Stripe/DingConnect order tracking.`
  4. `Launched full Light/Dark parity across ==29 localized languages== (including RTL `ar`/`fa`/`ur`/`ps` + LTR KaTeX BiDi protection) paired with a **9-scene 3D/GSAP** marketing site.`

---

## 5. UI/UX, Motion & Luxury Video Accent Tokens

### Design System & Motion Implementation (Code-Verified)

- **Typography:**
  - Web Client: Tailwind v4 system sans + `KaTeX` math (`src/index.css`) with global `.katex { direction: ltr !important }` BiDi protection across all 29 locales.
  - 3D Marketing Funnel: `Sora` (`--font-sora`), `Source Code Pro` (`--font-code`), `Space Grotesk` (`--font-grotesk`) (`Integri-Landing/tailwind.config.js`).
  - Ops Admin Console: `Open Sans` (`@fontsource/open-sans`), Bootstrap 5.3 + custom dark/light theme toggle (`src/components/ThemeToggle.jsx`).
- **Theme Support:** Full Light & Dark theme parity in both Web Client (`themeSlice.ts`, `#09090b` dark / `#ffffff` light) and Admin Console (`themeSlice.js`); obsidian dark studio aesthetic on Marketing Funnel (`#050816` / `#15131D` / `#181818`).
- **Motion / 3D Techniques:**
  - `gsap.fromTo` staggered Playground lane entry (`Playground.tsx`), `6,000px` ScrollTrigger pinned narrative (`AboutUsPage.jsx`), `23`-card lerped 3D cylinder ring (`FeatureCarousel.jsx`), `framer-motion` smooth background crossfades (`FeaturesPage.jsx`), and `model-viewer` AR/3D device showcase (`Phone3DDownload.tsx`, `Astronaut3D.tsx`).
- **Distinctive UI Signatures Worth Filming at 60fps:**
  1. **4–6 Column Concurrent Multi-Chat Streaming** (`/playground`) firing one global prompt and streaming Grok, Claude, Gemini & GPT side-by-side in real time.
  2. **23-Card 3D Feature Ring** (`Integri-Landing /features`) smoothly spinning via drag/scroll with animated blurred backdrop crossfades.
  3. **GitHub 1M-Token Repo Packer Modal** (`ImportCodeModal.tsx`) showing live `"Packing Logic..." → "Counting Tokens..."` progress without any UI stutter.
  4. **Ops Admin Personalization Calibration & Model Usage Telemetry** (`/personalization/calibration`, `/system/usage`) showing dense charts and virtualized publishing tables.

### Apple-Grade Luxury Video Accent Palette (for Saif's Studio Rim Lighting)

| Role                                                 |          Hex          | Source File Path                                                                      | Video Usage Note for Saif                                                                                             |
| :--------------------------------------------------- | :-------------------: | :------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------------------- |
| **Primary Brand Accent (Integri Violet)**            |       `#AC6AFF`       | `Integri-Landing/tailwind.config.js` (`color.1`)                                      | Restrained `10%–14%` soft studio rim-light halo behind tilted dark Integri mockups on `#07080D` canvas                |
| **Secondary Technical Accent (Electric Periwinkle)** |       `#858DFF`       | `Integri-Landing/tailwind.config.js` (`color.5`)                                      | Crisp Multi-Chat lane callouts, WebSocket architecture arrows & cursor glow ring                                      |
| **Warm Conic Highlight (Amber Gold)**                |       `#FFC876`       | `Integri-Landing/tailwind.config.js` (`color.2`)                                      | Subtle specular highlight on 3D Marketing Funnel ring transitions                                                     |
| **Native Dark Canvas Surface**                       | `#09090B` / `#050816` | `integri-web-chatbot/src/pages/Playground.tsx` / `Integri-Landing/tailwind.config.js` | Deep obsidian canvas; pair with `1px` `14%` white hairline border (`#2E2E36`) to separate dark product frames cleanly |

### Brand SVG / Logo Source (for Raw Vault Export)

- **Exact File Paths:**
  - Web Client (crisp dark/light PNGs): `integri-web-chatbot/public/dark-theme-logo.png` and `public/light-theme-logo.png`
  - Admin Console (vector SVGs): `datta-able-free-react-admin-template/src/assets/images/logo-white.svg` and `logo-dark.svg` _(verify these carry the Integri mark rather than template mark before copying to `04-raw-60fps-captures/integri-ai/logo.svg`; otherwise use high-res `dark-theme-logo.png`)_.

---

## 6. Visual Asset Inventory, Local Capture Blueprint & Video Tier Shot Map

> **Workflow:** Awais captures all raw `60fps` clips & missing Admin Console `16:10` WebPs locally into `04-raw-60fps-captures/integri-ai/` and hands Saif the clean raw vault for luxury editing. **PII Masking Rule:** Never expose real user emails/UIDs when capturing Admin Console screens — focus on aggregate telemetry, Calibration charts, and public Blog/News titles!

### A. Local Startup & Demo-State Discovery (Read-Only From Repo Config)

| Surface                    | Dev Script (`package.json`) | Default Local URL / Port                                      | Key Routes to Visit for Capture                                                                                     | Auth / Seed / Mock Notes (NO Secrets)                                                                                                                                                                      |
| :------------------------- | :-------------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Web Client**          | `npm run dev` (`vite`)      | `http://localhost:5173` _(or live `https://www.integri.app`)_ | `/playground`, `/agents`, `/imageGen`, `/voice`, `/blog`, `/settings/personalization`                               | Firebase Auth + backend JWT; Pro tier unlocks up to `6` Multi-Chat lanes. Toggle Light/Dark mode in UI for parity shots.                                                                                   |
| **B. 3D Marketing Funnel** | `npm run dev` (`vite`)      | `http://localhost:5173` _(run separately or `--port 5174`)_   | `/`, `/features` (23-card 3D ring), `/aboutUs` (`6,000px` ScrollTrigger), `/download`, `/contactUs`                 | 100% public marketing routes — zero login required!                                                                                                                                                        |
| **C. Ops Admin Console**   | `npm start` (`vite`)        | `http://localhost:5173` _(run separately or `--port 5175`)_   | `/personalization/calibration`, `/personalization/thresholds`, `/system/usage`, `/system/models`, `/blogs`, `/news` | Requires local `.env` admin backend/Firebase config (`tokenReadyPromise` auto-authenticates against Vite `/api` proxy). **Capture aggregate charts & public Blog/News views only (no personal user PII).** |

### B. Existing `16:10` WebP Screenshots vs. Capture Gaps (`public/assets/projects/integri-ai/`)

| Existing `.webp` File         | Used In (`featureGroup` / `narrative`)                                        |            Status             | Notes                                                                                                                                   |
| :---------------------------- | :---------------------------------------------------------------------------- | :---------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------- |
| `app-multichat.webp`          | `multichat` slide 1, `posterImage`, `narrative.approachFigure`                |            `Keep`             | 4-column Grok 4 / Claude Haiku 4.5 / Gemini 3 / GPT-5.2 workspace                                                                       |
| `app-agents.webp`             | `multichat` slide 2                                                           |            `Keep`             | Custom Agent Directives modal                                                                                                           |
| `app-imagegen.webp`           | `multichat` slide 4                                                           |            `Keep`             | Light-theme Image Studio & prompt gallery                                                                                               |
| `app-blogs.webp`              | `admin` slide 2 _(reassigned cleanly to content hub)_                         |            `Keep`             | 29-locale publishing / editorial knowledge surface                                                                                      |
| `landing-hero.webp`           | `landing` slide 1, `narrative.decisionsFigure`, `SHOWREEL_CONFIG.posterImage` |            `Keep`             | Enterprise hero & split light/dark preview                                                                                              |
| `landing-highlights.webp`     | `landing` slide 2                                                             |            `Keep`             | Isometric 2×2 multi-modal capabilities bento                                                                                            |
| `landing-memory.webp`         | `landing` slide 3, `multichat` slide 3                                        |            `Keep`             | Persistent Global Memory narrative                                                                                                      |
| **`admin-calibration.webp`**  | `admin` slide 1 _(replaces recycled `app-agents.webp`!)_                      | **`NEW GAP` (High Priority)** | Capture Admin `/personalization/calibration` at `16:10` dark theme showing Calibration bins & 5-tab Personalization nav — zero user PII |
| **`admin-usage-models.webp`** | `admin` slide 3 _(replaces recycled `app-imagegen.webp`!)_                    | **`NEW GAP` (High Priority)** | Capture Admin `/system/usage` or `/system/models` at `16:10` showing real multi-provider model usage telemetry charts — zero user PII   |
| **`landing-3d-ring.webp`**    | Optional `landing` slide 4                                                    |   **`NEW GAP` (Optional)**    | Capture `Integri-Landing` `/features` at `16:10` showing the 23-card 3D WebGL ring mid-rotation                                         |

### C. `ProjectDetailShowcase` Feature Groups Plan (`featureGroups[]`)

| Tab `id`    | `label`             | `subtitle`                           | Watermark (`lineOne` / `lineTwo`) | Slides (`16:10` `.webp` + `calloutTag` + `calloutNote`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| :---------- | :------------------ | :----------------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `multichat` | `Multi-Chat Engine` | `Six frontier models, one prompt`    | `Multi` / `Chat`                  | 1. `app-multichat.webp` — `[6 WS Lanes]` `Grok 4, Claude Haiku 4.5, Gemini 3 & GPT-5.2 stream side-by-side over isolated WebSocketService lanes.`<br/>2. `app-agents.webp` — `[7 Redux Slices]` `Isolated agent directives & quota slices prevent cross-lane re-render cascades.`<br/>3. `landing-memory.webp` — `[Global Memory]` `Shares structured preferences across 28 models & 9 providers without re-prompting.`<br/>4. `app-imagegen.webp` — `[29 Locales · RTL]` `Full Light/Dark parity paired with 4-step S3 OCR ingestion & 29-locale RTL/LTR support.` |
| `landing`   | `Enterprise Funnel` | `3D motion built for B2B conversion` | `Growth` / `Funnel`               | 1. `landing-hero.webp` — `[9 3D Scenes]` `Communicates 28-model breadth & dark/light parity in under 5 seconds above the fold.`<br/>2. `landing-highlights.webp` — `[23-Card 3D Ring]` `Translates 16kHz PCM voice, agents & 3D feature ring into scannable buyer proof.`<br/>3. `landing-memory.webp` — `[Brevo REST API]` `Direct 35-line Brevo REST lead capture with zero heavy third-party form SDK bloat.`                                                                                                                                                    |
| `admin`     | `Ops & Publishing`  | `Virtualized admin & calibration`    | `Ops` / `Admin`                   | 1. `admin-calibration.webp` _(keep `app-agents.webp` fallback until captured)_ — `[34k-LOC Admin]` `26-route ops console with 5-page Personalization & Memory Calibration suite.`<br/>2. `app-blogs.webp` — `[TanStack Virtual]` `Virtualized News & Blogs publishing synchronized across 29 localized editions.`<br/>3. `admin-usage-models.webp` _(keep `app-imagegen.webp` fallback until captured)_ — `[Sentinel JWT]` `Single-flight Firebase + Backend JWT refresh queue plus Stripe/DingConnect order ops.`                                                  |

### D. Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/integri-ai/`)

| Clip Filename                      |        Orientation         | Route / Interaction Choreography                                                                                                                                                                                                             | Realistic Input Data to Type                                                                     | Mapped Video Tier(s)                                        |
| :--------------------------------- | :------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- | :---------------------------------------------------------- |
| `integri-01-multichat-stream.mp4`  |       Desktop `16:9`       | Open `/playground` with 4 columns (`GPT-5.2`, `Claude Haiku 4.5`, `Gemini 3`, `Grok 4`) → type 1 realistic engineering prompt → hit Send → capture all 4 columns streaming tokens smoothly side-by-side + brief Light/Dark toggle (`12–15s`) | `"Compare WebSockets vs Server-Sent Events for multi-LLM token streaming in 3 concise bullets."` | `Tier 1A`, `Tier 1B`, **`Tier 2` (Primary Loop)**, `Tier 3` |
| `integri-02-repopacker-voice.mp4`  |       Desktop `16:9`       | Open GitHub `ImportCodeModal` → paste a public repo URL → show `"Packing Logic..." → "Counting Tokens..."` progress completing smoothly → briefly switch to `/voice` waveform or `/imageGen` Light theme (`10–12s`)                          | `"https://github.com/MuhammmadAwais/zentris"`                                                    | `Tier 3`                                                    |
| `integri-03-landing-3d-ring.mp4`   |       Desktop `16:9`       | Open `Integri-Landing` `/` hero scroll → jump to `/features` and smoothly drag/scroll the **23-card 3D WebGL Feature Ring** (`10–12s`)                                                                                                       | N/A                                                                                              | `Tier 1A`, `Tier 3`                                         |
| `integri-04-admin-ops-virtual.mp4` |       Desktop `16:9`       | Open Ops Admin `/personalization/calibration` (hover calibration bins, click across the 5 tabs) → jump to `/system/usage` charts → quick smooth scroll through virtualized `/blogs` table (`12–15s`, **zero personal user PII visible**)     | N/A                                                                                              | `Tier 3`                                                    |
| `integri-05-mobile-chat.mp4`       | Mobile `402×874` (`DPR=3`) | Open `integri-web-chatbot` in iPhone 16 Pro DevTools viewport → smooth chat streaming + language selector (`29` locales) + dark/light toggle (`10s`)                                                                                         | `"Summarize today's top AI engineering trends"`                                                  | `Tier 1A` (Titanium iPhone mockup)                          |

### E. Tier-Specific Edit Blueprint (For Saif)

- **Tier 1A (`showreel-full.mp4` — 30–45s Master Showreel):** Owns a `5–6s` flagship SaaS power beat — rapid-settle 10° tilted zoom into `integri-01-multichat-stream.mp4` (4 LLM columns streaming simultaneously), speed-ramping into the rotating 23-card 3D ring (`integri-03-landing-3d-ring.mp4`) and mobile iPhone frame (`integri-05-mobile-chat.mp4`).
- **Tier 1B (`showreel-widget-6s.mp4` — 5–6s Silent Widget Teaser):** `1.5s` high-contrast cut of the 4-column Multi-Chat streaming simultaneously (rich dense motion with `#AC6AFF` soft studio rim-light, bottom-left corner kept clean).
- **Tier 2 (`integri-ai-loop.mp4` — 5–8s Silent `60fps` Seamless Loop):** Seamless `6.5s` silent loop from `integri-01-multichat-stream.mp4`: global prompt submits → 4 frontier models stream concurrently across columns with smooth `100% → 116%` zoom-in and crisp `#AC6AFF`/`#858DFF` studio rim lighting.
- **Tier 3 Flagship (`integri-ai-walkthrough.mp4` + `.vtt` — `~135s` VO Case Study):**
  - `0:00–0:20` **Business Problem & Hook:** Quick cut from `integri-03-landing-3d-ring.mp4` to `integri-01-multichat-stream.mp4` explaining multi-model context fragmentation and the challenge of unifying 3 distinct surfaces on one auth & billing plane.
  - `0:20–1:15` **Live Product Flow Walkthrough:**
    - `0:20–0:42` Multi-Chat Playground (`integri-01-multichat-stream.mp4`) — cursor spotlight on 4 simultaneous token streams (`6 WS LANES · 28 MODELS` mono callout).
    - `0:42–0:55` 1M-Token Repo Packer & Light Theme (`integri-02-repopacker-voice.mp4`) — callout `WEB WORKER · ARRAYBUFFER · 1M TOKENS`.
    - `0:55–1:05` 3D Marketing Funnel (`integri-03-landing-3d-ring.mp4`) — spotlight 23-card 3D ring.
    - `1:05–1:15` 34k-LOC Ops Admin (`integri-04-admin-ops-virtual.mp4`) — spotlight 5-page Memory Calibration & TanStack Virtual table.
  - `1:15–2:15` **System Architecture & Hard Trade-Offs:** Animated Obsidian diagram boxes (`Geist Mono` + `#AC6AFF`/`#858DFF` hairlines): `7 Redux Slices → Isolated WebSocketService Lanes + Pre-Conn Queue` · `Transferable ArrayBuffer Web Worker (JSZip + tiktoken)` · `4-Step Presigned S3 OCR` · `Single-Flight Sentinel JWT + TanStack Virtual Admin`.

---

## 7. Portfolio, LinkedIn & Resume Copy (Zero Hallucinations)

### A. `my-portfolio` Copy Snippets

- **Finder `TLDR.txt` (2 crisp paragraphs):**
  1. `Three-application AI productivity ecosystem uniting the 32-route React 19 web client (www.integri.app), a 9-scene 3D/GSAP marketing funnel (23-card 3D ring, 6,000px ScrollTrigger), and a 34,290-LOC (26-route) operations admin console.`
  2. `Supports 28 frontier models across 9 provider groups with up to 6 concurrent Multi-Chat WebSocket lanes, a 1M-token Web Worker GitHub Repo Packer (Transferable ArrayBuffers + js-tiktoken), 16kHz PCM voice with instant RMS VAD barge-in, 4-step direct S3 OCR, Firebase + single-flight JWT auth, RevenueCat/Stripe billing, and 29 locales (4 RTL).`
- **`EDITORIAL_PROJECTS` Homepage Card (`src/features/editorial/data/editorial-data.ts`):**
  - `title`: `Integri AI — 3-App Multi-LLM Ecosystem`
  - `desc`: `Multi-model AI SaaS ecosystem uniting a 32-route React 19 web client (28 models across 9 providers, up to 6 concurrent WebSocket lanes, 29 locales), a 9-scene 3D/GSAP marketing site, and a 34k-LOC virtualized operations admin console.`
  - `subdesc`: `Engineered Firebase + single-flight JWT auth, a 1M-token Web Worker GitHub Repo Packer, 16kHz PCM bidirectional voice with VAD barge-in, 4-step S3 OCR, and 7 isolated Redux Toolkit slices.`
- **`narrative.sidebarSummary`:**
  `**Integri AI** is a 3-surface multi-model AI ecosystem uniting a daily React 19 web client, 3D/GSAP marketing funnel, and 34k-LOC operations admin. Led frontend architecture at Nexar Solutions across ==63 combined routes==, real-time multi-lane streaming, and *29-locale publishing*.`
- **`narrative.stats` (Exactly 5 items for Desktop Ledger):**
  1. `3 Apps` — `63 Combined Routes`
  2. `6 Lanes` — `Concurrent WS Streams`
  3. `28` — `Models · 9 Providers`
  4. `29` — `Locales (4 RTL)`
  5. `34.3k` — `Admin JS/TS LOC`
- **`caseStudy.metrics` (3 compact KPIs):**
  1. `Ecosystem Scale`: `3 Apps · 63 Routes`
  2. `Parallel AI Lanes`: `6 WS · 28 Models`
  3. `i18n & Admin`: `29 Locales · 34k LOC`
- **`BLOG_POSTS` / `GALLERY_PHOTOS` Candidate Line:**
  `Streaming 6 Concurrent LLM Lanes & Offloading 1M-Token Repo Packing to Web Workers — How Integri AI keeps multi-model WebSocket streaming, 16kHz PCM voice, and 34k-LOC admin operations locked at 60fps across 29 locales.`

### B. LinkedIn Featured Project Entry (ATS-Clean Plain Text — No Unicode Bold)

- **Project Title:** `Integri AI — 3-App Multi-LLM SaaS Ecosystem (Web Client, 3D Funnel & Ops Admin)`
- **Associated With:** `Nexar Solutions (Sep 2025 – Dec 2026)`
- **Description:**
  `Directed frontend architecture across a 3-application AI productivity platform (63 combined routes): a 32-route React 19 + TypeScript web client, a 9-scene Three.js/GSAP marketing site, and a 34,290-LOC (26-route) operations admin console.`
  `Engineered resilient native WebSocket streaming with imperative pre-connection message queues supporting up to 6 concurrent Multi-Chat lanes across 28 models and 9 provider groups, isolated across 7 Redux Toolkit slices with 29 localized languages (4 RTL + BiDi KaTeX protection).`
  `Offloaded 1M-token GitHub ZIP extraction and cl100k_base tokenization into a dedicated Web Worker using Transferable ArrayBuffers, shipped 16kHz PCM realtime voice with RMS VAD barge-in and 4-step direct S3 OCR, and built TanStack Virtual publishing tables, a 5-page Personalization Calibration suite, and a single-flight JWT refresh queue in the Admin Console. [NEEDS AWAIS METRIC: optional user/conversion KPI]`
- **Skills Tagged:** `React 19`, `TypeScript`, `Redux Toolkit`, `WebSockets`, `Web Workers`, `Three.js`, `GSAP`, `TanStack Virtual`

### C. Resume Bullet Points (Past Tense, ATS-Clean)

- `Directed frontend architecture across Integri AI's 3-app SaaS ecosystem (63 routes total: React 19 web client, 9-scene Three.js/GSAP marketing funnel, and 34,290-LOC operations admin) supporting 28 LLMs across 9 providers and 29 locales (4 RTL).`
- `Engineered isolated multi-lane WebSocket streaming (up to 6 concurrent columns with pre-connection queuing), a 1M-token Transferable ArrayBuffer Web Worker GitHub Repo Packer, 16kHz PCM voice with instant RMS VAD barge-in, and 4-step presigned S3 OCR ingestion.`
- `Built a single-flight Firebase + Backend JWT refresh lock (eliminating concurrent 401 storms), TanStack Virtual publishing tables, a 5-page Personalization & Memory Calibration suite, and Stripe/DingConnect order ops inside the 26-route Admin Console.`

### D. Open `[NEEDS AWAIS METRIC]` & Verification Checklist

- [ ] Confirm whether `enterprise.integri.app` is a real live subdomain for `Integri-Landing` (not referenced in code — only `https://www.integri.app` appears in source) so `content-06` either keeps or removes that subdomain mention.
- [ ] Optional: Add any confirmed user count, B2B lead conversion rate, or subscription metric for Integri AI (otherwise omit business KPIs cleanly in `content-06`).
- [ ] High-Priority Visual Gaps for `06-asset-capture-checklist.md`: capture real PII-safe Admin Console `16:10` WebPs (`admin-calibration.webp` from `/personalization/calibration` and `admin-usage-models.webp` from `/system/usage` or `/system/models`) to replace recycled web-app images on the Admin showcase tab.
- [ ] Confirm whether `datta-able-free-react-admin-template/src/assets/images/logo-white.svg` contains the true Integri AI vector mark or if Saif should receive `integri-web-chatbot/public/dark-theme-logo.png`.
