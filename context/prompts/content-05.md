# Shard `content-05` — Forensic Dossier: **Five High-Converting Pages** (5 Independent Repos · `/swarm` Parallel Execution)

> **Recommended Invocation:** Run **`/swarm Execute content-05`** so 5 parallel read-only workers audit all 5 independent landing pages concurrently with zero file-write collisions, then merge into `docs/project-dossiers/05-five-high-converting-pages.md`.
> **Fallback (if run without `/swarm`):** Launch 5 parallel `research` subagents (one per repo below) returning structured markdown drafts, then write the 5 sub-dossiers and final merged dossier cleanly in the parent thread.

---

## Strict Read Budget (`READ ONLY`)

1. **Dossier Schema:** `docs/project-dossiers/_TEMPLATE.md`
2. **Existing Portfolio Claims (Fact-Check Baseline ONLY):** `src/config/portfolio-data.ts` lines `2050–2605` (`conversion-motion-lab`)
3. **Existing Screenshot Filenames ONLY:** List files in `public/assets/projects/conversion-motion-lab/`
4. **5 External Repositories (Strictly READ-ONLY — 1 Worker Per Repo):**
   - **Worker `page-db10`:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\db-updated` _(DB10 — Dennis Bergkamp Tribute)_
   - **Worker `page-lotessa`:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Lotessa-updated\lotessa-style-guide` _(Lotessa — UK GLP-1 Healthtech)_
   - **Worker `page-nexar`:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\nexar-dispatch` _(Nexar Dispatch — US Freight Logistics)_
   - **Worker `page-novasmile`:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\novasmile` _(Mr. Dentist / NovaSmile — Cosmetic Dentistry)_
   - **Worker `page-saif`:** `C:\Users\Prime\OneDrive\Documents\Office\Personal Projects\saif-portflio` _(Saif — Video Editor Portfolio — **NEW 5th Showcase Tab**)_

> **Forbidden Reads:** Never scan other `context/prompts/*.md`, `0-1-design-canvas.xml`, or any of the other 7 external repositories.

---

## Non-Negotiable Safety, NDA & GitHub Rules (Passed to Every Worker)

1. **Strictly READ-ONLY on External Repos:** Forbidden to edit/create/delete files, run `npm install`/`build`/`dev`, or mutate git state outside `my-portfolio`.
2. **Zero Secrets / Zero PII:** **NEVER** read or quote `.env*`, `*.pem`, `*.key`, Supabase service keys, Resend/Brevo API keys, or real client/patient emails/phone numbers.
3. **Locked Public vs. Private GitHub Matrix:**
   - **DB10 (`db-updated`):** Private Office repo → `githubUrl: ""`
   - **Lotessa (`lotessa-style-guide`):** Private Office repo → `githubUrl: ""`
   - **Nexar Dispatch (`nexar-dispatch`):** Private Office repo → `githubUrl: ""`
   - **Mr. Dentist (`novasmile`):** **PUBLIC GitHub allowed** → run read-only `git -C "<repo>" remote -v` (sanitize any token, or output `[INSERT PUBLIC GITHUB URL]`)
   - **Saif's Portfolio (`saif-portflio`):** **PUBLIC GitHub allowed** → run read-only `git -C "<repo>" remote -v` (sanitize any token, or output `[INSERT PUBLIC GITHUB URL]`)
4. **Non-Overlapping Write Targets (`workspace: "inherit"`):** Each `/swarm` worker writes **ONLY** to its own dedicated sub-dossier file so parallel execution has zero merge conflicts:
   - `page-db10` → `docs/project-dossiers/05a-db10.md`
   - `page-lotessa` → `docs/project-dossiers/05b-lotessa.md`
   - `page-nexar` → `docs/project-dossiers/05c-nexar-dispatch.md`
   - `page-novasmile` → `docs/project-dossiers/05d-novasmile.md`
   - `page-saif` → `docs/project-dossiers/05e-saif-portfolio.md`

---

## Stage 1 — Parallel Worker Briefs (Spawn All 5 Simultaneously)

Give each worker its exact repo path, its target `05X-*.md` output file, the safety rules above, and instruct it to audit:

1. **Verified Tech Stack & Telemetry** (`package.json` versions, routes/sections, LOC excluding `node_modules`/`dist`, backend/CMS/Edge Functions if any).
2. **Phase 7.1 Fact-Check Verification** against `src/config/portfolio-data.ts` lines `2050–2605`:
   - **DB10:** Verify React/GSAP/Lenis versions, Lenis-in-`gsap.ticker` (`lagSmoothing(0)`), sticky career splits, SVG Bézier pitch masks, burgundy full-bleed nav (`EN/IT/FR` switcher).
   - **Lotessa:** Verify `94` files / `11,063` LOC, `10` Supabase PostgreSQL tables, Deno Resend Edge Function, zero-cookie UUID interaction telemetry, `11-tab` Recharts CMS, Framer Motion `useMotionValue` cards.
   - **Nexar Dispatch:** Verify Next.js version, `400vh` GSAP `MotionPathPlugin` highway narrative, 4-step dispatch lifecycle, R3F 3D Contact Desk, live URL `https://www.nexardispatch.com`.
   - **Mr. Dentist (`novasmile`):** Verify exact framework/stack, masked inline arch video framing, booking conversion UX, public GitHub remote URL.
   - **Saif's Video Editor Portfolio (`saif-portflio`) — BRAND NEW 5th BUILD:** Full discovery from scratch! Verify framework, motion/video player craft, distinctive visual/conversion highlights, public GitHub remote URL, live URL (if deployed/configured), exact `16:10` WebP screenshots Awais MUST capture (`saif-hero.webp`, `saif-reel.webp` / `saif-work.webp`), and best `1–2s` clip for the Group 5 5-beat montage loop.
3. **Code-Backed Hard Problems → Solutions** (2–3 concrete engineering highlights per page with exact file paths & symbols).
4. **UI/UX, Luxury Video Accent Hex Tokens & SVG Logo Path** (2 native hex colors + fonts + logo path per site).
5. **Awais Local `60fps` Capture Plan** (`package.json` dev script, port, exact desktop `16:9` + mobile `402×874` clip shot list, and `16:10` WebP screenshot audit against `public/assets/projects/conversion-motion-lab/`).

---

## Stage 2 — Coordinator Synthesis (`docs/project-dossiers/05-five-high-converting-pages.md`)

Once all 5 workers complete `05a`–`05e`, the coordinator reads ONLY `05a`–`05e` + `_TEMPLATE.md` and synthesizes the unified **`docs/project-dossiers/05-five-high-converting-pages.md`** covering all **7 sections**:

1. **Expanded 5-Page Portfolio Structure (`conversion-motion-lab`):**
   - `featureGroups[]` expanded from 4 to **5** tabs: `db10`, `nexar`, `lotessa`, `mrdentist`, and **`saif`** (`Saif · Video Portfolio`) — each with `label`, `subtitle`, 2-line watermark (`lineOne`/`lineTwo`), and 2–3 `16:10` slides (flagging Saif's `NEW GAP` WebPs explicitly!).
   - `surfaces[]` expanded to **5** surfaces + `specTable` covering all 5 builds cleanly (`4` or `5` rows mapped cleanly to `CaseStudyReader`!).
   - Unified Phase 7.1 Fact-Check Diff Ledger across all 5 pages.
   - Clean GitHub handling: top-level `githubUrl: ""` (since 3 of 5 are private Office repos) while documenting the exact public GitHub URLs for **Mr. Dentist (`novasmile`)** and **Saif's Portfolio (`saif-portflio`)** for Finder `files[]` / case-study links.
2. **Unified Video Tier Shot Map (Locked):**
   - **Tier 2 (`conversion-motion-lab-loop.mp4` — Single `6–8s` Silent `60fps` Rhythmic 5-Beat Montage Loop):** Maps exact `1.2–1.5s` signature motion cut for each of the 5 pages (`DB10` → `Nexar Dispatch` → `Lotessa` → `Mr. Dentist` → `Saif Portfolio`) so Saif cuts one seamless loop matching `PortfolioProject.microLoopUrl`.
   - **Tier 1A / 1B Showreel beats** (`Tier 3: N/A`).
3. Keep the 5 sub-dossiers `05a`–`05e` alongside `05-five-high-converting-pages.md` as traceable audit appendices.

---

## Single-Pass Closeout

1. Run `npx prettier --write docs/project-dossiers/05*.md` (do NOT touch `src/`).
2. Verify zero secrets/PII appear in any `05*.md` file and `git status` shows ONLY `docs/project-dossiers/05*.md` + `context/progress-tracker.md`.
3. Mark `[x] content-05` in `context/progress-tracker.md`.
4. Commit on branch `content/dossiers-and-career-sync`:
   `git add docs/project-dossiers/05*.md context/progress-tracker.md; git commit -m "docs(content-05): add parallel forensic dossiers for 5 high-converting pages"`
