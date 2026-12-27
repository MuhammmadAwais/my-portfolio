# Project Dossier — `<Project Name>` (`<slug>`)

> **Forensic Extraction Rules (Non-Negotiable):**
>
> - Every technical claim, route count, table count, RPC name, hook/service, and LOC count **MUST cite an exact file path or read-only command output** from the source repository.
> - **Zero Hallucinations:** Never invent business metrics (users, revenue, conversion lift, latency improvements, bug percentages). Mark any unverified business/impact outcome with **`[NEEDS AWAIS METRIC]`**.
> - **Zero Secrets / Zero PII:** Never read or quote `.env*`, `*.pem`, `*.key`, service-account JSONs, API tokens, passwords, or real customer emails/phone numbers.
> - **Rich-Text Syntax (for `CaseStudyReader` / `EditorialRichText`):** Use only these 4 inline tokens inside narrative/spec/trade-off copy: `**bold**` (primary ink anchor), `==metric==` (tabular numeral), `*italic*` (`Instrument Serif` petrol accent), `__mechanism__` (dotted-to-solid architectural underline).

---

## 1. Executive Snapshot & Phase 7.1 Fact-Check Diff

### Canonical Portfolio Metadata (`PortfolioProject` Contract)

| Field                                            | Verified Value                                                                                                | Source Citation / Rule                                                                                                   |
| :----------------------------------------------- | :------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------- |
| **`id` / `slug`**                                | `<slug>`                                                                                                      | Matches `src/config/portfolio-data.ts`                                                                                   |
| **`name`**                                       | `<Full Project Title>`                                                                                        | Portfolio canonical display name                                                                                         |
| **`shortName`**                                  | `<Short Display Name>`                                                                                        | Left editorial header & Finder folder label                                                                              |
| **`tagline`**                                    | `<1-sentence high-signal positioning>`                                                                        | Hero subtitle (`<= 140` chars)                                                                                           |
| **`role`**                                       | `<Role & Organization>`                                                                                       | Note: Nexar Solutions tenure ended Dec 2, 2026                                                                           |
| **`year`**                                       | `<YYYY or YYYY–YYYY>`                                                                                         | Verified from repo history / scope                                                                                       |
| **`liveUrl`**                                    | `<https://... or "">`                                                                                         | Verified public URL (or `""` if local-only)                                                                              |
| **`githubUrl`**                                  | `<https://github.com/... or "">`                                                                              | **Public personal/allowed repos ONLY** (`Zentris`, `Camp`, `NovaSmile`, `Saif Portfolio`); `""` for private Office repos |
| **Video Tier Scope**                             | `Tier 1A + Tier 1B + Tier 2 (+ Tier 3 Flagship if applicable)`                                                | Locked in Phase `7.1b` plan                                                                                              |
| **Showcase Watermark (`ProjectDetailShowcase`)** | `headlineLead`: `<...>` · `headlineItalic`: `<...>` · `overviewLineOne`: `<...>` · `overviewLineTwo`: `<...>` | 2-line staggered giant `Instrument Serif` watermark                                                                      |

### Repository Scope Audited (Strictly Read-Only)

| Surface / Sub-App | Absolute Local Path    | Framework & Entry Point                    | Verified Status   |
| :---------------- | :--------------------- | :----------------------------------------- | :---------------- |
| `<Surface 1>`     | `<Exact Windows Path>` | `<e.g. Next.js 16.3 — src/app/layout.tsx>` | Audited read-only |

### Phase 7.1 Fact-Check Diff Ledger (Cross-Check Against Existing `portfolio-data.ts`)

> Compare EVERY numeric or architectural claim currently written in `src/config/portfolio-data.ts` for this project against actual source files.

| Existing Claim in `portfolio-data.ts` | Actual Verified Value | Proof (Exact File Path / Command Count) | Status (`Verified` / `Corrected` / `[NEEDS AWAIS METRIC]`) |
| :------------------------------------ | :-------------------- | :-------------------------------------- | :--------------------------------------------------------- |
| `<Existing claim 1>`                  | `<Verified value>`    | `<Exact file path or count>`            | `<Verified / Corrected>`                                   |

---

## 2. Verified Tech Stack & Codebase Telemetry

### Verified Dependencies & Versions (from `package.json`)

| Surface     | Core Framework & Runtime | State / Data / Realtime | Styling / Motion / 3D | Backend / Auth / Payments / AI |
| :---------- | :----------------------- | :---------------------- | :-------------------- | :----------------------------- |
| `<Surface>` | `<exact pkg@version>`    | `<exact pkg@version>`   | `<exact pkg@version>` | `<exact pkg@version>`          |

### Verified Codebase Telemetry

- **Pages / Routes:** `<N>` (`<exact directory & count method>`)
- **API Routes / Endpoints:** `<N>` (`<exact path>`)
- **Database Tables / Schemas / RPCs:** `<N>` (`<exact migrations/schema path>`)
- **Locales / i18n:** `<N>` (`<exact locales path>`)
- **Source Modules / LOC:** `<N modules · N LOC>` (`<exact scope counted, excluding node_modules/build>`)

### Portfolio UI Stack Mapping

- **`PortfolioProject.stack` (8 crisp labels for Swiss Core Stack Strip):**
  `["<1>", "<2>", "<3>", "<4>", "<5>", "<6>", "<7>", "<8>"]`
- **`EDITORIAL_PROJECTS` 4-Tag Icons (choose best 4 matching `/editorial/assets/*` or `/assets/skills/*`):**
  1. `<Tag 1>`
  2. `<Tag 2>`
  3. `<Tag 3>`
  4. `<Tag 4>`

---

## 3. System Architecture (Mermaid + 3×2 Portfolio SVG Grid + Spec Table)

### A. Full System Architecture Diagram (Engineering & Tier 3 Motion Reference)

```mermaid
flowchart LR
    A["Client Surface<br/>(Exact Stack)"] -->|"<Protocol / Transport>"| B["Core Engine / API<br/>(Exact Module)"]
    B -->|"<Auth / Query / RPC>"| C["Data / AI / External<br/>(Exact Service)"]
```

### B. Exact 3×2 SVG Grid Contract (`CaseStudyReader` — `column: 0|1|2`, `row: 0|1`)

> `CaseStudyReader` renders a fixed 3-column × 2-row SVG flowchart (`5` or `6` nodes max; keep `label <= 22` chars and `sublabel <= 26` chars so text never overflows the `194×68` SVG rect).

| Node `id` | `label` (`<= 22` chars) | `sublabel` (`<= 26` chars) | `column` (`0\|1\|2`) | `row` (`0\|1`) |
| :-------- | :---------------------- | :------------------------- | :------------------: | :------------: |
| `<n1>`    | `<...>`                 | `<...>`                    |         `0`          |      `0`       |
| `<n2>`    | `<...>`                 | `<...>`                    |         `0`          |      `1`       |
| `<n3>`    | `<...>`                 | `<...>`                    |         `1`          |      `0`       |
| `<n4>`    | `<...>`                 | `<...>`                    |         `1`          |      `1`       |
| `<n5>`    | `<...>`                 | `<...>`                    |         `2`          |      `0`       |

**Edges (`architectureEdges` — `label <= 14` chars):**

- `<from>` → `<to>` (`"<label>"`)

### C. Architecture Spec Table (`caseStudy.specTable` — Exactly 4 Rows)

| `layer`     | `technology`    | `purpose` _(with `EditorialRichText` tokens)_                  |
| :---------- | :-------------- | :------------------------------------------------------------- |
| `<Layer 1>` | `<Tech · Tech>` | `<Purpose with ==metric==, __mechanism__, **bold**, *italic*>` |
| `<Layer 2>` | `<Tech · Tech>` | `<...>`                                                        |
| `<Layer 3>` | `<Tech · Tech>` | `<...>`                                                        |
| `<Layer 4>` | `<Tech · Tech>` | `<...>`                                                        |

---

## 4. Code-Backed Hard Problems → Solutions & Architectural Trade-Offs

> Document 3–5 genuine engineering challenges verified directly in source code. Every item **MUST** include exact file path(s) and function/component/SQL symbol names.

### Hard Problem 1 — `<Title>`

- **Problem:** `<What actually breaks at scale/UX/security/perf>`
- **Code-Backed Solution:** `<Exact engineering mechanism>`
- **Source Proof:** `<relative/path/to/file.ts::symbolName>`, `<path/to/migration.sql::rpc_name>`
- **Verified Outcome:** `<Code-verified architectural outcome OR [NEEDS AWAIS METRIC] for business KPI>`

_(Repeat for Hard Problems 2, 3, and optional 4–5)_

### Portfolio Case-Study Structural Mapping

- **Standalone Act 4 Italic Pull-Quote (`caseStudy.highlights[0]`):**
  > `"<Single strongest 1-sentence technical achievement>"`
- **`caseStudy.tradeOffs` (Exactly 3 Cards):**
  1. **`<Title>`** — _Decision:_ `<EditorialRichText>` | _Impact:_ `<EditorialRichText>`
  2. **`<Title>`** — _Decision:_ `<EditorialRichText>` | _Impact:_ `<EditorialRichText>`
  3. **`<Title>`** — _Decision:_ `<EditorialRichText>` | _Impact:_ `<EditorialRichText>`
- **`narrative.challenge` (2 Paragraphs, `EditorialRichText`):**
  1. `<Paragraph 1>`
  2. `<Paragraph 2>`
- **`narrative.goals` (4 Numbered Objectives, `EditorialRichText`):**
  1. `<Goal 1>`
  2. `<Goal 2>`
  3. `<Goal 3>`
  4. `<Goal 4>`
- **`narrative.approach` (2 Paragraphs, `EditorialRichText`):**
  1. `<Paragraph 1>`
  2. `<Paragraph 2>`
- **`narrative.results` (4 Bullets, `EditorialRichText` — zero invented KPIs):**
  1. `<Result 1>`
  2. `<Result 2>`
  3. `<Result 3>`
  4. `<Result 4>`

---

## 5. UI/UX, Motion & Luxury Video Accent Tokens

### Design System & Motion Implementation (Code-Verified)

- **Typography:** `<Fonts & weights from CSS/layout file + file path>`
- **Theme Support:** `<Dark / Light / Dual parity + token file path>`
- **Motion / 3D Libraries & Key Techniques:** `<GSAP ScrollTrigger / MotionPath / Lenis ticker / R3F / Framer Motion + exact file paths>`
- **Distinctive UI Signatures:** `<2–4 signature visual interactions worth filming at 60fps>`

### Apple-Grade Luxury Video Accent Palette (for Saif's Studio Rim Lighting)

> Extracted directly from the project's CSS/Tailwind config so Saif can apply **subtle, restrained studio rim-lighting** on the `#07080D` Deep Obsidian canvas (Apple Keynote / Linear film standard — never loud neon).

| Role                      |    Hex    | Source File Path | Video Usage Note for Saif                                           |
| :------------------------ | :-------: | :--------------- | :------------------------------------------------------------------ |
| **Primary Brand Accent**  | `#XXXXXX` | `<path/to/css>`  | Subtle `8%–14%` studio backdrop rim glow behind tilted mockup       |
| **Secondary / Highlight** | `#XXXXXX` | `<path/to/css>`  | Crisp data/callout highlight or cursor ring                         |
| **Native Canvas Surface** | `#XXXXXX` | `<path/to/css>`  | Context note (Light vs. Dark product UI contrast against `#07080D`) |

### Brand SVG Logo Source (for Raw Vault Export)

- **Exact File / Component Path:** `<path/to/logo.svg or Header.tsx>`
- **Export Target Name:** `04-raw-60fps-captures/<slug>/logo.svg`

---

## 6. Visual Asset Inventory, Local Capture Blueprint & Video Tier Shot Map

> **Workflow Reminder:** Awais captures **100% of raw `60fps` clips & missing screenshots locally** across all 12 repos and hands Saif the clean raw vault (`04-raw-60fps-captures/<slug>/`) strictly for luxury editing & motion graphics.

### A. Local Startup & Demo-State Discovery (Read-Only From Repo Config)

| Surface     | Dev Script (`package.json`) | Default Local URL / Port | Key Routes to Visit for Capture | Auth / Seed / Mock Notes (NO Secrets)                        |
| :---------- | :-------------------------- | :----------------------- | :------------------------------ | :----------------------------------------------------------- |
| `<Surface>` | `npm run dev`               | `http://localhost:3000`  | `/`, `/dashboard`, ...          | `<e.g. Demo login route, mock data mode, or env dependency>` |

### B. Existing `16:10` WebP Screenshots vs. Capture Gaps (`public/assets/projects/<slug>/`)

| Existing `.webp` File   | Used In (`featureGroup` / `narrative`) | Status (`Keep` / `Recapture` / `NEW GAP`) | Notes                                                   |
| :---------------------- | :------------------------------------- | :---------------------------------------: | :------------------------------------------------------ |
| `<existing.webp>`       | `<group / figure>`                     |                  `Keep`                   | `<...>`                                                 |
| `<missing-screen.webp>` | `<group / figure>`                     |               **`NEW GAP`**               | `<Exact route, viewport 16:10, realistic data to show>` |

### C. `ProjectDetailShowcase` Feature Groups Plan (`featureGroups[]`)

| Tab `id` | `label`   | `subtitle`   | Watermark (`lineOne` / `lineTwo`) | Slides (2–4 `16:10` `.webp` files + `calloutTag` + `calloutNote`) |
| :------- | :-------- | :----------- | :-------------------------------- | :---------------------------------------------------------------- |
| `<id>`   | `<Label>` | `<Subtitle>` | `<Line1>` / `<Line2>`             | 1. `<file.webp>` — `[Tag]` `<Note>`                               |

### D. Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/<slug>/`)

> Frame every shot inside the **central `88%` safe zone (`6%` margin)** at `60fps` CFR, Incognito clean viewport (no bookmarks/extensions/taskbar), Desktop `16:9` (`2560×1440` or `1920×1080` at `DPR=2`), Mobile `402×874` (`DPR=3`), using **realistic English inputs only**.

| Clip Filename                     |   Orientation    | Route / Interaction Choreography         | Realistic Input Data to Type | Mapped Video Tier(s)              |
| :-------------------------------- | :--------------: | :--------------------------------------- | :--------------------------- | :-------------------------------- |
| `<slug>-01-hero-desktop.mp4`      |  Desktop `16:9`  | `<Exact smooth scroll / click sequence>` | `<Realistic text or N/A>`    | `Tier 1A`, `Tier 1B`, `Tier 2`    |
| `<slug>-02-core-flow-desktop.mp4` |  Desktop `16:9`  | `<Signature wow interaction>`            | `<...>`                      | `Tier 2` (Primary Loop), `Tier 3` |
| `<slug>-03-mobile-flow.mp4`       | Mobile `402×874` | `<Responsive touch/scroll showcase>`     | `<...>`                      | `Tier 1A` (iPhone mockup)         |

### E. Tier-Specific Edit Blueprint (For Saif)

- **Tier 1A (`showreel-full.mp4` — 30–45s Master Showreel):** `<Exact 4–6s hero beat this project owns>`
- **Tier 1B (`showreel-widget-6s.mp4` — 5–6s Silent Widget Teaser):** `<Candidate 1–2s magnetic micro-cut, keeping bottom-left clear>`
- **Tier 2 (`<slug>-loop.mp4` — 5–8s Silent 60fps Seamless Loop):** `<Single signature UI loop moment + exact start/end frame loop point>`
- **Tier 3 (`<slug>-walkthrough.mp4` + `.vtt` — 90–150s VO Case Study):**
  - _If Tier 3 Flagship (`Zentris`, `Integri AI`, `AutoNexa`):_
    - `0:00–0:20` **Business Problem & Hook:** `<Core visual + talking points>`
    - `0:20–1:10` **Live Product Flow Walkthrough:** `<Ordered raw clips + cursor spotlight moments>`
    - `1:10–2:15` **System Architecture & Hard Trade-Offs:** `<Exact Mermaid boxes/arrows Saif animates over clean Obsidian backdrop>`
  - _If Non-Tier-3 (`Ride With Pals`, `Five High-Converting Pages`):_ `N/A — Covered by Tier 2 Micro-Loop + Tier 1A/1B Showreel.`

---

## 7. Portfolio, LinkedIn & Resume Copy (Zero Hallucinations)

### A. `my-portfolio` Copy Snippets

- **Finder `TLDR.txt` (2 crisp paragraphs):**
  1. `<Paragraph 1>`
  2. `<Paragraph 2>`
- **`EDITORIAL_PROJECTS` Homepage Card (`src/features/editorial/data/editorial-data.ts`):**
  - `title`: `<...>`
  - `desc`: `<2 sentences>`
  - `subdesc`: `<1–2 technical sentences>`
- **`narrative.sidebarSummary` (1 concise paragraph with `EditorialRichText`):**
  `<...>`
- **`narrative.stats` (Exactly 5 items for Desktop Ledger):**
  1. `<value>` — `<label>`
  2. `<value>` — `<label>`
  3. `<value>` — `<label>`
  4. `<value>` — `<label>`
  5. `<value>` — `<label>`
- **`caseStudy.metrics` (3 compact KPIs):**
  1. `<label>`: `<value>`
  2. `<label>`: `<value>`
  3. `<label>`: `<value>`
- **`BLOG_POSTS` / `GALLERY_PHOTOS` Candidate Line:** `<Title + 1-line excerpt>`

### B. LinkedIn Featured Project Entry (ATS-Clean Plain Text — No Unicode Bold)

- **Project Title:** `<...>`
- **Associated With:** `<Nexar Solutions (Sep 2025 – Dec 2026) | Personal Flagship | Independent Freelance>`
- **Description (3–4 punchy lines):**
  `<...>`
- **Skills Tagged:** `<5–8 exact skills>`

### C. Resume Bullet Points (2–3 High-Impact Lines, Past Tense for Completed Work)

- `<Bullet 1 — Action Verb + Concrete Architecture + Verified Outcome / [NEEDS AWAIS METRIC]>`
- `<Bullet 2>`
- `<Bullet 3>`

### D. Open `[NEEDS AWAIS METRIC]` & Verification Checklist

- [ ] `<List every placeholder or URL Awais needs to confirm before running Execute content-06>`
