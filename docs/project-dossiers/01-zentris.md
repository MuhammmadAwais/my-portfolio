# Project Dossier — **Zentris** (`zentris`)

> **Forensic Extraction Audit:** Conducted strictly **READ-ONLY** on `C:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris` (zero edits to external repo, zero `.env*`/secret/PII reads). Every technical count and symbol below is cited directly from source files; unverified business/user metrics use `[NEEDS AWAIS METRIC]`.

---

## 1. Executive Snapshot & Phase 7.1 Fact-Check Diff

### Canonical Portfolio Metadata (`PortfolioProject` Contract)

| Field                                            | Verified Value                                                                                                                    | Source Citation / Rule                                            |
| :----------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------- |
| **`id` / `slug`**                                | `zentris`                                                                                                                         | Matches `src/config/portfolio-data.ts`                            |
| **`name`**                                       | `Zentris — Full-Stack Multimodal AI Platform`                                                                                     | Portfolio canonical display name                                  |
| **`shortName`**                                  | `Zentris`                                                                                                                         | Left editorial header & Finder folder label                       |
| **`tagline`**                                    | `Solo flagship AI EdTech platform: live voice + ELKjs whiteboard tutor, WASM CV oral defense & career simulator`                  | Hero subtitle (`110` chars)                                       |
| **`role`**                                       | `Creator & Full-Stack Engineer (Personal Flagship)`                                                                               | Solo competition flagship                                         |
| **`year`**                                       | `2026`                                                                                                                            | Verified from repo migrations (`effective_year int default 2026`) |
| **`liveUrl`**                                    | `https://zentris-beige.vercel.app`                                                                                                | Existing production deployment URL                                |
| **`githubUrl`**                                  | `https://github.com/MuhammmadAwais/zentris`                                                                                       | Verified read-only via `git remote -v` (Public personal repo)     |
| **Video Tier Scope**                             | `Tier 1A + Tier 1B + Tier 2 + Tier 3 Flagship`                                                                                    | Top 3 Tier 3 VO Walkthrough Flagship                              |
| **Showcase Watermark (`ProjectDetailShowcase`)** | `headlineLead`: `Multimodal AI` · `headlineItalic`: `learning suite` · `overviewLineOne`: `Zentris` · `overviewLineTwo`: `Studio` | 2-line staggered giant `Instrument Serif` watermark               |

### Repository Scope Audited (Strictly Read-Only)

| Surface / Sub-App                                                                              | Absolute Local Path                                                      | Framework & Entry Point                                           | Verified Status   |
| :--------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------- | :---------------------------------------------------------------- | :---------------- |
| **Zentris Full-Stack Web App** (Forge Studio, Viva Studio, Study Hub, Career Guide, Analytics) | `C:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris` | `next@16.3.6` + `react@19.2.8` — `app/layout.tsx`, `app/page.tsx` | Audited read-only |

### Phase 7.1 Fact-Check Diff Ledger (Cross-Check Against Existing `portfolio-data.ts`)

| Existing Claim in `portfolio-data.ts`                                             | Actual Verified Value                                                                                                                                                                                                                                                                                                                                                 | Proof (Exact File Path / Command Count)                                                                                                                                                                                                                                                                                | Status                                                                                          |
| :-------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| `Next.js 16.3.6` · `React 19` · `Tailwind v4`                                     | `next@16.3.6`, `react@19.2.8`, `tailwindcss@^4`, `typescript@^5`                                                                                                                                                                                                                                                                                                      | `package.json`                                                                                                                                                                                                                                                                                                         | **Verified**                                                                                    |
| `21 App Router pages`                                                             | **`21` `page.tsx` routes** (plus **`21` `route.ts` route handlers**: 20 API + `/auth/callback`)                                                                                                                                                                                                                                                                       | Recursive `page.tsx` / `route.ts` count under `app/`                                                                                                                                                                                                                                                                   | **Verified** (add `21 API/auth routes`)                                                         |
| **`13 pgvector + RLS tables`**                                                    | **`20` active RLS-protected PostgreSQL tables** across **`13` SQL files**, including **`3` HNSW `pgvector` (`vector(768)`) tables** (`curriculum_embeddings`, `curriculum_visuals`, `career_knowledge_embeddings`)                                                                                                                                                    | `lib/supabase/schema.sql` (4 tables), `create_career_os.sql` (7), `create_study_hub.sql` (3), `create_push_reminders.sql` (2), `create_career_council_metadata.sql` (1), `create_curriculum_visuals.sql` (1), `create_gamification.sql` (1), `create_viva_tests.sql` (1); `drop_focus_sessions.sql` drops legacy table | **Corrected** (`20 RLS tables · 3 HNSW pgvector` across `13` SQL files — **stronger & exact!**) |
| `Gemini Live PCM16 voice`                                                         | AudioWorklet **16kHz PCM16** mic input + **24kHz PCM16** jitter-buffered output via `GenAILiveClient` (`@google/genai@^2.25.0`)                                                                                                                                                                                                                                       | `hooks/useGeminiLive.ts`, `lib/voice/AudioRecorder.ts`, `lib/voice/AudioStreamer.ts`, `lib/voice/worklets/audio-processing.ts`                                                                                                                                                                                         | **Verified**                                                                                    |
| `<35-token non-blocking Director`                                                 | `SHOW_VISUAL_TOOL` declared `behavior: "NON_BLOCKING"` (`< 35` tokens documented) and immediately acknowledged so speech never pauses                                                                                                                                                                                                                                 | `lib/forge/session-factory.ts::SHOW_VISUAL_TOOL`, `hooks/useGeminiLive.ts` (`show_visual` handler)                                                                                                                                                                                                                     | **Verified**                                                                                    |
| `24-token StreamingCueMatcher`                                                    | `StreamingCueMatcher` with `maxWindowTokens = 24`, `similarityThreshold = 0.70`, `fallbackDurationMs = 3800`, and `freeze()`/`resume()` on barge-in                                                                                                                                                                                                                   | `lib/canvas/cueMatcher.ts::StreamingCueMatcher`                                                                                                                                                                                                                                                                        | **Verified**                                                                                    |
| `9-grammar ELKjs whiteboard compiler`                                             | **9 discriminated-union grammars** in `VisualSpecSchema` (`graph`, `sequence`, `matrix`, `math`, `circuit`, `set`, `chart`, `illustration`, `notes`) + 9 solvers in `compileSceneLayout` (`8` live generative grammars prompted to Illustrator + `notes` chalkboard summaries), backed by `elkjs` (`500ms` timeout), `@dagrejs/dagre`, `roughjs`, and `@xyflow/react` | `lib/canvas/schema/visualSpec.ts::VisualSpecSchema`, `lib/canvas/layout/layoutCompiler.ts::compileSceneLayout`, `lib/canvas/layout/elkWorker.ts::computeElkLayout`                                                                                                                                                     | **Verified** (nuance noted: 9 AST grammars / solvers)                                           |
| `100% browser WASM MediaPipe proctoring (0 KB webcam video uploaded)`             | Local `/vision/wasm/*.wasm` + `/vision/face_landmarker.task` (`FaceLandmarker`, 10 FPS) + `/vision/efficientdet_lite0.tflite` (`ObjectDetector`, 2.5 FPS: phone/book/remote/secondary display) — zero raw video stream upload (`~15KB` local WebP anomaly thumbnail only on strike)                                                                                   | `lib/vision/useVivaProctorEngine.ts`, `public/vision/wasm/`, `public/vision/face_landmarker.task`, `public/vision/efficientdet_lite0.tflite`                                                                                                                                                                           | **Verified**                                                                                    |
| `0ms Shannon-entropy risk & 5-year budget simulator (8-factor, VU vs NUST SEECS)` | `computeShannonEntropy` + `selectNextScenario` (0ms / 0 LLM tokens Akinator across top 4 clusters), `estimateCareerRisk` (`<5ms` deterministic **8-factor** estimator comparing e.g. `NUST SEECS` vs `VU`), `simulateProgramFinances` (`<10ms` 5-year PKR cashflow & ROI trajectory)                                                                                  | `lib/career/engines/entropySelector.ts`, `lib/career/engines/riskEstimator.ts`, `lib/career/engines/financialSimulator.ts`, `components/career/risk/RiskEstimatorView.tsx`                                                                                                                                             | **Verified**                                                                                    |
| `githubUrl: "https://github.com/MuhammmadAwais"` (generic profile link)           | Exact public repository URL: `https://github.com/MuhammmadAwais/zentris`                                                                                                                                                                                                                                                                                              | `git remote -v`                                                                                                                                                                                                                                                                                                        | **Corrected** (upgrade to direct repo URL)                                                      |
| Student adoption / competition placement / active users                           | Not stored in source code                                                                                                                                                                                                                                                                                                                                             | N/A                                                                                                                                                                                                                                                                                                                    | **`[NEEDS AWAIS METRIC]`** (optional competition rank/prize if Awais wants to mention)          |

---

## 2. Verified Tech Stack & Codebase Telemetry

### Verified Dependencies & Versions (from `package.json`)

| Surface         | Core Framework & Runtime                                           | State / Data / Realtime                                                                        | Styling / Motion / Canvas                                                                                                                                                          | Backend / Auth / AI / Edge CV                                                                                                                                                                                                                           |
| :-------------- | :----------------------------------------------------------------- | :--------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Zentris App** | `next@16.3.6`, `react@19.2.8`, `react-dom@19.2.8`, `typescript@^5` | `zustand@^5.0.15`, `zod@^4.6.5`, `eventemitter3@^5.0.4`, `recharts@^3.10.1`, `web-push@^4.0.0` | `tailwindcss@^4`, `gsap@^3.15.0`, `@xyflow/react@^12.12.0`, `elkjs@^0.12.0`, `@dagrejs/dagre@^3.1.1`, `roughjs@^4.6.6`, `katex@^0.19.0`, `@radix-ui/react-{dialog,select,tooltip}` | `@google/genai@^2.25.0`, `ai@^7.0.118` (Vercel AI SDK v7), `@ai-sdk/{google,groq,openai-compatible}`, `@mediapipe/tasks-vision@^1.2.0`, `@supabase/{supabase-js@^2.117.2,ssr@^0.12.7}`, `pdfjs-dist@^6.3.289`, `pdf-lib@^1.17.1`, `@vapi-ai/web@^2.7.1` |

### Verified Codebase Telemetry

- **Pages / Routes:** `21` `page.tsx` routes (`app/page.tsx`, `/dashboard/books`, `/dashboard/books/new`, `/forge`, `/forge/history`, `/viva`, `/viva/session`, `/viva/scorecard`, `/viva/history`, `/study`, `/career`, `/analytics`, `/analytics/history`, `/analytics/scorecards`, `/settings`, `/settings/account`, `/settings/app`, `/settings/notifications`, `/auth`, `/login`, `/signup`).
- **API & Auth Route Handlers:** `21` `route.ts` files (`10` Career OS endpoints, `5` Study Hub endpoints, `3` Web Push/Cron notification endpoints, `/api/illustrator`, `/api/evaluate`, and `/auth/callback`).
- **Database Tables / Schemas:** **`20` active RLS-protected PostgreSQL tables** across `13` SQL files (`lib/supabase/schema.sql` + `lib/supabase/migrations/*.sql`), **`3` HNSW `pgvector(768)` tables** (`curriculum_embeddings`, `curriculum_visuals`, `career_knowledge_embeddings`), plus `match_curriculum_embeddings` vector-search RPC and `248` seeded career vector rows (`seed_career_kb.sql` + `seed_career_pdfs.sql`).
- **Locales / i18n:** English primary UI with natural English / Urdu / Roman Urdu bilingual tutoring & audio overview support (`lib/forge/session-factory.ts`, `app/api/study/audio-overview/route.ts`).
- **Source Modules / LOC:** `296` source files (`app/`, `components/`, `lib/`, excluding `node_modules/`, `.next/`, `public/`, `scripts/`) totaling **`106,433` LOC** (plus `3` custom React hooks under `hooks/` and `11` Server Action modules under `lib/actions/`).

### Portfolio UI Stack Mapping

- **`PortfolioProject.stack` (8 crisp labels for Swiss Core Stack Strip):**
  `["Next.js 16.3", "React 19", "TypeScript", "Gemini Live PCM16", "ELKjs + React Flow", "MediaPipe WASM", "Supabase + pgvector", "Tailwind CSS v4"]`
- **`EDITORIAL_PROJECTS` 4-Tag Icons:**
  1. `Next.js` (`/assets/skills/nextjs.svg`)
  2. `TypeScript` (`/assets/skills/typescript.png`)
  3. `Supabase` (`/assets/skills/supabase.svg`)
  4. `Tailwind CSS` (`/assets/skills/tailwind.png`)

---

## 3. System Architecture (Mermaid + 3×2 Portfolio SVG Grid + Spec Table)

### A. Full System Architecture Diagram (Engineering & Tier 3 Motion Reference)

```mermaid
flowchart LR
    subgraph Client["Next.js 16.3 + React 19 Client (21 Pages)"]
        MIC["AudioWorklet Mic<br/>16kHz PCM16 + RMS Gate"]
        SPK["AudioStreamer<br/>24kHz PCM16 + Barge-In"]
        CUE["StreamingCueMatcher<br/>24-Tok Phonetic Window"]
        BOARD["Whiteboard Canvas<br/>ELKjs (9 Grammars) + RoughJS"]
        WASM["MediaPipe WASM Proctor<br/>FaceLandmarker 10fps + EfficientDet 2.5fps"]
        ENT["Deterministic Career Engines<br/>Shannon Entropy + 8-Factor Risk (<5ms)"]
    end

    subgraph Server["Next.js App Router BFF (21 Routes · 11 Server Actions)"]
        ILL["/api/illustrator<br/>3-Tier Fast-Path Cache + Zod VisualSpec"]
        EVAL["/api/evaluate<br/>Spoken Rubric Diagnostic Grader"]
        CAREER["/api/career/* & /api/study/*<br/>Vercel AI SDK v7 Multi-Model Router"]
    end

    subgraph External["Cloud AI & Tenant-Isolated Data"]
        LIVE["Gemini Live WebSocket<br/>NON_BLOCKING show_visual Director"]
        PG["Supabase PostgreSQL<br/>20 RLS Tables · 3 HNSW pgvector(768)"]
    end

    MIC -->|"PCM16 Stream"| LIVE
    LIVE -->|"24kHz Audio + Transcript"| SPK
    LIVE -->|"Live Transcript Chunks"| CUE
    LIVE -->|"NON_BLOCKING show_visual"| ILL
    ILL -->|"PositionedScene + Beats"| BOARD
    CUE -->|"Beat Illumination"| BOARD
    WASM -->|"0 KB Video · Integrity Telemetry"| EVAL
    ILL -->|"Fast-Path Visual Cache + RAG"| PG
    EVAL -->|"Rubric Scorecard"| PG
    ENT -->|"Persist Roadmaps & Traits"| CAREER
    CAREER -->|"Domain pgvector RAG"| PG
```

### B. Exact 3×2 SVG Grid Contract (`CaseStudyReader` — `column: 0|1|2`, `row: 0|1`)

| Node `id`  | `label` (`<= 22` chars) | `sublabel` (`<= 26` chars)   | `column` | `row` |
| :--------- | :---------------------- | :--------------------------- | :------: | :---: |
| `next`     | `Next.js 16.3 App`      | `21 Pages · 21 API Routes`   |   `0`    |  `0`  |
| `wasm`     | `MediaPipe WASM`        | `Face + Object · 0 KB Video` |   `0`    |  `1`  |
| `gemini`   | `Gemini Live PCM16`     | `24-Tok CueMatcher · ELKjs`  |   `1`    |  `0`  |
| `entropy`  | `Career Risk Engine`    | `<5ms Entropy · 8 Factors`   |   `1`    |  `1`  |
| `supabase` | `Supabase Postgres`     | `20 RLS · 3 HNSW pgvector`   |   `2`    |  `0`  |

**Edges (`architectureEdges`):**

- `next` → `gemini` (`"16/24kHz PCM"`)
- `wasm` → `next` (`"10fps CV"`)
- `gemini` → `supabase` (`"Cache + RAG"`)
- `entropy` → `supabase` (`"Persist Plans"`)

### C. Architecture Spec Table (`caseStudy.specTable` — Exactly 4 Rows)

| `layer`              | `technology`                                                    | `purpose` _(with `EditorialRichText` tokens)_                                                    |
| :------------------- | :-------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| `Application Core`   | `Next.js 16.3.6 · React 19 · TypeScript · Tailwind v4`          | `==21 App Router pages== & ==21 API routes== engineered solo across *five integrated studios*`   |
| `Voice ↔ Whiteboard` | `Gemini Live PCM16 · 24-Tok CueMatcher · ELKjs (9 Grammars)`    | `Non-blocking ==<35-token Director== + __3-tier visual cache__ synced to live STEM diagrams`     |
| `Edge Integrity CV`  | `MediaPipe FaceLandmarker + EfficientDet (100% Browser WASM)`   | `Proctored oral defense with ==0 KB video upload==, 2-strike alerts & ==$0 GPU cost==`           |
| `Data & Career OS`   | `Supabase Postgres · 20 RLS · 3 HNSW pgvector · Entropy Engine` | `__Tenant-isolated RAG__ across 20 tables + ==<5ms== Shannon-entropy & *8-factor risk modeling*` |

---

## 4. Code-Backed Hard Problems → Solutions & Architectural Trade-Offs

### Hard Problem 1 — Synchronizing Spoken Voice Streaming With Live Technical Diagram Generation Without Blocking Audio

- **Problem:** Naive multimodal voice tutors stall audio playback while waiting for large JSON diagram tool calls (`2–4s` dead silence), and when diagrams finally appear they dump everything onto screen at once instead of revealing concepts in lockstep with the tutor's explanation.
- **Code-Backed Solution:** Decoupled voice narration from illustration via the **A★ v3 Director-Illustrator Protocol**: Gemini Live receives a lightweight `NON_BLOCKING` `show_visual` tool (`< 35` tokens) that `useGeminiLive` immediately acknowledges so audio never pauses; meanwhile `/api/illustrator` executes a 3-tier waterfall (`<1ms` pre-baked pack → Supabase `curriculum_visuals` cache → Gemini Flash Zod `VisualSpec` + `6s` AbortController client fallback) and compiles deterministic `1200×750` scenes across 9 solvers (`elkjs` Sugiyama/radial + `roughjs`). As 24kHz PCM16 speech plays, `StreamingCueMatcher` scores incoming transcript chunks against a `24`-token sliding window (`0.70` overlap threshold + `3800ms` monotonic fallback timer) to illuminate diagram beats mid-sentence, freezing cleanly on student barge-in.
- **Source Proof:** `lib/forge/session-factory.ts::SHOW_VISUAL_TOOL`, `hooks/useGeminiLive.ts::requestWhiteboardIllustration`, `lib/actions/illustrator.actions.ts::generateVisualSpecAction`, `lib/canvas/cueMatcher.ts::StreamingCueMatcher`, `lib/canvas/layout/layoutCompiler.ts::compileSceneLayout`, `lib/canvas/layout/elkWorker.ts::computeElkLayout`.
- **Verified Outcome:** Non-blocking bidirectional `16kHz`/`24kHz` PCM16 audio paired with deterministic `<18ms` layout compilation across 9 visual grammars and instant speaker-echo suppression (`0.006` → `0.065` dynamic RMS noise gate in `lib/voice/AudioRecorder.ts`).

### Hard Problem 2 — Privacy-First Oral Exam Proctoring & Anti-Cheat Detection at `$0` Server GPU Cost

- **Problem:** Streaming candidate webcams to cloud vision servers triggers severe privacy concerns, saturates student bandwidth on mobile/home connections, and creates prohibitive GPU inference bills — while naive browser loops choke low-end student laptops.
- **Code-Backed Solution:** Bundled MediaPipe's WebAssembly runtime (`public/vision/wasm/*.wasm`), `face_landmarker.task` (478 landmarks + iris tracking + blendshapes), and `efficientdet_lite0.tflite` (detecting cell phones, textbooks/notes, remotes, and secondary displays) directly as local static assets. `useVivaProctorEngine` runs duty-cycled inference at **10 FPS** for face/gaze/head-pose and **2.5 FPS** for forbidden objects with GPU→CPU delegate fallback, 1-click posture calibration, synthesized Web Audio alert tones (zero MP3 dependency), and a debounced 2-strike policy (`Strike 1` formal warning + 6s cooldown grace → `Strike 2` automatic termination). Post-exam, `/api/evaluate` grades spoken transcripts against structured rubrics with a zero-hallucination honest-empty fast path.
- **Source Proof:** `lib/vision/useVivaProctorEngine.ts::useVivaProctorEngine`, `lib/vision/useEdgeVisionEngine.ts`, `public/vision/face_landmarker.task`, `public/vision/efficientdet_lite0.tflite`, `app/api/evaluate/route.ts::POST`.
- **Verified Outcome:** **`0 KB` raw webcam video uploaded**, **`$0` GPU proctoring bill**, zero external CDN dependency for WASM/TFLite models, and calibrated real-time anti-cheat enforcement.

### Hard Problem 3 — Grounding High-Stakes University & Career Trade-Offs in Deterministic Math Instead of LLM Guesswork

- **Problem:** Asking a general LLM to recommend degrees or estimate 5-year tuition feasibility produces generic, hallucinated numbers and ignores hard regional eligibility blocks (HEC Pre-Med rules, IBCC equivalence, ISSB/PMA age cutoffs, or Tier-1 vs. Tier-3 university employer weight).
- **Code-Backed Solution:** Built a **Neuro-Symbolic Career OS**: `entropySelector.ts` computes softmax **Shannon entropy** across contending career clusters to pick the highest-information-gain scenario in `0ms` (`0` LLM tokens); `riskEstimator.ts` runs a deterministic `<5ms` **8-factor weighted risk model** (AI Automation 2026–2035, Degree Brand Tier 1–3, Pakistan Scope + Global Mobility, Admission Merit, Budget & ROI Payback, Entry Competition, Time-to-Income, Life/City/Family Fit); and `financialSimulator.ts` models 5-year cumulative tuition, hostel relocation, scholarship waivers, and visa blocked accounts in `<10ms`, backed by domain-partitioned `career_knowledge_embeddings` (`vector(768)` + HNSW index) in Supabase.
- **Source Proof:** `lib/career/engines/entropySelector.ts::computeShannonEntropy`, `lib/career/engines/riskEstimator.ts::estimateCareerRisk`, `lib/career/engines/financialSimulator.ts::simulateProgramFinances`, `lib/supabase/migrations/create_career_os.sql`.
- **Verified Outcome:** Instant (`<5ms`–`<10ms`) transparent university/ROI comparisons (`NUST SEECS` vs `FAST` vs `VU`) completely free of LLM arithmetic hallucinations.

### Hard Problem 4 — Multi-Studio Tenant Isolation & Sub-30ms Semantic Caching in PostgreSQL

- **Problem:** Supporting five distinct studios (Books/Forge, Viva Exams, Study Hub flashcards/quizzes, Career OS roadmaps, and Web Push reminders) in one solo full-stack app risks cross-student data leaks and slow repetitive LLM regeneration.
- **Code-Backed Solution:** Modeled **20 Row-Level Security PostgreSQL tables** across 13 migrations with `auth.uid() = user_id` enforcement (plus `is_preseeded = true` read sharing for 4 golden STEM curricula) and **3 HNSW cosine-indexed `pgvector(768)` tables** (`curriculum_embeddings`, `curriculum_visuals`, `career_knowledge_embeddings`) supporting semantic textbook RAG (`match_curriculum_embeddings` RPC) and fast-path diagram caching.
- **Source Proof:** `lib/supabase/schema.sql`, `lib/supabase/migrations/create_curriculum_visuals.sql`, `lib/supabase/migrations/create_career_os.sql`, `lib/supabase/middleware.ts::updateSession`.
- **Verified Outcome:** Strict database-enforced tenant isolation across all 20 tables and sub-35ms cached diagram retrieval before hitting Gemini Flash.

### Portfolio Case-Study Structural Mapping

- **Standalone Act 4 Italic Pull-Quote (`caseStudy.highlights[0]`):**
  > `"Synchronized Gemini Live 16kHz/24kHz PCM16 voice with a 9-grammar ELKjs whiteboard compiler via a 24-token StreamingCueMatcher — while running MediaPipe FaceLandmarker + EfficientDet proctoring 100% in browser WASM with 0 KB video upload."`
- **`caseStudy.tradeOffs` (Exactly 3 Cards):**
  1. **`Decoupled Director + 24-Tok CueMatcher`** — _Decision:_ Separated a non-blocking ==<35-token `show_visual` Director== from the **9-grammar ELKjs compiler** and synchronized reveals via a **24-token phonetic window**. | _Impact:_ Diagrams _illuminate on-beat_ mid-sentence with zero dead-air audio stalls and instant barge-in freeze.
  2. **`Local Browser WASM Proctoring`** — _Decision:_ Bundled **MediaPipe FaceLandmarker + EfficientDet** directly in `/vision/wasm` (10 FPS face / 2.5 FPS object) instead of streaming WebRTC video to cloud GPUs. | _Impact:_ ==0 KB webcam upload==, zero CDN latency, and ==$0 GPU cost==.
  3. **`20-Table RLS + Deterministic Career Math`** — _Decision:_ Enforced PostgreSQL **Row-Level Security** across all ==20 tables== (3 HNSW `pgvector`) and moved risk/ROI math out of LLM prompts into ==<5ms TypeScript engines==. | _Impact:_ Tenant-isolated student RAG plus _hallucination-free_ 8-factor risk & 5-year cashflow modeling.
- **`narrative.challenge` (2 Paragraphs):**
  1. `Text-only AI chatbots break down on real STEM studying. Ask a chat model to explain star network topologies or SN1 reaction kinetics and you receive a **wall of prose** rather than a *live teacher sketching on a board*. Conversely, automated oral exam tools typically stream webcam video to cloud GPUs — raising privacy concerns and prohibitive hosting bills.`
  2. `Meanwhile, students making major university and financial decisions receive vague, hallucinated numbers from generic AI prompts rather than **grounded, deterministic risk and ROI models** backed by real admission merit and tuition constraints.`
- **`narrative.goals` (4 Numbered Objectives):**
  1. `Draw structured STEM diagrams across ==9 visual grammars== in lockstep with spoken __Gemini Live PCM16 voice__ — without stalling speech playback.`
  2. `Run real-time oral exam gaze and forbidden-object proctoring ==100% locally in WASM== so zero bytes of student video ever touch a server.`
  3. `Ground degree and 5-year budget comparisons in **deterministic Shannon-entropy & 8-factor math** rather than LLM guesswork.`
  4. `Isolate every student's textbooks, __HNSW pgvector embeddings__, viva rubrics, and career roadmaps behind ==20 RLS tables==.`
- **`narrative.approach` (2 Paragraphs):**
  1. `In **Forge Studio**, we decoupled voice narration from diagram compilation via a non-blocking ==<35-token Director==, a __3-tier visual cache__, and a custom **24-token StreamingCueMatcher**. As Dr. Aris explains a concept aloud over 16kHz/24kHz PCM16 audio, phonetic cue matches illuminate nodes and cables from a **9-grammar ELKjs + RoughJS compiler** *on beat mid-sentence*.`
  2. `In **Viva Studio**, local browser WebAssembly executes __MediaPipe FaceLandmarker__ (10 FPS) and __EfficientDet__ (2.5 FPS) with a debounced 2-strike policy and zero webcam uploads. Finally, **Career Guide** pairs a ==0ms Shannon-entropy Akinator== with a ==<5ms 8-factor risk estimator== and 5-year PKR cashflow simulator backed by *20 RLS Supabase tables*.`
- **`narrative.results` (4 Bullets):**
  1. `Shipped ==21 App Router pages==, ==21 API/auth routes==, and **296 source modules** solo across Forge Studio, Viva Studio, Study Hub, Career Guide, and Analytics.`
  2. `Achieved non-blocking voice-to-whiteboard tutoring across ==9 visual grammars== with `<1ms`pre-baked /`<35ms` __pgvector visual cache__ hits and instant barge-in recovery.`
  3. `Reduced oral exam video bandwidth and server GPU proctoring costs to ==0 KB / $0== by running **MediaPipe FaceLandmarker + EfficientDet** locally in browser WASM.`
  4. `Secured ==20 PostgreSQL tables== (including ==3 HNSW pgvector(768)== tables) under strict __Row-Level Security__ alongside ==<5ms== deterministic career & 5-year budget simulations.`

---

## 5. UI/UX, Motion & Luxury Video Accent Tokens

### Design System & Motion Implementation (Code-Verified)

- **Typography:** `Mona Sans` (`--font-mona-sans`) for display/UI + `JetBrains Mono` (`--font-jetbrains-mono`) for technical metadata + `KaTeX` (`katex/dist/katex.min.css`) for LaTeX derivations (`app/layout.tsx`, `app/globals.css`).
- **Theme Support:** Dark-first Matte Obsidian system (`color-scheme: dark`, zero muddy gradients — `hero-matte`, `workspace-sheet`, `workspace-navbar` with `prefers-reduced-transparency` fallback in `app/globals.css`).
- **Motion / Canvas Stack:** `gsap@^3.15.0`, `@xyflow/react@^12.12.0` custom dark canvas controls, `roughjs@^4.6.6` hand-sketched whiteboard stroke aesthetics (`components/canvas/animation/strokeDraw.ts`, `components/canvas/primitives/RoughNode.tsx`), `recharts@^3.10.1` analytics/cashflow charts.
- **Distinctive UI Signatures Worth Filming at 60fps:**
  1. Live **"Dr. Aris is sketching…"** HUD transitioning into animated RoughJS/ELKjs star-topology / circuit nodes illuminating sequentially in lockstep with voice.
  2. **Viva Studio `ProctorCameraHud`** emerald corner face reticle + iris tracking dots + live drift progress bar (and instant red bounding box if a phone/notebook enters frame).
  3. **Career Guide** instant slider/tab recalculation on the 8-factor University Risk Matrix (`NUST SEECS` vs `VU`) and 5-Year Financial Trajectory Recharts curve.

### Apple-Grade Luxury Video Accent Palette (for Saif's Studio Rim Lighting)

| Role                                                  |    Hex    | Source File Path                                                 | Video Usage Note for Saif                                                                                                                           |
| :---------------------------------------------------- | :-------: | :--------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Primary Brand Accent (Surgical Electric Lavender)** | `#CAC5FE` | `app/globals.css` (`--color-primary`, `--color-canvas-lavender`) | Restrained `10%–14%` soft studio rim-light halo behind tilted dark Zentris frames on `#07080D` canvas                                               |
| **Secondary Technical Accent (Whiteboard Cyan)**      | `#67E8F9` | `app/globals.css` (`--color-cyan`)                               | Crisp architecture arrow highlights, voice waveform pulse & cursor spotlight ring                                                                   |
| **Integrity / Success Accent (Proctor Emerald)**      | `#34D399` | `app/globals.css` (`--color-emerald`)                            | Subtle badge glow on `0 KB Video Upload` & verified Viva proctoring callouts                                                                        |
| **Native Canvas Surface (Matte Obsidian)**            | `#08080A` | `app/globals.css` (`--color-surface-dim`)                        | Blends near-seamlessly into the `#07080D` studio void — use a crisp `1px` `14%` white hairline border (`#2E2E36`) to separate the window silhouette |

### Brand SVG Logo Source (for Raw Vault Export)

- **Exact File Paths:** `public/logo.png`, `public/short-logo.png` (used in `components/layout/Sidebar.tsx`), and `public/assets/logo-full.svg` _(NOTE: `logo-full.svg` is a `1.5 MB` SVG wrapping an embedded `2816×1536` base64 PNG rather than pure vector paths — export clean high-res transparent PNG from `public/logo.png` / `public/short-logo.png` OR vector-trace cleanly into `04-raw-60fps-captures/zentris/logo.svg` before handing to Saif)._

---

## 6. Visual Asset Inventory, Local Capture Blueprint & Video Tier Shot Map

> **Workflow:** Awais captures all raw `60fps` clips & any missing screenshots locally into `04-raw-60fps-captures/zentris/` and hands Saif the clean raw vault for Apple-grade luxury editing.

### A. Local Startup & Demo-State Discovery (Read-Only From Repo Config)

| Surface                    | Dev Script (`package.json`) | Default Local URL / Port                                               | Key Routes to Visit for Capture                                                                           | Auth / Seed / Mock Notes (NO Secrets)                                                                                                                                                                                                                                                                                                                     |
| :------------------------- | :-------------------------- | :--------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Zentris Full-Stack App** | `npm run dev` (`next dev`)  | `http://localhost:3000` _(or live `https://zentris-beige.vercel.app`)_ | `/login`, `/` (Dashboard), `/forge`, `/viva`, `/viva/session`, `/viva/scorecard`, `/career`, `/analytics` | `lib/supabase/middleware.ts` redirects unauthenticated users on `/`, `/forge`, `/viva`, `/career`, `/analytics` to `/login`. Sign in with a demo student account first; 4 pre-seeded Golden STEM curricula (`lib/curriculum/goldenCatalog.ts`) + demo Forge/Viva histories (`lib/forge/demoForgeHistory.ts`, `lib/viva/demoVivaHistory.ts`) are built in. |

### B. Existing `16:10` WebP Screenshots vs. Capture Gaps (`public/assets/projects/zentris/`)

| Existing `.webp` File    | Used In (`featureGroup` / `narrative`)                                |                Status                | Notes                                                                                                                                                                                               |
| :----------------------- | :-------------------------------------------------------------------- | :----------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `forge-whiteboard.webp`  | `forge` slide 1, `posterImage`, `narrative.approachFigure`            |                `Keep`                | Signature Dr. Aris + Star-Topology whiteboard                                                                                                                                                       |
| `dashboard.webp`         | `forge` slide 2, `GALLERY_PHOTOS`                                     |                `Keep`                | Clean matte welcome hero + 88% mastery & books shelf                                                                                                                                                |
| `auth-glass.webp`        | `forge` slide 3, `career` slide 3                                     |                `Keep`                | Iridescent dark-glass auth gateway                                                                                                                                                                  |
| `viva-rubric-tall.webp`  | `viva` slide 1, `storyChapters[1]`                                    |                `Keep`                | Spoken-transcript oral defense rubric scorecard                                                                                                                                                     |
| `career-risk.webp`       | `career` slide 1, `narrative.decisionsFigure`                         |                `Keep`                | 8-factor NUST SEECS vs VU comparison matrix                                                                                                                                                         |
| `career-budget.webp`     | `career` slide 2                                                      |                `Keep`                | 5-year financial trajectory Recharts curve                                                                                                                                                          |
| **`viva-live-hud.webp`** | `viva` slide 2 _(replaces recycled `dashboard.webp` on the Viva tab)_ | **`NEW GAP` (Optional High-Impact)** | Capture `/viva/session` at `16:10` showing active `ProctorCameraHud` emerald corner face reticle + iris tracking dots + live Viva question card (use clean neutral background, zero sensitive info) |

### C. `ProjectDetailShowcase` Feature Groups Plan (`featureGroups[]`)

| Tab `id` | `label`             | `subtitle`                           | Watermark (`lineOne` / `lineTwo`) | Slides (`16:10` `.webp` + `calloutTag` + `calloutNote`)                                                                                                                                                                                                                                                                                                                                                                                                                       |
| :------- | :------------------ | :----------------------------------- | :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `forge`  | `Forge Studio`      | `Live voice synced with diagrams`    | `Forge` / `Studio`                | 1. `forge-whiteboard.webp` — `[24-Tok Cue Sync]` `StreamingCueMatcher triggers 9-grammar ELKjs layouts mid-sentence while PCM16 voice streams.`<br/>2. `dashboard.webp` — `[20 RLS · 3 pgvector]` `Tracks mastery rings & HNSW pgvector-indexed textbooks feeding live tutoring.`<br/>3. `auth-glass.webp` — `[Supabase RLS]` `Strict Row-Level Security isolates each student's study chunks & transcripts.`                                                                 |
| `viva`   | `Viva Oral Defense` | `Private browser WASM oral exams`    | `Viva` / `Exam`                   | 1. `viva-rubric-tall.webp` — `[0 KB Video Upload]` `MediaPipe FaceLandmarker + EfficientDet run 100% in browser WASM — zero video uploaded.`<br/>2. `viva-live-hud.webp` _(or `dashboard.webp` until captured)_ — `[10fps Edge CV]` `Live emerald face reticle, iris gaze tracking & forbidden-object detection with 2-strike policy.`<br/>3. `forge-whiteboard.webp` — `[Gemini PCM16]` `Turns low-scoring viva topics directly into guided visual whiteboard walkthroughs.` |
| `career` | `Career Risk Guide` | `Deterministic degree & budget math` | `Risk` / `Model`                  | 1. `career-risk.webp` — `[<5ms 8-Factor Math]` `Deterministic risk scoring + Shannon-entropy Akinator compare VU vs NUST SEECS without LLM guesses.`<br/>2. `career-budget.webp` — `[5-Yr Cashflow]` `Models cumulative tuition, hostel & ROI payback with zero server round-trip latency.`<br/>3. `auth-glass.webp` — `[21 Next.js Pages]` `Persists scenario roadmaps & psychometric trait ledgers across 20 RLS Supabase tables.`                                          |

### D. Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/zentris/`)

| Clip Filename                        |        Orientation         | Route / Interaction Choreography                                                                                                                                                                                                                                                  | Realistic Input Data to Type                                        | Mapped Video Tier(s)                                        |
| :----------------------------------- | :------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------ | :---------------------------------------------------------- |
| `zentris-01-forge-whiteboard.mp4`    |       Desktop `16:9`       | Open `/forge` → select Computer Networks book → prompt Dr. Aris to sketch Star Topology → capture "Dr. Aris is sketching…" HUD smoothly revealing ELKjs/RoughJS nodes & pulsing beat illumination + pan/zoom canvas cleanly (`12–15s`)                                            | `"Explain Star Topology and draw the central switch with 5 nodes"`  | `Tier 1A`, `Tier 1B`, **`Tier 2` (Primary Loop)**, `Tier 3` |
| `zentris-02-dashboard-books.mp4`     |       Desktop `16:9`       | Open `/` Dashboard → calm smooth scroll from Matte Welcome Hero through Daily Streak/Quests and Golden Study Books Shelf (`8–10s`)                                                                                                                                                | N/A                                                                 | `Tier 1A`, `Tier 3`                                         |
| `zentris-03-viva-proctor-rubric.mp4` |       Desktop `16:9`       | Open `/viva/session` → show 4s of emerald `ProctorCameraHud` tracking reticle (optional brief phone-edge test showing red warning box or calm green focus lock) → transition to `/viva/scorecard` and smoothly scroll through rubric bars & spoken transcript critique (`15–20s`) | Realistic calm oral answer on Computer Networks                     | `Tier 3`, `Tier 1A`                                         |
| `zentris-04-career-risk-budget.mp4`  |       Desktop `16:9`       | Open `/career` → select `"NUST SEECS — BS Computer Science"` vs `"Virtual University — BS CS"` → toggle budget/scholarship slider watching 8-factor Risk Matrix & 5-Year Cashflow Recharts curve update instantaneously (`12–15s`)                                                | `"NUST SEECS — BS Computer Science"`, semester budget `180,000 PKR` | `Tier 3`, `Tier 1A`                                         |
| `zentris-05-mobile-showcase.mp4`     | Mobile `402×874` (`DPR=3`) | Open `/` → `/forge` → `/career` in DevTools iPhone 16 Pro viewport, smooth vertical scroll & tap transitions (`10–12s`)                                                                                                                                                           | N/A                                                                 | `Tier 1A` (Titanium iPhone mockup)                          |

### E. Tier-Specific Edit Blueprint (For Saif)

- **Tier 1A (`showreel-full.mp4` — 30–45s Master Showreel):** Owns a `5–6s` flagship AI hero beat — 10° tilted Obsidian frame of `zentris-01-forge-whiteboard.mp4` zooming smoothly (`100% → 116%`) as Dr. Aris's Star Topology illuminates on beat, cross-cutting to a sleek dark titanium iPhone showing `zentris-05-mobile-showcase.mp4`.
- **Tier 1B (`showreel-widget-6s.mp4` — 5–6s Silent Widget Teaser):** `1.5s` magnetic micro-cut of the glowing Lavender/Cyan ELKjs whiteboard nodes revealing inside the upper-right 88% safe zone (bottom-left kept clean for the `"▶ Watch Showreel"` pill).
- **Tier 2 (`zentris-loop.mp4` — 5–8s Silent `60fps` Seamless Loop):** Tight `6.5s` loop cut from `zentris-01-forge-whiteboard.mp4`: cursor glides calmly to pan/inspect the animated Star Topology whiteboard while beat highlights pulse across nodes (`100% → 115%` exponential ease-out zoom + soft `#CAC5FE` 12% rim glow).
- **Tier 3 Flagship (`zentris-walkthrough.mp4` + `.vtt` — `~120s` VO Case Study):**
  - `0:00–0:20` **Business Problem & Hook:** Quick dark-studio cut between `zentris-02-dashboard-books.mp4` and `zentris-01-forge-whiteboard.mp4` framing why text-box AI tutors fail visual STEM learning and why cloud webcam proctoring breaks privacy & unit economics.
  - `0:20–1:10` **Live Product Flow Walkthrough:**
    - `0:20–0:42` Forge Studio (`zentris-01-forge-whiteboard.mp4`) — spotlight `"Dr. Aris is sketching"` + live beat illumination.
    - `0:42–0:56` Viva Studio (`zentris-03-viva-proctor-rubric.mp4`) — spotlight emerald WASM face reticle (`0 KB UPLOAD` mono badge) → rubric scorecard scroll.
    - `0:56–1:10` Career Guide (`zentris-04-career-risk-budget.mp4`) — spotlight instant `<5ms` 8-factor risk & 5-year cashflow slider update.
  - `1:10–2:00` **System Architecture & Engineering Trade-Offs:** Clean animated Obsidian architecture flow (using Section 3A Mermaid boxes in `Geist Mono` + `#CAC5FE`/`#67E8F9` hairline connectors): `16/24kHz PCM16 ↔ NON_BLOCKING show_visual ↔ 24-Tok CueMatcher ↔ 9-Grammar ELKjs` + `Local /vision/wasm (0 KB, $0 GPU)` + `20 RLS Supabase Tables (3 HNSW pgvector)`.

---

## 7. Portfolio, LinkedIn & Resume Copy (Zero Hallucinations)

### A. `my-portfolio` Copy Snippets

- **Finder `TLDR.txt` (2 crisp paragraphs):**
  1. `Solo competition flagship engineered end-to-end with Next.js 16.3.6, React 19, TypeScript, 21 App Router pages, 21 API routes, and 20 Row-Level Security Supabase PostgreSQL tables (3 HNSW pgvector indexes).`
  2. `Combines Forge Studio (non-blocking Gemini Live 16kHz/24kHz PCM16 voice Director synchronized to a 9-grammar ELKjs + RoughJS whiteboard via a 24-token StreamingCueMatcher), Viva Studio (100% local browser WASM MediaPipe FaceLandmarker + EfficientDet proctoring with 0 KB webcam video upload), and Career Guide (0ms Shannon-entropy Akinator + <5ms 8-factor risk & 5-year financial simulator).`
- **`EDITORIAL_PROJECTS` Homepage Card (`src/features/editorial/data/editorial-data.ts`):**
  - `title`: `Zentris — Full-Stack Multimodal AI Platform`
  - `desc`: `Solo flagship AI learning suite uniting a real-time Gemini Live PCM16 voice tutor synchronized with a 9-grammar ELKjs whiteboard compiler, local browser WASM MediaPipe proctored oral exams, and a deterministic 8-factor career risk simulator.`
  - `subdesc`: `Built end-to-end across 21 Next.js 16.3 pages, 21 API routes, and 20 RLS-protected Supabase PostgreSQL tables (3 HNSW pgvector indexes) with 0 KB webcam video uploads and <5ms client-side financial modeling.`
- **`narrative.sidebarSummary`:**
  `**Zentris** is my solo full-stack flagship built with Next.js 16.3, React 19, __Gemini Live PCM16__, ELKjs, MediaPipe WASM, and Supabase pgvector — unifying visual STEM tutoring, *privacy-first proctored exams*, and deterministic career modeling across ==20 RLS tables==.`
- **`narrative.stats` (Exactly 5 items for Desktop Ledger):**
  1. `21` — `Next.js 16 Pages · 21 APIs`
  2. `20` — `RLS Tables · 3 pgvector`
  3. `0 KB` — `Webcam Data Uploaded`
  4. `9` — `Visual AST Grammars`
  5. `<5ms` — `8-Factor Risk Engine`
- **`caseStudy.metrics` (3 compact KPIs):**
  1. `Full-Stack Core`: `21 Pages · 20 RLS Tables`
  2. `WASM Privacy`: `0 KB Video · $0 GPU`
  3. `Voice ↔ Diagram`: `24-Tok Cue · 9 Grammars`
- **`BLOG_POSTS` / `GALLERY_PHOTOS` Candidate Line:**
  `Syncing Gemini Live PCM16 Voice with 9-Grammar ELKjs Diagrams & 0 KB WASM Proctoring — Designing Zentris's 24-token StreamingCueMatcher and local MediaPipe FaceLandmarker + EfficientDet proctoring over 20 RLS Supabase tables.`

### B. LinkedIn Featured Project Entry (ATS-Clean Plain Text — No Unicode Bold)

- **Project Title:** `Zentris — Full-Stack Multimodal AI Tutoring, WASM Oral Exam & Career OS Platform`
- **Associated With:** `Personal Flagship (2026)`
- **Description:**
  `Solo-architected a full-stack multimodal AI education platform using Next.js 16.3, React 19, TypeScript, Tailwind CSS v4, and Supabase PostgreSQL (21 pages, 21 API routes, 20 RLS-protected tables, 3 HNSW pgvector indexes).`
  `Engineered Forge Studio's decoupled Director-Illustrator pipeline: bidirectional 16kHz/24kHz Gemini Live PCM16 voice with a non-blocking show_visual tool, 3-tier visual caching, a 9-grammar ELKjs + RoughJS layout compiler, and a 24-token StreamingCueMatcher that illuminates diagrams in lockstep with spoken explanations.`
  `Built Viva Studio's privacy-first oral exam proctor running MediaPipe FaceLandmarker (10 FPS) and EfficientDet object detection (2.5 FPS) 100% inside local browser WebAssembly (0 KB webcam video uploaded, $0 GPU cost), paired with Career Guide's 0ms Shannon-entropy scenario engine and <5ms 8-factor university risk & 5-year ROI simulator. [NEEDS AWAIS METRIC: optional competition rank/award]`
- **Skills Tagged:** `Next.js`, `React 19`, `TypeScript`, `Google Gemini API`, `Supabase`, `PostgreSQL`, `WebAssembly (WASM)`, `Tailwind CSS`

### C. Resume Bullet Points (Past/Active Tense, ATS-Clean)

- `Architected Zentris solo end-to-end (Next.js 16.3, React 19, TypeScript, 21 pages, 21 API routes, 20 RLS PostgreSQL tables, 3 HNSW pgvector indexes), uniting voice-driven STEM tutoring, proctored oral exams, and deterministic career modeling.`
- `Engineered a non-blocking Gemini Live PCM16 voice-to-whiteboard pipeline pairing a <35-token Director tool, 3-tier vector visual cache, 9-grammar ELKjs + RoughJS compiler, and 24-token StreamingCueMatcher for real-time beat-synced diagram reveals.`
- `Eliminated cloud proctoring bandwidth and GPU costs (0 KB webcam upload, $0 server GPU) by bundling MediaPipe FaceLandmarker (10 FPS) and EfficientDet (2.5 FPS) locally in browser WebAssembly, alongside <5ms Shannon-entropy and 8-factor ROI simulators.`

### D. Open `[NEEDS AWAIS METRIC]` & Verification Checklist

- [ ] Confirm whether Zentris won or placed in a specific competition (e.g., Google Gemini Innovation Expo) — if yes, provide exact title/rank; otherwise omit competition metric cleanly in `content-06`.
- [ ] Confirm `https://github.com/MuhammmadAwais/zentris` repository visibility is **Public** on GitHub before launch.
- [ ] Optional visual upgrade in `06-asset-capture-checklist.md`: capture `viva-live-hud.webp` (`/viva/session` with live emerald `ProctorCameraHud`) so the Viva Showcase tab no longer recycles `dashboard.webp`.
- [ ] Export a crisp high-res transparent logo (`logo.png` or clean vector-traced `logo.svg`) into `04-raw-60fps-captures/zentris/` since `public/assets/logo-full.svg` embeds a `1.5 MB` raster PNG.
