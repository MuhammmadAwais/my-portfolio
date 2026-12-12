# Antigravity Model Selection Guide & Reusable Project Case-Study Extraction Prompt

Use this guide whenever you open one of your individual project repositories (`Zentris`, `AutoNexa / camp`, `Integri AI`, `Ride With Pals`, `Lotessa`, `DB10`, `Nexar Dispatch`, or your upcoming `Zoom Clone` and `Uber Clone`) inside **Antigravity IDE** to automatically generate ground-truth `1-Architecture.md`, `2-Google-XYZ.md`, and `3-Case-Study.md` files with **zero hallucination** and **minimal token burn**.

---

## 1. Which Antigravity Model & Thinking Mode Should You Select?

_(Tailored strictly to your non-Claude Google AI Pro selector shown in your screenshots)_

| Project Complexity                                                                                                                    | Exact Selector Choice                                                                       |                   Thinking Mode                   | Why This Exact Combination Wins (Quality vs. Tokens)                                                                                                                                                                                                                                                                                         |
| :------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------ | :-----------------------------------------------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Standard SaaS, Marketplace, or Editorial Web Repos** (`AutoNexa`, `Integri`, `Ride With Pals`, `Lotessa`, `DB10`, `Nexar Dispatch`) | **`Orchestrator` → `Gemini 4 Neon`**                                                        |                    **`High`**                     | **Best Default Choice.** `Orchestrator` offloads all 10–25 routine file-scanning steps (`package.json`, route trees, DB schemas, components) to a fast lightweight executor (saving massive quota), while **`Neon High`** enforces formal verification of data flows, auth/RLS boundaries, and real code metrics so nothing is hallucinated. |
| **Complex Real-Time, Multimodal AI, or Distributed Repos** (`Zentris`, upcoming `Zoom Clone`, `Uber Clone`)                           | **`Orchestrator` → `Gemini 4 Carbon`** _(or `Orchestrator` → `Gemini 4 Neon` `Extra High`)_ | **`High`** _(Carbon)_ / **`Extra High`** _(Neon)_ | Real-time WebRTC/WebSockets, CV proctoring, geospatial state machines, and multi-agent pipelines span many coupled files. `Orchestrator` still keeps file-reading cheap, while **`Carbon High`** (`79.5%` coding benchmark) traces cross-module state & concurrency trade-offs accurately in one pass.                                       |
| **Quick Copy / Resume Tweaks Only**                                                                                                   | Direct `Gemini 4 Neon`                                                                      |                     `Medium`                      | Fast single-file prose edits when no codebase scanning is needed.                                                                                                                                                                                                                                                                            |

### What to Avoid for Repo Extraction

- **Avoid Direct `Carbon High` (outside `Orchestrator`):** Burns heavy reasoning tokens on basic directory listings and `read_file` calls. Always run through **`Orchestrator`**.
- **Avoid `Low` or `Hydrogen Medium` for Architecture Extraction:** Too shallow—tends to write generic framework marketing (_"Built with Next.js for fast performance"_) instead of tracing your actual RPCs, schemas, caching, and bottlenecks.

---

## 2. Copy-Paste Master Repo Extraction Prompt

Open the target project folder in **Antigravity IDE**, select **`Orchestrator` → `Gemini 4 Neon (High)`** (or **`Orchestrator` → `Gemini 4 Carbon (High)`** for `Zentris` / `Zoom` / `Uber`), and paste the prompt below verbatim:

```markdown
You are acting as a Principal Staff Engineer and Awwwards Creative Director auditing this repository to generate ground-truth case study documentation for my senior developer portfolio (Muhammad Awais Latif).

### STRICT TOKEN & ZERO-HALLUCINATION RULES

1. **Evidence-Only (Zero Invention):** Every architectural claim, database table, API endpoint, third-party integration, animation library, and technical metric MUST come directly from this repository's actual code. Never invent Redis, microservices, WebSockets, tests, or Lighthouse numbers if they are not in the repo.
2. **Token-Disciplined Discovery:**
   - First inspect `package.json`, root configs (`next.config.*`, `tsconfig.json`, `.env.example`), database/ORM schemas (`supabase/`, `prisma/`, `drizzle/`, SQL migrations), and the directory tree (`src/` or `app/`).
   - Read ONLY the load-bearing core modules (auth/RBAC, main API/server actions, complex stateful UI/3D/GSAP components, data fetching/caching, and AI/payment/map integrations). Skip boilerplate UI primitives, lockfiles, and generated assets.
3. **Quantify Real Codebase Facts:** Count real routes/pages, API handlers/server actions, DB tables/RLS policies, roles/portals, AI models/tools, and concrete performance patterns (SSR/ISR/PPR, dynamic imports, optimistic UI, streaming, debouncing, image/video pipelines). Where live production business traffic metrics aren't in code, provide the exact **engineering mechanism metric** from code AND mark optional business KPI slots clearly as `[AWAIS-KPI-OPTIONAL: e.g., active users / conversion lift]`.

### OUTPUT DELIVERABLES

Create a folder `case-study-export/` at the root of this repository (or output the 3 files cleanly) containing these exact three Markdown files:

---

#### FILE 1: `case-study-export/1-Architecture.md`

Include:

1. **Project Identity & Core Value Proposition:** App name, domain/live URL (if in config), target users, and 2-sentence executive thesis.
2. **Verified Tech Stack Matrix:** Grouped by `Frontend & UI`, `Motion / 3D / Canvas`, `Backend / API / Auth`, `Database & Storage`, and `External APIs / AI / Payments`.
3. **System Architecture & 3-Tier Data Flow (Portfolio SVG Node Spec):**
   - Provide a Mermaid `flowchart LR` of the real request/data lifecycle.
   - Also output a compact **4-to-6 Node Portfolio Diagram Spec** (`column: 0 | 1 | 2`, `row: 0 | 1`, `id`, `label` <= 20 chars, `sublabel` <= 24 chars, plus directed `edges` with 1-word verbs) ready to paste directly into my portfolio's interactive SVG architecture renderer.
4. **Deep-Dive Engineering Pillars (3–4 Load-Bearing Subsystems):**
   - Trace the hardest real subsystems in this repo (e.g., multi-role RBAC & RLS, real-time/streaming AI orchestration, geospatial clustering/GPX parsing, sealed-bid state machines, Stripe Connect webhooks, custom GSAP/WebGL pipelines). Cite exact file paths.
5. **Key Architectural Trade-Offs & Performance/Security Decisions:**
   - 3 concrete `"Challenge -> Decision -> Why It Won"` engineering trade-offs proven by the code.

---

#### FILE 2: `case-study-export/2-Google-XYZ.md`

Write **6 to 8 high-impact resume & portfolio bullets** strictly following Google's **XYZ formula**:

> _"Accomplished **[X]** as measured by **[Y]**, by doing **[Z]**."_

Group them into:

- **Top 3 Hero Telemetry Cards** (each with: `Short Label` <= 18 chars, `Big Tabular Value` <= 10 chars like `4 LLMs`, `< 120ms`, `3 Portals`, `100% RLS`, and `1-Sentence XYZ Proof`).
- **Resume / LinkedIn Engineering Bullets (4–5 bullets):** Dense, senior-level bullets naming exact architectures, concurrency/streaming patterns, security boundaries, and UX outcomes without fluff.
- **UI/UX & Design-Engineering Bullets (2–3 bullets):** Focused on design-system tokenization, responsive choreography, motion physics, and complex workflow simplification.

---

#### FILE 3: `case-study-export/3-Case-Study.md`

Write the complete dual-audience portfolio narrative structured for my 8-Act Awwwards Case Study Reader:

1. **Hero Metadata:** `Title`, `Short Name`, `1-Line Tagline`, `My Role`, `Year`, `2-Sentence Executive Summary`, `Top 6 Stack Pills`.
2. **The Product Friction (Problem):** 1 crisp paragraph (60–85 words) on what broken workflow or user pain existed before.
3. **The Architectural & UX Solution:** 1 crisp paragraph (65–95 words) bridging how the UX design and system architecture solve it together.
4. **UI/UX & Motion Direction (For Design Audiences):** Color/theme architecture, typography hierarchy, spatial layout decisions, and GSAP / Motion / 3D micro-interactions found in the code.
5. **Implementation Highlights:** 3–4 punchy single-line checkmarks (`<= 75 chars` each).
6. **Recommended 20–40s Walkthrough Video Script (4 Chapters with Timestamps):** Exact screen sequence I (or my video editor Saif) should screen-record to show off the product's best interaction + deepest engineering flow in under 40 seconds.
```

---

## 3. Workflow After Running the Prompt

1. Run the prompt above in your project repo (`Zentris`, `AutoNexa`, `Integri`, `Ride With Pals`, `Lotessa`, `DB10`).
2. Copy the 3 generated `.md` files into `c:\Users\Prime\OneDrive\Documents\Office\my-portfolio\portfolio-docs\projects\<slug>\` (replacing the visual-first drafts already seeded there).
3. Tell me **"Integrate `<slug>` case study"** here in `my-portfolio`, and I will wire the real copy, SVG architecture graph, Google XYZ metrics, optimized `.webp` carousel assets, and Editorial 3D monitor preview in a single clean pass!
