# Shard `content-01` — Forensic Dossier: **Zentris** (Tier 3 Flagship)

> **Execution Mode:** Strictly **READ-ONLY** forensic extraction on the external repository. Zero edits to external repos, zero edits to `my-portfolio/src/`.

---

## Strict Read Budget (`READ ONLY`)

1. **Dossier Schema:** `docs/project-dossiers/_TEMPLATE.md`
2. **Existing Portfolio Claims (Fact-Check Baseline ONLY):** `src/config/portfolio-data.ts` lines `1100–1576` (`zentris`)
3. **Existing Screenshot Filenames ONLY:** List files in `public/assets/projects/zentris/` (do NOT read binary images unless verifying layout)
4. **External Repository (Strictly READ-ONLY):**
   - `C:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris`

> **Forbidden Reads:** Never scan other `context/prompts/*.md`, `0-1-design-canvas.xml`, or any of the other 11 external repositories.

---

## Non-Negotiable Safety & Anti-Hallucination Guardrails

1. **Zero Writes Outside Target Dossier:** You may ONLY create/overwrite `docs/project-dossiers/01-zentris.md` and mark `[x] content-01` in `context/progress-tracker.md`. **Never** edit, format, `npm install`, run dev servers, or mutate git state inside `C:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris`.
2. **Zero Secrets / Zero PII:** **NEVER** read, print, or copy `.env`, `.env.*`, `*.pem`, `*.key`, service-account JSONs, API keys, Supabase service tokens, or personal emails/passwords.
3. **Public GitHub Visibility Rule (Locked):** **Zentris IS a public personal repository.** Run read-only `git -C "C:\Users\Prime\OneDrive\Documents\Office\Compititions Projects\zentris" remote -v` to capture the clean HTTPS GitHub URL (strip any embedded auth token if present; if no remote exists, output `[INSERT PUBLIC GITHUB URL]`).
4. **Zero Hallucinations:** Every technical claim, file count, table count, and symbol name MUST cite an exact relative file path or read-only PowerShell count. Any unverified business/impact outcome MUST use **`[NEEDS AWAIS METRIC]`**.

---

## Forensic Inspection Checklist (Verify & Cite From Source)

Inspect the external repo read-only and cross-check EVERY Phase 7.1 claim currently in `src/config/portfolio-data.ts` (lines `1100–1576`):

1. **Dependencies & App Router Scale:** Verify exact `next`, `react`, `typescript`, `tailwindcss`, `@google/genai` (or Gemini SDK), `elkjs`, `@xyflow/react` / `reactflow`, `@mediapipe/*`, and `@supabase/*` versions from `package.json`, plus exact count of App Router `page.tsx` files (verify `"21 pages"` claim) and API routes.
2. **Supabase PostgreSQL + pgvector + RLS:** Inspect SQL migrations / schema files to verify exact table count (verify `"13 pgvector + RLS tables"` claim), vector columns/indexes, and Row-Level Security policies.
3. **Forge Studio (Voice ↔ Whiteboard Engine):** Locate and cite the exact files/symbols for:
   - Gemini Live PCM16 audio streaming & non-blocking voice Director (verify `"<35-token Director"` claim)
   - `StreamingCueMatcher` (verify `"24-token"` claim and exact class/function path)
   - ELKjs layout compiler & exact supported diagram grammars (verify `"9 grammars"` claim)
4. **Viva Studio (Browser WASM Oral Proctoring):** Locate MediaPipe integration to verify 100% browser-side WASM execution (`0 KB` webcam upload), integrity event tracking, and spoken-transcript rubric scoring.
5. **Career Guide (Deterministic Risk Simulator):** Locate exact Shannon-entropy / risk-matrix math & 5-year financial trajectory calculations (verify `"8-factor"`, `"VU vs NUST SEECS"`, `0ms` client-side calculation).
6. **UI/UX & Luxury Video Palette Tokens:** Extract exact fonts, CSS theme tokens, and 2–3 native brand hex accents from `globals.css` / `layout.tsx` for Saif's Apple-grade Obsidian studio rim lighting, plus the exact `<svg>` logo file/component path.
7. **Awais Local `60fps` Capture & Screenshot Audit:**
   - Verify `package.json` `dev` script, default port, and key routes (`/`, `/dashboard`, Forge Studio, Viva Studio, Career Guide, Auth) + whether demo/mock data works locally without secrets.
   - Audit existing `6` WebP files in `public/assets/projects/zentris/` (`auth-glass.webp`, `career-budget.webp`, `career-risk.webp`, `dashboard.webp`, `forge-whiteboard.webp`, `viva-rubric-tall.webp`) and flag any missing `16:10` screenshots worth capturing.
   - Write the complete **Tier 1A + Tier 1B + Tier 2 (`5–8s` loop) + Tier 3 Flagship (`90–150s` VO walkthrough beat sheet)** shot plan in Section 6.

---

## Deliverable (`WRITE ONLY`)

- Create **`docs/project-dossiers/01-zentris.md`** following EVERY section (`1` through `7`) of `docs/project-dossiers/_TEMPLATE.md`, including:
  - Phase 7.1 Fact-Check Diff Ledger (every discrepancy vs. `portfolio-data.ts` flagged clearly)
  - Both Mermaid `flowchart LR` AND exact 3×2 SVG grid (`5–6` nodes, `column: 0|1|2`, `row: 0|1`)
  - Exact `EditorialRichText` tokens (`**bold**`, `==metric==`, `*italic*`, `__mechanism__`)
  - Full **Tier 3 Flagship** beat sheet (`0:00–0:20` Problem → `0:20–1:10` Live Product Flow → `1:10–2:15` Architecture & Diagram Cues)

---

## Single-Pass Closeout

1. Run `npx prettier --write docs/project-dossiers/01-zentris.md` (do NOT touch `src/`).
2. Verify zero secrets/PII appear in `docs/project-dossiers/01-zentris.md` and `git status` shows ONLY `docs/project-dossiers/01-zentris.md` + `context/progress-tracker.md`.
3. Mark `[x] content-01` in `context/progress-tracker.md`.
4. Commit on branch `content/dossiers-and-career-sync`:
   `git add docs/project-dossiers/01-zentris.md context/progress-tracker.md; git commit -m "docs(content-01): add forensic dossier for Zentris"`
