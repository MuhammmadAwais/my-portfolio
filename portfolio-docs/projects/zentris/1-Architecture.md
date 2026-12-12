# Zentris — System Architecture & Technical Blueprint (100% Code-Verified)

**Repository:** `c:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris`
**Live Deployment:** `https://zentris-beige.vercel.app`
**Scale:** **21** App Router pages · **10** API routes + **8** Server Action modules · **13** RLS-protected Supabase tables · **3** HNSW `vector(768)` indexes

---

## 1. Executive Thesis

Zentris replaces passive PDF reading and text-only AI chat wrappers with a multimodal three-studio learning engine: **Forge Studio** (bidirectional 16kHz/24kHz Gemini Live voice tutoring decoupled from a 9-grammar deterministic whiteboard compiler synchronized to speech phonemes), **Viva Studio** (zero-bandwidth browser WASM MediaPipe face/object proctoring + structured Socratic oral grading), and **Career OS** (zero-token Shannon-entropy scenario selection, 8-factor institutional risk modeling, and multi-year financial cashflow simulation).

## 2. Verified Tech Stack Matrix (`package.json`)

- **Frontend & Styling:** Next.js `16.3.6` (App Router), React `19.2.8`, TypeScript `5`, Tailwind CSS v4 (`@tailwindcss/postcss`), Zustand `5.0.15`, Zod `4.6.5`, GSAP `3.15.0`
- **Multimodal AI & Live Voice:** `@google/genai` `2.25.0` (`client.live.connect` bidirectional PCM16 WebSockets + `gemini-embedding-001`), Vercel AI SDK `ai` `7.0.118` (`@ai-sdk/google`, `@ai-sdk/groq`, `@ai-sdk/openai-compatible`), `@vapi-ai/web` `2.7.1` (Deepgram `nova-2` + ElevenLabs Turbo v2.5)
- **Whiteboard Solvers, Math & Charts:** `@xyflow/react` `12.12.0`, `elkjs` `0.12.0`, `@dagrejs/dagre` `3.1.1`, `roughjs` `4.6.6`, `recharts` `3.10.1`, `katex` `0.19.0` + `rehype-katex`
- **Edge Computer Vision & Client PDF Worker:** `@mediapipe/tasks-vision` `1.2.0` (local `/vision/wasm` + `face_landmarker.task` + `efficientdet_lite0.tflite`), `pdfjs-dist` `6.3.289` (`pdf.worker.min.mjs`), `pdf-lib` `1.17.1`
- **Database & Vector RAG:** Supabase (`@supabase/supabase-js` `2.117.2`, `@supabase/ssr` `0.12.7`), PostgreSQL + `pgvector` (`match_curriculum_embeddings`, `match_career_knowledge`)

## 3. System Architecture & 3-Tier Data Flow

```mermaid
flowchart LR
  PDF["Client PDF Worker + 16kHz Mic"] --> Live["Gemini Live WS + <35-Tok Director"]
  Live --> Compiler["ELK.js 9-Grammar Layout Compiler"]
  Compiler --> Sync["24-Token StreamingCueMatcher"]
  Webcam["WASM MediaPipe Gaze + Object CV"] --> Eval["Zod Rubric Oral Evaluator"]
  Entropy["0ms Shannon-Entropy Career Engine"] --> RAG["Partitioned pgvector HNSW (768d)"]
```

### Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "edge"` · `label: "Edge WASM & Audio"` · `sublabel: "16kHz PCM + MediaPipe"`
- **Node 2 (`col: 0, row: 1`):** `id: "entropy"` · `label: "0ms Career Engine"` · `sublabel: "Shannon Entropy + Risk"`
- **Node 3 (`col: 1, row: 0`):** `id: "director"` · `label: "Gemini Live Director"` · `sublabel: "Non-Blocking Voice WS"`
- **Node 4 (`col: 1, row: 1`):** `id: "rag"` · `label: "pgvector HNSW Core"` · `sublabel: "13 Tables · 768d Cosine"`
- **Node 5 (`col: 2, row: 0`):** `id: "canvas"` · `label: "ELK.js Whiteboard"` · `sublabel: "9 Grammars + CueSync"`
- **Node 6 (`col: 2, row: 1`):** `id: "viva"` · `label: "Viva Rubric Grader"` · `sublabel: "2-Strike CV + Zod Diff"`
- **Edges:** `edge -> director ("Stream")`, `director -> canvas ("Compile")`, `rag -> director ("Ground")`, `edge -> viva ("Proctor")`, `entropy -> rag ("Partition")`

## 4. Deep-Dive Engineering Subsystems (Verified Source Paths)

1. **Decoupled Director-Illustrator Whiteboard & Phonetic Beat Sync** (`lib/forge/session-factory.ts`, `lib/actions/illustrator.actions.ts`, `lib/canvas/layout/layoutCompiler.ts`, `lib/canvas/solvers/graphSolver.ts`, `lib/canvas/cueMatcher.ts`):
   - Gemini Live receives a `<35`-token `show_visual` tool (`behavior: "NON_BLOCKING"`) so spoken audio never stalls while diagrams compile.
   - `generateVisualSpecAction` executes a 3-tier waterfall: `<1ms` pre-baked memory pack → `1000ms` Supabase `curriculum_visuals` cache race → `4500ms` structured `VisualSpecSchema` synthesis across **9 visual grammars** (`graph`, `sequence`, `matrix`, `math`, `circuit`, `set`, `chart`, `illustration`, `notes`) compiled via `elkjs` onto a `1200×750` virtual canvas across **20+ `DIAGRAM_REGISTRY` micro-engines**.
   - `StreamingCueMatcher` matches live output transcription tokens in a 24-token sliding window (`>= 0.70` overlap) to reveal diagram nodes in lockstep with the tutor's voice.
2. **Zero-Bandwidth Browser WASM Proctoring & Anti-Hallucination Grader** (`lib/vision/useVivaProctorEngine.ts`, `lib/vision/faceTelemetry.ts`, `app/api/evaluate/route.ts`):
   - Runs MediaPipe `FaceLandmarker` (`10 FPS`) + `efficientdet_lite0` (`2.5 FPS` detecting `cell phone`, `book`, `remote`, `tv`) + YCbCr skin-chrominance pose fallback (`160×120`) entirely client-side (`0 KB` video upload), stamping `240×180` WebP evidence frames under a 2-strike disqualification state machine.
   - `/api/evaluate` short-circuits 0-answer sessions to `0%` without LLM calls, enforces `diagnosticScorecardSchema`, and recomputes arithmetic overall scores deterministically.
3. **Zero-Token Career Mathematical Engines** (`lib/career/engines/{entropySelector,riskEstimator,meritCalculator,financialSimulator}.ts`):
   - Computes softmax Shannon entropy ($T=12$) across 12 macro-clusters, 8-factor weighted degree/market risk (`aiFuture`, `degreeValue`, `pakistanScope`, `admission`, `financial`, `market`, `time`, `blocker`), NET/MDCAT/ECAT merit weights, and PKR multi-year cashflow projections in `0ms` / `0` LLM tokens.

## 5. Key Architectural Trade-Offs

- **Non-Blocking Director Tool vs. Inline JSON Streaming:** Generating full React Flow JSON inside the voice LLM caused multi-second audio dead-air; splitting a `<35`-token non-blocking `show_visual` trigger from an out-of-band `elkjs` compiler eliminated voice pauses while guaranteeing collision-free node geometry.
- **Strict Latency Races (`750ms` embed / `1500ms` HNSW / `1000ms` visual cache) with Deterministic Fallbacks:** Bounded `Promise.race` timeouts prevent cold-start vector/LLM hiccups from freezing live voice tutoring.
- **Client WASM CV & PDF Workers vs. Cloud Ingestion:** Zero server GPU/bandwidth cost and instant student privacy, traded against initial local WASM model download cached in `/public/vision/`.
