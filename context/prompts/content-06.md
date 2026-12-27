# Shard `content-06` — Synthesis: Luxury Video Brief, Capture Runbook, Portfolio Sync & LinkedIn/Resume Pack

> **Prerequisite Gate:** Confirm `docs/project-dossiers/01-zentris.md` through `05-five-high-converting-pages.md` are all complete (`[x] content-01` .. `[x] content-05` in `context/progress-tracker.md`) and Awais has reviewed any `[NEEDS AWAIS METRIC]` placeholders or public GitHub URLs.
> **Strictly Zero External Repo Scans:** This shard reads **ONLY** the 5 completed dossiers + `video-brief-for-saif.md` + `Profile.csv` + `my-portfolio` data files. **NEVER scan any of the 12 external project repositories.**

---

## Strict Read Budget (`READ ONLY`)

1. **Completed Dossiers (5 Files):**
   - `docs/project-dossiers/01-zentris.md`
   - `docs/project-dossiers/02-integri-ai.md`
   - `docs/project-dossiers/03-autonexa-camp.md`
   - `docs/project-dossiers/04-ride-with-pals.md`
   - `docs/project-dossiers/05-five-high-converting-pages.md`
2. **Existing Brief & Outdated LinkedIn Export:**
   - `docs/references/video-brief-for-saif.md`
   - `C:\Users\Prime\Downloads\Basic_LinkedInDataExport_12-12-2026.zip\Profile.csv`
3. **`my-portfolio` Target Data & Route Files:**
   - `src/config/portfolio-data.ts`
   - `src/config/site.ts`
   - `src/features/editorial/data/editorial-data.ts`
   - `src/features/editorial/data/skills-data.ts`
   - `src/lib/ai/portfolio-context.ts`
   - `src/app/llms.txt/route.ts` and `src/app/llms-full.txt/route.ts`
   - Quick read-only check of `src/features/finder/` and `src/features/editorial/sections/editorial-projects.tsx` ONLY to verify empty `githubUrl: ""` renders cleanly without empty links.

> **Forbidden Reads:** Never scan `0-1-design-canvas.xml`, other `context/prompts/*.md`, or any of the 12 external project repositories.

---

## Locked Global Decisions (Enforce Across All 4 Output Streams)

1. **Unified Career Identity & Timeline:**
   - **Title:** `Lead Frontend Engineer & Full-Stack AI Builder` _(drop `"Emerging"` everywhere)_
   - **Nexar Solutions Tenure:** **`Sep 2025 – Dec 2026`** _(ended Dec 2, 2026 — convert all Nexar bios, highlights, and experience bullets to past tense; remove `"Currently directing... at Nexar Solutions"`)_
   - **Current Status:** Independent / Freelance B2B & Open to Global Remote Roles (`https://awais-latif.dev`, `contact@awais-latif.dev`, Rawalpindi/Islamabad · PKT UTC+5)
   - **Confirmed Real Personal Metrics (Keep):** `35% fewer regressions` (Nexar code-review standards) and `15+ shipped websites`. Any _new_ unverified business KPIs from dossiers MUST stay marked `[NEEDS AWAIS METRIC]`.
   - **Client Testimonials:** Leave `EDITORIAL_CLIENT_REVIEWS` untouched for Phase `7.2`.
2. **Public vs. Private GitHub Links:**
   - **Public GitHub URLs allowed ONLY for:** **(1) Zentris**, **(2) AutoNexa / Camp**, **(3) Mr. Dentist / NovaSmile**, **(4) Saif's Portfolio**.
   - **Private Office Projects (`githubUrl: ""`):** **Integri AI**, **Ride With Pals**, and private Group 5 clients (`DB10`, `Lotessa`, `Nexar Dispatch`). On `conversion-motion-lab`, keep top-level `githubUrl: ""` and surface the public repos for **Mr. Dentist** and **Saif's Portfolio** inside Finder `files[]` / case-study narrative so private repos are never misattributed.
3. **Video Tiers & Ownership:**
   - **Footage Ownership:** **Awais records 100% of raw `60fps` clips locally** across all 12 repos and hands Saif the raw vault (`04-raw-60fps-captures/`) strictly for editing & motion graphics.
   - **Tier 1A (`30–45s` Master Showreel w/ audio)** + **Tier 1B (`5–6s` Silent Desktop Widget Teaser)**.
   - **Tier 2 (`5–8s` Silent `60fps` Micro UI Loops):** **5 loops total** (1 per project slug; `conversion-motion-lab-loop.mp4` is a single rhythmic 5-beat montage covering DB10, Nexar Dispatch, Lotessa, Mr. Dentist & Saif's Portfolio).
   - **Tier 3 (`90–150s` Voice-Over Case Study Walkthroughs + `.vtt`):** **Top 3 Flagships ONLY — Zentris, Integri AI, AutoNexa**.
   - **Luxury Cinema Direction:** Apple-grade luxury product film aesthetic — Deep Obsidian studio void (`#07080D`), frosted titanium glass (`#16161A` + `14%` white hairline rim), Apple off-white (`#F5F5F7`) & titanium (`#A1A1AA`) typography (`Geist`, `Instrument Serif` italic, `Geist Mono`), and restrained studio-lit per-project ambient rim glow drawn from each dossier's Section 5 palette.
4. **Zero-404 Asset Guardrail:** Before referencing any newly proposed screenshot path (e.g., `saif-*.webp`, `admin-*.webp`, `dealer-*.webp`) inside `src/config/portfolio-data.ts`, check if the `.webp` file actually exists in `public/assets/projects/`. If Awais has not captured it yet, keep valid existing images wired (or mark clearly for Phase `7.2` asset drop) so **zero Next.js `<Image>` tags ever 404**!

---

## Deliverable Stream A — Finalized Luxury Video Brief & Tier 3 VO Scripts

### A1. Update `docs/references/video-brief-for-saif.md`

Refactor the existing brief cleanly from "Self-Capture from URLs" into a **Raw-Vault Luxury Editing & Motion Graphics Handover Brief**:

- **Section 1 — Raw `60fps` Footage Vault Manifest & Shot Map:** Replace the old placeholder URL table (removing outdated `PGC Arena`!) with the real **5 Showcase Project Groups** (`Zentris`, `Integri AI`, `AutoNexa`, `Ride With Pals`, `Conversion & Motion Lab — 5 High-Converting Pages`), exact raw capture folder (`04-raw-60fps-captures/<slug>/`), extracted `logo.svg`, luxury ambient rim-glow hex tokens (from Dossiers Section 5), signature highlight clip, and exact Tier (`Tier 3 Flagship: Yes/No`). Note optional public live URLs strictly as secondary visual reference.
- **Section 2 & 3 — Live UI Container & Player Spec Alignment:** Update player placement descriptions to match the live portfolio components (`ScrollTiltVideoStage` `16:9` 3D scroll-straightening hero stage + `ProjectDetailShowcase` Overview Hero Print + macOS QuickTime X Glass Player + Sonoma Desktop Widget + Finder Split Preview Pane — remove the obsolete PiP corner-player description!). Lock **5 Tier 2 loops** and **3 Tier 3 flagships**.
- **Section 4 & 5 — Streamlined Raw-Vault Production Workflow:** Remove URL scraping / DevTools recording steps (those move to Awais's runbook in Stream B!) and replace with a clean **Raw-Vault Ingest, Luxury Compositing & Two-Stage Delivery Playbook** (Stage 1: Tier 2 5 loops + Tier 1A/1B Showreel from Awais's raw vault; Stage 2: Tier 3 VO sync + animated architecture callouts for Zentris, Integri AI, AutoNexa).
- **Section 6 — Apple-Grade Luxury Cinema Brand Kit:** Keep Deep Obsidian (`#07080D`), Frosted Titanium Glass (`#16161A`), Hairline Specular Rim (`14%` white), Crisp Off-White (`#F5F5F7`), Muted Titanium (`#A1A1AA`), `Geist` / `Instrument Serif` / `Geist Mono`, and add the **Per-Project Studio Rim-Lighting Accent Table** pulled directly from Dossiers `01`–`05`.
- **Section 8 — Updated Delivery Folder Tree:** Exact 5 Tier 2 loop filenames (`zentris-loop.mp4`, `integri-ai-loop.mp4`, `autonexa-loop.mp4`, `ride-with-pals-loop.mp4`, `conversion-motion-lab-loop.mp4`) and 3 Tier 3 walkthroughs (`zentris-walkthrough.mp4/.vtt`, `integri-ai-walkthrough.mp4/.vtt`, `autonexa-walkthrough.mp4/.vtt`).

### A2. Create `docs/project-dossiers/06-tier3-vo-scripts.md`

Write timed, high-craft `90–150s` Voice-Over script outlines for the **Top 3 Flagships**:

1. **Zentris (`~120s`)**
2. **Integri AI Ecosystem (`~135s`)**
3. **AutoNexa / Camp (`~120s`)**

Each script MUST include:

- Exact timestamps (`0:00–0:20` Hook & Business Problem → `0:20–1:10` Live Product Flow → `1:10–2:10` Architecture & Hard Trade-offs → `2:10–2:20` Crisp Close)
- Spoken Voice-Over copy written in Awais's calm, senior-engineer voice (zero hype, zero unverified metrics)
- Paired `On-Screen Raw Clip ID` + `Cursor Spotlight / Luxury Diagram Callout Cue` column for Saif

---

## Deliverable Stream B — Awais's Asset & `60fps` Capture Runbook

### Create `docs/project-dossiers/06-asset-capture-checklist.md`

Consolidate Section 6 from all 5 dossiers into one step-by-step execution checklist for Awais:

1. **Master Retina/HiDPI `60fps` Recording Setup:** Clean Incognito profile, `6%` safe margin (`88%` central zone), Desktop `16:9` (`2560×1440` or `1920×1080` at `DPR=2`), Mobile `402×874` (`DPR=3`), `60fps` CFR MP4, realistic English input guide, and PII-masking rule for Admin panels.
2. **Missing `16:10` WebP Screenshots Checklist (for `my-portfolio/public/assets/projects/`):**
   - Explicitly list every `NEW GAP` screenshot across all 5 projects (especially **Saif's Video Editor Portfolio**, **Integri Ops Admin Console**, and **AutoNexa Dealer Trading Floor**) with exact local command, route, viewport, and target `.webp` filename.
3. **Raw `60fps` Video Vault Shot Checklist (All 12 Repos → `04-raw-60fps-captures/<slug>/`):**
   - Grouped by the 5 project folders with checkbox `[ ]` per clip (`desktop` + `mobile`), exact local dev command/port, exact click/scroll choreography, realistic domain inputs, and exact SVG `logo.svg` copy path from each repo.

---

## Deliverable Stream C — `my-portfolio` Data & Copy Sync

Update ONLY the portfolio's data/config layer (zero structural UI rewrites, preserving all Phase 10 `95+` Lighthouse budgets & `@theme` tokens):

1. **`src/config/site.ts`:** Update `title` and `description` to unified **`Lead Frontend Engineer & Full-Stack AI Builder`** (drop `"Emerging"`).
2. **`src/config/portfolio-data.ts`:**
   - Apply every verified correction from the 5 **Phase 7.1 Fact-Check Diff Ledgers** (routes, tables, LOC, RPCs, locales, stack versions, architecture nodes/edges, spec tables, trade-offs, narrative).
   - Update `ABOUT_PROFILE` and `RESUME_DATA`: unified title `Lead Frontend Engineer & Full-Stack AI Builder`, Nexar Solutions `Sep 2025 – Dec 2026` (past tense), keep confirmed `35% fewer regressions` and `15+ shipped websites`, remove present-tense `"I lead... at Nexar Solutions"`.
   - Expand `conversion-motion-lab` from 4 to **5** builds (adding **Saif's Video Editor Portfolio** across `name`/`tagline`, `surfaces[]`, `specTable[]`, `narrative`, `files[]`, and `featureGroups[]` — honoring the **Zero-404 Asset Guardrail** above!).
   - Update `githubUrl` per locked public-only matrix (`Zentris` & `AutoNexa` = verified public repo URLs; `Integri AI`, `Ride With Pals`, `conversion-motion-lab` = `""`, with public links for Mr. Dentist & Saif Portfolio cleanly in Group 5 `files[]` / copy).
   - Refresh `SHOWREEL_CONFIG.chapters`, `BLOG_POSTS`, and `GALLERY_PHOTOS` copy if any Phase 7.1 count changed.
3. **`src/features/editorial/data/editorial-data.ts`:**
   - Sync `EDITORIAL_PROJECTS` copy with verified facts and replace identical `DEFAULT_PROJECT_TAGS` with accurate per-project stack tags (reusing existing icon paths under `/editorial/assets/` and `/assets/skills/`).
   - Sync `EDITORIAL_WORK_EXPERIENCES[0]` (`Nexar Solutions` → `Sep 2025 – Dec 2026`, past tense `"Directed frontend architecture..."`).
   - Leave `EDITORIAL_CLIENT_REVIEWS` untouched for Phase `7.2`.
4. **`src/features/editorial/data/skills-data.ts`:** Sync any outdated skill references discovered during dossiers (keeping exact token/asset paths intact).
5. **Empty `githubUrl` UI Audit:** Verify `Finder`, `ProjectDetailShowcase`, `CaseStudyReader`, `Editorial`, and `llms-full.txt` skip/hide `githubUrl` cleanly when `""` (apply surgical conditional fix only if any consumer renders a broken empty link).

---

## Deliverable Stream D — LinkedIn & Resume Career Sync Pack

### Create `docs/project-dossiers/06-linkedin-resume-sync.md`

Using `Profile.csv` (fixing every stale/corrupt item found in our audit) + all 5 verified dossiers + `RESUME_DATA`:

1. **LinkedIn Profile Updates (100% ATS-Clean Plain Text — ZERO Unicode Bold, ZERO `&amp;`):**
   - **Website URL:** Replace `https://awaisportfolio-ten.vercel.app` → `https://awais-latif.dev`
   - **Headline:** 2 crisp options anchored on `Lead Frontend Engineer & Full-Stack AI Builder`
   - **About Section:** Rewritten post-Nexar (`3 years`, `15+ shipped websites`, past-tense Nexar leadership, open to global remote roles & high-impact B2B engineering)
   - **Experience Entries:**
     - `Lead Frontend Engineer — Nexar Solutions (Sep 2025 – Dec 2026)` (past tense, verified Integri AI / Ride With Pals / AutoNexa / client builds + confirmed `35% fewer regressions`)
     - `Web Developer (Freelance) — Independent B2B Clients (Feb 2024 – Present)`
   - **Featured Projects (All 5 Groups):** Ready-to-paste LinkedIn Project titles, dates, associations, descriptions, and skill tags
   - **Curated LinkedIn Skills List (Top 25–30):** Verified directly from the 5 dossiers
2. **Updated `resume.pdf` Master Copy (`awais-latif.dev`):**
   - Clean, 1-page ATS-optimized text layout (Header w/ `awais-latif.dev`, Summary, Skills, Experience with Nexar `Sep 2025 – Dec 2026`, Top Shipped Projects from Dossiers `01`–`05`, Education) ready to export as `public/assets/resume.pdf` in Phase `7.2`.

---

## Single-Pass Closeout & Verification

1. Run full verification suite in one pass:
   ```powershell
   npm run format; npm run typecheck; npm run lint; npm run build
   ```
2. Run a quick hygiene grep check across `src/` and `docs/references/video-brief-for-saif.md` confirming:
   - Zero occurrences of `awaisportfolio-ten.vercel.app`, `PGC Arena`, or `Sep 2025 – Present` / `Sep 2025 - Present`
   - Zero leaked secrets or private Office repo URLs
   - Every `/assets/projects/...webp` path referenced in `src/config/portfolio-data.ts` and `src/features/editorial/data/editorial-data.ts` exists on disk
3. Mark `[x] content-06` in `context/progress-tracker.md` and update `Live Status` to point to Awais's capture runbook (`06-asset-capture-checklist.md`) → Saif handover → Phase `7.2` Media Drop.
4. Commit all changes cleanly on branch `content/dossiers-and-career-sync`:
   `git add docs/ src/ context/progress-tracker.md; git commit -m "feat(content-06): synthesize dossiers into luxury video brief, portfolio data, and career sync"`
