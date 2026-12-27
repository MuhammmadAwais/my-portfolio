# Shard `content-03` — Forensic Dossier: **AutoNexa / Camp** (Tier 3 Flagship)

> **Execution Mode:** Strictly **READ-ONLY** forensic extraction on the external repository. Zero edits to external repos, zero edits to `my-portfolio/src/`.

---

## Strict Read Budget (`READ ONLY`)

1. **Dossier Schema:** `docs/project-dossiers/_TEMPLATE.md`
2. **Existing Portfolio Claims (Fact-Check Baseline ONLY):** `src/config/portfolio-data.ts` lines `1576–2050` (`autonexa`)
3. **Existing Screenshot Filenames ONLY:** List files in `public/assets/projects/autonexa/`
4. **External Repository (Strictly READ-ONLY):**
   - `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp`

> **Forbidden Reads:** Never scan other `context/prompts/*.md`, `0-1-design-canvas.xml`, or any unrelated external repositories.

---

## Non-Negotiable Safety & Anti-Hallucination Guardrails

1. **Zero Writes Outside Target Dossier:** You may ONLY create/overwrite `docs/project-dossiers/03-autonexa-camp.md` and mark `[x] content-03` in `context/progress-tracker.md`. **Never** edit, format, `npm install`, run dev servers, or mutate git state inside `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp`.
2. **Zero Secrets / Zero PII:** **NEVER** read, print, or copy `.env`, `.env.*`, `*.pem`, `*.key`, Supabase service keys, TOTP secrets, or real dealer/seller PII.
3. **Public GitHub Visibility Rule (Locked):** **AutoNexa (`camp`) IS approved for a public GitHub link.** Run read-only `git -C "C:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp" remote -v` to capture the clean HTTPS GitHub URL (strip any auth token if present; if no remote exists, output `[INSERT PUBLIC GITHUB URL]`). Keep brand name **`AutoNexa`** and note Nexar Solutions / Lead Frontend & Full-Stack role accurately.
4. **Zero Hallucinations:** Every technical claim, route/API/table count, and SQL RPC name MUST cite an exact file path or read-only count. Any unverified business/impact outcome MUST use **`[NEEDS AWAIS METRIC]`**.

---

## Forensic Inspection Checklist (Verify & Cite From Source)

Cross-check EVERY Phase 7.1 claim currently in `src/config/portfolio-data.ts` (lines `1576–2050`):

1. **App Router & Bilingual Surface Scale:** Verify exact `next` version (`16.3.5`?), `page.tsx` count (`36` bilingual EN/FR pages?), i18n setup, and `route.ts` API count (`57` API routes?).
2. **Database Schema, PostGIS & Atomic Sealed Bidding:** Inspect Supabase SQL migrations/schema files to verify:
   - Exact table count (`23` PostGIS + RLS tables?)
   - Atomic `FOR UPDATE` sealed-bid Postgres RPC (`submit_dealer_bid`) and integer `bigint` CAD cents columns
   - `115` Canadian postal FSA centroids in PostGIS (cite exact seed/migration/query file)
3. **Security, MFA & Quebec Law-25 Compliance:** Locate and cite exact files/symbols for:
   - `AAL2 TOTP MFA` enforcement & OMVIC dealer verification gating across the 3 portals (Seller, Dealer, Compliance Admin)
   - Quebec Law-25 erasure-safe `SHA-256` hash-chained audit log (cite table/trigger/service file)
   - `17-character` VIN & Canadian postal code validation in the Consumer Valuation Funnel
4. **UI/UX, Luxury Video Accent Palette & SVG Logo:**
   - Extract the warm luxury consumer palette vs. dark precision dealer/admin tokens (2–3 exact hex accents + font setup) for Saif's Apple-grade Obsidian studio rim lighting, plus exact `<svg>` logo path.
5. **CRITICAL VISUAL GAP AUDIT & Awais Local `60fps` Capture Plan:**
   - Existing `6` WebPs in `public/assets/projects/autonexa/` (`about-metrics.webp`, `admin-moderation.webp`, `auth-split.webp`, `hero-valuation.webp`, `seller-dashboard.webp`, `trust-matrix.webp`) have **ZERO real screenshots of the OMVIC Dealer Trading Floor**!
   - Identify exact Dealer Trading Floor routes/screens Awais should capture locally into `dealer-floor.webp` (plus note realistic synthetic Canadian VIN / dealer data so zero real PII appears).
   - Document read-only `package.json` `dev` script, port, seeded/demo routes, and build the complete **Tier 1A + Tier 1B + Tier 2 (`5–8s` loop) + Tier 3 Flagship (`90–150s` VO walkthrough beat sheet)** covering Consumer Funnel → Seller Telemetry → Dealer Sealed-Bid Floor → Compliance Moderation Admin.

---

## Deliverable (`WRITE ONLY`)

- Create **`docs/project-dossiers/03-autonexa-camp.md`** following EVERY section (`1` through `7`) of `docs/project-dossiers/_TEMPLATE.md`, including:
  - Phase 7.1 Fact-Check Diff Ledger
  - Both Mermaid `flowchart LR` AND exact 3×2 SVG grid (`5–6` nodes)
  - Exact `EditorialRichText` tokens (`**bold**`, `==metric==`, `*italic*`, `__mechanism__`)
  - Explicit **Dealer Trading Floor `NEW GAP`** screenshot rows
  - Full **Tier 3 Flagship** beat sheet (`0:00–0:20` Problem → `0:20–1:10` Live Product Flow → `1:10–2:15` Architecture & Diagram Cues)

---

## Single-Pass Closeout

1. Run `npx prettier --write docs/project-dossiers/03-autonexa-camp.md` (do NOT touch `src/`).
2. Verify zero secrets/PII appear in `docs/project-dossiers/03-autonexa-camp.md` and `git status` shows ONLY `docs/project-dossiers/03-autonexa-camp.md` + `context/progress-tracker.md`.
3. Mark `[x] content-03` in `context/progress-tracker.md`.
4. Commit on branch `content/dossiers-and-career-sync`:
   `git add docs/project-dossiers/03-autonexa-camp.md context/progress-tracker.md; git commit -m "docs(content-03): add forensic dossier for AutoNexa (Camp)"`
