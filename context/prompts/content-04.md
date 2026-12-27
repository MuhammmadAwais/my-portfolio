# Shard `content-04` — Forensic Dossier: **Ride With Pals Ecosystem** (2 Repos · Tier 2 + Showreel)

> **Execution Mode:** Strictly **READ-ONLY** forensic extraction across both external repositories. Zero edits to external repos, zero edits to `my-portfolio/src/`.

---

## Strict Read Budget (`READ ONLY`)

1. **Dossier Schema:** `docs/project-dossiers/_TEMPLATE.md`
2. **Existing Portfolio Claims (Fact-Check Baseline ONLY):** `src/config/portfolio-data.ts` lines `623–1100` (`ride-with-pals`)
3. **Existing Screenshot Filenames ONLY:** List files in `public/assets/projects/ride-with-pals/`
4. **External Repositories (2 Repos — Strictly READ-ONLY):**
   - **Surface A — Funnel + Main Athlete Web App:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP`
   - **Surface B — Club & Platform Admin Panel:** `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\Ride-WP-Admin`

> **Forbidden Reads:** Never scan other `context/prompts/*.md`, `0-1-design-canvas.xml`, or any unrelated external repositories.

---

## Non-Negotiable Safety & Anti-Hallucination Guardrails

1. **Zero Writes Outside Target Dossier:** You may ONLY create/overwrite `docs/project-dossiers/04-ride-with-pals.md` and mark `[x] content-04` in `context/progress-tracker.md`. **Never** edit, format, `npm install`, run dev servers, or mutate git state inside either external repo.
2. **Zero Secrets / Zero PII:** **NEVER** read, print, or copy `.env`, `.env.*`, `*.pem`, `*.key`, Stripe Connect keys, Strava client secrets, Mapbox/geocoder keys, or real club member emails/financial records.
3. **NDA & Private GitHub Rule (Locked):** Keep public brand name **`Ride With Pals`** and role credit **`Lead Frontend Engineer (Nexar Solutions · Sep 2025 – Dec 2026)`**. Because these are **private Office repositories**, set **`githubUrl: ""`**.
4. **Zero Hallucinations:** Every count and architecture claim MUST cite an exact repo + file path or read-only PowerShell count. Any unverified business/impact KPI MUST use **`[NEEDS AWAIS METRIC]`**.

---

## Forensic Inspection Checklist (Verify & Cite Across Both Repos)

Cross-check EVERY Phase 7.1 claim currently in `src/config/portfolio-data.ts` (lines `623–1100`):

1. **Dual-App Codebase Telemetry (`Ride-WP` + `Ride-WP-Admin`):**
   - Verify exact React/TypeScript/Vite/Router/RTK Query versions from both `package.json` files.
   - Verify exact counts (excluding `node_modules`/`dist`): TypeScript modules (`302`?), combined routes (`156`?), RTK Query endpoints (`158`?), and Lingui locales (`17`?).
2. **Geospatial Discovery & Browser GPX 1.1 Engine:** Locate and cite exact files/symbols for:
   - Zero-dependency `DOMParser` GPX 1.1 parser & Haversine distance/elevation/slope grade calculations
   - `7-stage` fallback geocoder & regional club clustering map (`69+` clubs?)
   - Mapping library used (Leaflet / Mapbox / Google Maps / custom?)
3. **Realtime Chat, Integrations & Governance:** Locate and cite exact files/symbols for:
   - `Socket.IO` group ride chat with explicit `8-second ACK` timeout & retry queue
   - `Strava OAuth` activity/route sync
   - `Stripe Connect` commercial club payouts & deterministic `HTTP 402` billing recovery
   - `5-flag RBAC` role gating across Web App & Admin Panel
4. **UI/UX, Luxury Video Accent Palette & SVG Logo:**
   - Extract exact dark/sport brand hex accents, fonts, and motion tokens from CSS/Tailwind config for Saif's Apple-grade Obsidian studio rim lighting, plus exact `<svg>` logo path.
5. **Awais Local `60fps` Capture & Screenshot Audit (Tier 2 + Showreel Scope):**
   - Document read-only `package.json` `dev` commands, default ports, and best showcase routes across `Ride-WP` and `Ride-WP-Admin`.
   - Audit existing `7` WebPs in `public/assets/projects/ride-with-pals/` (`club-admin.webp`, `cornisas-tall.webp`, `explore-grid.webp`, `map-clubs.webp`, `onboarding-split.webp`, `schedule.webp`, `stripe-payouts.webp`) and flag any recapture/new gap (e.g., if public landing hero or Socket.IO chat would elevate the showcase).
   - Build the **Tier 1A + Tier 1B + Tier 2 (`5–8s` silent 60fps loop)** shot list (`Tier 3 = N/A`, covered by Tier 2 + Showreel).

---

## Deliverable (`WRITE ONLY`)

- Create **`docs/project-dossiers/04-ride-with-pals.md`** following EVERY section (`1` through `7`) of `docs/project-dossiers/_TEMPLATE.md`, including:
  - Phase 7.1 Fact-Check Diff Ledger across both repos
  - Unified 2-app Mermaid `flowchart LR` AND exact 3×2 SVG grid (`5–6` nodes)
  - Exact `EditorialRichText` tokens (`**bold**`, `==metric==`, `*italic*`, `__mechanism__`)
  - Complete Awais local `60fps` shot list mapped cleanly to **Tier 1A, Tier 1B, and Tier 2** (`Tier 3: N/A`)

---

## Single-Pass Closeout

1. Run `npx prettier --write docs/project-dossiers/04-ride-with-pals.md` (do NOT touch `src/`).
2. Verify zero secrets/PII appear in `docs/project-dossiers/04-ride-with-pals.md` and `git status` shows ONLY `docs/project-dossiers/04-ride-with-pals.md` + `context/progress-tracker.md`.
3. Mark `[x] content-04` in `context/progress-tracker.md`.
4. Commit on branch `content/dossiers-and-career-sync`:
   `git add docs/project-dossiers/04-ride-with-pals.md context/progress-tracker.md; git commit -m "docs(content-04): add forensic dossier for Ride With Pals ecosystem"`
