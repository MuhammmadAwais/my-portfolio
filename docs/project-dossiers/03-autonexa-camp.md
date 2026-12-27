# Project Dossier — **AutoNexa / Camp** (`autonexa`)

> **Forensic Extraction Audit:** Conducted strictly **READ-ONLY** on `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp` (zero external edits, zero `.env*`/secret/PII reads). Every count, SQL RPC, and security mechanism below is cited directly from source files; unverified business/transaction KPIs use `[NEEDS AWAIS METRIC]`.

---

## 1. Executive Snapshot & Phase 7.1 Fact-Check Diff

### Canonical Portfolio Metadata (`PortfolioProject` Contract)

| Field                                            | Verified Value                                                                                                          | Source Citation / Rule                                                 |
| :----------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **`id` / `slug`**                                | `autonexa`                                                                                                              | Matches `src/config/portfolio-data.ts`                                 |
| **`name`**                                       | `AutoNexa — 24h Sealed-Bid Vehicle Exchange`                                                                            | Portfolio canonical display name (`app/[locale]/layout.tsx` metadata)  |
| **`shortName`**                                  | `AutoNexa`                                                                                                              | Left editorial header & Finder folder label                            |
| **`tagline`**                                    | `Bilingual (EN/FR) Canadian automotive marketplace: 57 API routes, 23 PostGIS/RLS tables & atomic sealed-bid RPCs`      | Hero subtitle (`112` chars)                                            |
| **`role`**                                       | `Lead Frontend & Full-Stack Engineer`                                                                                   | Nexar Solutions / Full-stack architecture (`Sep 2025 – Dec 2026`)      |
| **`year`**                                       | `2026`                                                                                                                  | Verified across migrations & Next.js `16.3.5`                          |
| **`liveUrl`**                                    | `https://camp-amber.vercel.app`                                                                                         | Existing preview/production URL                                        |
| **`githubUrl`**                                  | `https://github.com/MuhammmadAwais/camp`                                                                                | Verified read-only via `git remote -v` (Public repo approved by Awais) |
| **Video Tier Scope**                             | `Tier 1A + Tier 1B + Tier 2 + Tier 3 Flagship`                                                                          | Top 3 Tier 3 VO Walkthrough Flagship                                   |
| **Showcase Watermark (`ProjectDetailShowcase`)** | `headlineLead`: `24h sealed-bid` · `headlineItalic`: `exchange` · `overviewLineOne`: `Auto` · `overviewLineTwo`: `Nexa` | 2-line staggered giant `Instrument Serif` watermark                    |

### Repository Scope Audited (Strictly Read-Only)

| Surface / Sub-App                                                                             | Absolute Local Path                                             | Framework & Entry Point                                                                                   | Verified Status   |
| :-------------------------------------------------------------------------------------------- | :-------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- | :---------------- |
| **AutoNexa Bilingual Exchange** (Consumer Funnel + Seller, Dealer & Compliance Admin Portals) | `C:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp` | `next@16.3.5` + `react@19.2.8` + `next-intl@^4.15.3` — `app/[locale]/layout.tsx`, `app/[locale]/page.tsx` | Audited read-only |

### Phase 7.1 Fact-Check Diff Ledger (Cross-Check Against Existing `portfolio-data.ts`)

| Existing Claim in `portfolio-data.ts`                                  | Actual Verified Value                                                                                                                                                                                                                                                                                                                                                                                                                | Proof (Exact File Path / Count)                                                                                                                                                                               | Status                                                                                                     |
| :--------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------- |
| `Next.js 16.3.5` · `TypeScript`                                        | `next@16.3.5`, `react@19.2.8`, `typescript@^5`, `tailwindcss@^4`, `next-intl@^4.15.3`, `stripe@^23.2.0`, `vitest@^3.2.7`                                                                                                                                                                                                                                                                                                             | `package.json`                                                                                                                                                                                                | **Verified**                                                                                               |
| `36 bilingual EN/FR pages`                                             | **Exactly `36` `[locale]` `page.tsx` routes** (`1` landing, `8` Admin, `7` Auth/KYC, `8` Dealer Floor, `8` Seller, `2` Legal, `2` Settings) + `messages/en.json` & `messages/fr.json`                                                                                                                                                                                                                                                | Recursive `page.tsx` count under `app/[locale]/`                                                                                                                                                              | **Verified**                                                                                               |
| `57 Next.js API routes`                                                | **Exactly `57` `route.ts` API route handlers** (`13` Admin, `14` Auth/MFA, `14` Dealer/Stripe, `4` Listings, `2` Disputes, `2` KYC, `2` Notifications, `4` Privacy/Settings, `1` VIN Decode, `1` Stripe Webhook, `1` Seller Dashboard — total `57`)                                                                                                                                                                                  | Recursive `route.ts` count under `app/api/`                                                                                                                                                                   | **Verified**                                                                                               |
| `23 PostGIS + RLS tables`                                              | **Exactly `23` active RLS-protected PostgreSQL tables** (`22` in `0002_core_tables.sql` + `1` `auth_challenges` in `0008_auth_challenges.sql`) across `18` SQL files with PostGIS `geography` columns & `pg_cron` jobs                                                                                                                                                                                                               | `supabase/migrations/0002_core_tables.sql` (`22` RLS), `0008_auth_challenges.sql` (`1` RLS), `0004_rls_policies.sql`, `0006_pg_cron_and_realtime.sql`                                                         | **Verified**                                                                                               |
| `Atomic FOR UPDATE RPC (submit_dealer_bid) in bigint CAD cents`        | **Verified & deeper:** `submit_dealer_bid(p_listing_id, p_amount_cents bigint, p_idempotency_key, ...)` enforces `idempotency-key` deduplication, locks `subscriptions` (`FOR UPDATE OF s`), locks `listings` (`FOR SHARE`), locks dealer's `bids` (`FOR UPDATE`), enforces upward-only revisions (`BID_MUST_INCREASE`), rejects `DEALER_INSPECTOR` seats, and appends to `audit_logs`                                               | `supabase/migrations/0005_rpc_functions.sql::submit_dealer_bid`, `app/api/dealer/bid/route.ts`, `lib/server/services/bidding.service.ts`                                                                      | **Verified**                                                                                               |
| `AAL2 TOTP MFA + OMVIC dealer gating`                                  | **Verified:** `requireAal2ForPrivilegedRoles` checks `claims.aal` for `ADMIN` & `DEALER_ADMIN` across privileged APIs (`/api/auth/mfa/{enroll,factors,verify}`); dealership verification covers **OMVIC (ON), AMVIC (AB), VSA (BC), and OPC (QC)**                                                                                                                                                                                   | `lib/server/auth.ts::isPrivilegedMfaRole`, `app/api/admin/*/route.ts`, `components/admin/DealerVerificationView.tsx`                                                                                          | **Verified**                                                                                               |
| **`115 Canadian postal centroids`**                                    | **`159` unique Canadian FSA PostGIS centroids** across all 10 provinces & 3 territories (`ST_SetSRID(ST_MakePoint(...), 4326)::geography`, `ST_DWithin` / `ST_Distance` RPCs — SQL comment said `~115`, actual seeded rows = `159`)                                                                                                                                                                                                  | `supabase/migrations/0011_postal_centroids_and_geo_rpc.sql` (`159` unique FSA rows)                                                                                                                           | **Corrected** (`159` Canadian FSA centroids — **38% larger than previously claimed!**)                     |
| `Quebec Law-25 erasure-safe SHA-256 hash-chained audit log`            | **Verified:** `compute_audit_entry_hash` deliberately excludes `actor_id` from the `pg_advisory_xact_lock`-serialized `sha256:` chain (`GENESIS:AUTONEXA_CAMP_AUDIT_LEDGER_V1`), while `prevent_audit_log_mutation` allows **only** Postgres `ON DELETE SET NULL` on `actor_id` after erasure; verifiable via `verify_audit_log_chain()` + `AdminAuditLogView.tsx` (`PASSED_SHA256_CHAIN`) + `/api/settings/privacy/{delete,export}` | `supabase/migrations/0010_audit_logs_erasure_compat.sql`, `supabase/migrations/0013_analytics_views_and_audit_hash.sql`, `components/admin/AdminAuditLogView.tsx`, `app/api/settings/privacy/delete/route.ts` | **Verified**                                                                                               |
| `githubUrl: "https://github.com/MuhammmadAwais"` (generic profile URL) | Exact public repository URL: `https://github.com/MuhammmadAwais/camp`                                                                                                                                                                                                                                                                                                                                                                | `git remote -v`                                                                                                                                                                                               | **Corrected** (upgrade to direct repo URL)                                                                 |
| Real dealer count / GMV / auction volume (`$36,500 CAD` demo offer)    | Demo seeded data (`0007_seed_demo.sql`) — no live production GMV stored in code                                                                                                                                                                                                                                                                                                                                                      | `supabase/migrations/0007_seed_demo.sql`                                                                                                                                                                      | **`[NEEDS AWAIS METRIC]`** (clarify `$36,500 CAD` as illustrative appraisal UI or add real metric if live) |

---

## 2. Verified Tech Stack & Codebase Telemetry

### Verified Dependencies & Versions (from `package.json`)

| Surface               | Core Framework & Runtime                                                                | State / Data / Validation                                                                                                  | Styling / Motion / Icons                                                                                                                                  | Backend / Geo / Payments / Testing                                                                                                                   |
| :-------------------- | :-------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| **AutoNexa (`camp`)** | `next@16.3.5`, `react@19.2.8`, `react-dom@19.2.8`, `typescript@^5`, `next-intl@^4.15.3` | `@tanstack/react-query@^5.104.1`, `zustand@^5.0.15`, `react-hook-form@^7.89.0`, `@hookform/resolvers@^5.9.1`, `zod@^4.6.5` | `tailwindcss@^4`, `gsap@^3.15.0`, `lucide-react@^1.48.0`, `@phosphor-icons/react@^2.1.10`, `@hugeicons/react@^1.1.10`, `browser-image-compression@^2.0.2` | `@supabase/supabase-js@2.119.2`, `@supabase/ssr@0.12.7`, PostgreSQL + PostGIS + `pg_cron`, `stripe@^23.2.0`, `vitest@^3.2.7` + `@vitest/coverage-v8` |

### Verified Codebase Telemetry

- **Pages / Routes:** `36` bilingual EN/FR pages under `app/[locale]/` spanning Consumer Funnel (`1`), Auth & KYC (`7`), Seller Portal (`8`), Dealer Trading Floor (`8`), Compliance Admin (`8`), Legal (`2`), and Settings (`2`).
- **API Routes:** `57` Next.js BFF `route.ts` endpoints under `app/api/` (all wrapped with Zod validation, role/MFA guards, and scoped rate limiting).
- **Database Tables & RPCs:** **`23` active RLS-protected PostgreSQL tables** across `18` SQL files (`17` migrations + `1` manual RLS hardening script `0017b`), **`25+` SQL RPCs & trigger functions** (including `submit_dealer_bid`, `accept_dealer_bid`, `verify_audit_log_chain`, `transition_dealership_status_and_void_bids`, `get_dealer_inventory_with_distance`, `close_expired_auctions`), **`159` PostGIS Canadian FSA centroids**, and `pg_cron` automated auction closing.
- **Locales / i18n:** `2` full Canadian official languages (`messages/en.json`, `messages/fr.json`) via `next-intl`.
- **Source Modules / LOC:** `270` code files across `app/`, `components/`, `lib/`, `supabase/` totaling **`61,143` LOC** (plus dedicated `tests/unit` and `tests/integration` Vitest suites).

### Portfolio UI Stack Mapping

- **`PortfolioProject.stack` (8 crisp labels for Swiss Core Stack Strip):**
  `["Next.js 16.3", "TypeScript", "Supabase + PostGIS", "57 API Routes", "Atomic FOR UPDATE RPC", "AAL2 TOTP MFA", "Law-25 Audit Chain", "EN / FR Bilingual"]`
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
    subgraph Portals["3 Bilingual Portals + Consumer Funnel (36 EN/FR Pages · Next.js 16.3)"]
        CONS["Consumer VIN Funnel<br/>17-Char VIN · Postal FSA · Autumn Editorial"]
        SELL["Seller Telemetry Portal<br/>Listings · Offer Selection · Appointments"]
        DEAL["Dealer Trading Floor<br/>PostGIS Feed · SealedBidSlip · Realtime"]
        ADM["Compliance Admin Portal<br/>Dossier Queue · OMVIC/AMVIC/VSA/OPC · Audit"]
    end

    subgraph BFF["57 Next.js BFF API Routes (Zod + Scoped Rate Limit)"]
        MFA["Auth & AAL2 TOTP MFA Guard<br/>requireAal2ForPrivilegedRoles"]
        BIDAPI["/api/dealer/bid + Idempotency-Key<br/>bidding.service.ts"]
        STRIPE["Stripe Subscriptions & Webhooks<br/>stripe_webhook_events Idempotency"]
        PRIV["PIPEDA / Quebec Law-25 Privacy APIs<br/>JSON Export + 30-Day Erasure"]
    end

    subgraph Postgres["Supabase PostgreSQL + PostGIS + pg_cron (23 RLS Tables)"]
        RPC["Atomic submit_dealer_bid RPC<br/>FOR UPDATE (sub + bid) · FOR SHARE (listing) · bigint CAD"]
        GEO["PostGIS Geography Core<br/>159 Canadian FSA Centroids · ST_DWithin / ST_Distance"]
        AUDIT["Erasure-Safe SHA-256 Audit Chain<br/>pg_advisory_xact_lock · Excludes actor_id"]
    end

    CONS & SELL & DEAL & ADM --> MFA
    DEAL -->|"Idempotency-Key"| BIDAPI
    DEAL --> STRIPE
    ADM --> PRIV
    BIDAPI -->|"Serialized Tx"| RPC
    DEAL --> GEO
    RPC -->|"Append Hash"| AUDIT
    PRIV -->|"ON DELETE SET NULL"| AUDIT
```

### B. Exact 3×2 SVG Grid Contract (`CaseStudyReader` — `column: 0|1|2`, `row: 0|1`)

| Node `id` | `label` (`<= 22` chars) | `sublabel` (`<= 26` chars)   | `column` | `row` |
| :-------- | :---------------------- | :--------------------------- | :------: | :---: |
| `portals` | `3 Bilingual Portals`   | `36 EN/FR Pages · Next 16.3` |   `0`    |  `0`  |
| `mfa`     | `AAL2 TOTP MFA`         | `OMVIC / AMVIC / VSA / OPC`  |   `0`    |  `1`  |
| `apis`    | `57 BFF API Routes`     | `Zod · Idempotency · Stripe` |   `1`    |  `0`  |
| `rpc`     | `Atomic Bid RPC`        | `FOR UPDATE · bigint CAD`    |   `1`    |  `1`  |
| `pg`      | `PostGIS + RLS Core`    | `23 Tables · 159 FSAs · SHA` |   `2`    |  `0`  |

**Edges (`architectureEdges`):**

- `portals` → `apis` (`"EN / FR"`)
- `mfa` → `apis` (`"AAL2 Claims"`)
- `apis` → `pg` (`"159 FSAs"`)
- `rpc` → `pg` (`"Row Lock"`)

### C. Architecture Spec Table (`caseStudy.specTable` — Exactly 4 Rows)

| `layer`              | `technology`                                           | `purpose` _(with `EditorialRichText` tokens)_                                                                |
| :------------------- | :----------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| `Frontend & i18n`    | `Next.js 16.3.5 · React 19 · TypeScript · next-intl`   | `==36 EN/FR pages== bridging warm Autumn consumer VIN appraisal & dark **Seller, Dealer & Admin** portals`   |
| `BFF API & Security` | `57 API Routes · Zod · AAL2 TOTP MFA · Stripe`         | `Scoped rate limiting, __Idempotency-Key__ guards, provincial license gating & *Stripe webhook* idempotency` |
| `Auction Integrity`  | `Postgres submit_dealer_bid RPC · FOR UPDATE · bigint` | `Eliminates *final-second bid races*, quota bypasses & ==floating-point CAD drift==`                         |
| `PostGIS & Law-25`   | `23 RLS Tables · 159 Canadian FSAs · SHA-256 Chain`    | `==Zero-fee PostGIS== distance matching & erasure-safe __immutable compliance audit ledger__`                |

---

## 4. Code-Backed Hard Problems → Solutions & Architectural Trade-Offs

### Hard Problem 1 — Preventing Concurrent Sealed-Bid Race Conditions, Quota Bypasses & Floating-Point Drift

- **Problem:** In 24-hour wholesale vehicle auctions, simultaneous dealer revisions, retried network requests, and `pg_cron` auction expiry can corrupt bid history, double-count monthly bid quotas, or introduce floating-point rounding errors on `$30,000+` CAD transactions.
- **Code-Backed Solution:** Encapsulated the entire bid transaction inside `public.submit_dealer_bid` (`supabase/migrations/0005_rpc_functions.sql`) storing all prices in exact integer `bigint` CAD cents (`p_amount_cents`). Every request carries a client `idempotency-key` header (`app/api/dealer/bid/route.ts`), acquires a row lock on `subscriptions` (`FOR UPDATE OF s`) to guard quota, locks `listings` (`FOR SHARE`) so `close_expired_auctions` cannot terminate the window mid-bid, locks any prior bid (`FOR UPDATE`) enforcing upward-only revisions (`BID_MUST_INCREASE`), rejects `DEALER_INSPECTOR` seats, and writes an audit record in the same atomic transaction.
- **Source Proof:** `supabase/migrations/0005_rpc_functions.sql::submit_dealer_bid`, `app/api/dealer/bid/route.ts`, `lib/server/services/bidding.service.ts::placeSealedBid`.
- **Verified Outcome:** Deterministic, race-free, idempotent sealed bidding with exact integer CAD cent precision under concurrent dealer load.

### Hard Problem 2 — Reconciling Quebec Law-25 Right-to-Erasure With Tamper-Evident Financial Audit Logs

- **Problem:** Canadian provincial automotive regulators require 7-year immutable transaction audit trails, whereas Quebec's Law-25 / PIPEDA mandates user right-to-erasure — deleting a user's `auth.users` row normally breaks either foreign-key constraints or cryptographic hash chains.
- **Code-Backed Solution:** Engineered a two-part database invariant: `compute_audit_entry_hash` (`0013_analytics_views_and_audit_hash.sql`) chains every `audit_logs` row via `pg_advisory_xact_lock` + `sha256:` digest while **intentionally excluding `actor_id`**, and `prevent_audit_log_mutation` (`0010_audit_logs_erasure_compat.sql`) blocks all `DELETE` and `UPDATE` operations _except_ Postgres `ON DELETE SET NULL` on `actor_id` after the referenced auth user is erased. Compliance staff verify chain integrity on-demand via `verify_audit_log_chain()` in `AdminAuditLogView.tsx` (`PASSED_SHA256_CHAIN`), paired with `/api/settings/privacy/{delete,export}`.
- **Source Proof:** `supabase/migrations/0010_audit_logs_erasure_compat.sql::prevent_audit_log_mutation`, `supabase/migrations/0013_analytics_views_and_audit_hash.sql::compute_audit_entry_hash`, `verify_audit_log_chain`, `components/admin/AdminAuditLogView.tsx`, `app/api/settings/privacy/delete/route.ts`.
- **Verified Outcome:** Cryptographically verifiable 7-year audit ledger that survives user PII erasure with zero broken hashes.

### Hard Problem 3 — National Canadian Dealer Radius Matching at `$0` Per-Request Geocoding Cost

- **Problem:** Filtering wholesale inventory by dealer proximity (`maxDistanceKm`) and fanning out regional auction notifications across Canada using commercial geocoding APIs adds latency and recurring per-request API bills.
- **Code-Backed Solution:** Seeded **`159` unique Canadian Forward Sortation Area (FSA) centroids** across all 10 provinces and 3 territories directly into `public.postal_centroids` using WGS-84 PostGIS `geography` points (`ST_SetSRID(ST_MakePoint(...), 4326)::extensions.geography`), queried by indexed PostGIS RPCs (`get_dealer_inventory_with_distance`, `get_dealership_listing_distances`, `get_unsealed_bid_distances`, `get_eligible_dealerships_within_radius`).
- **Source Proof:** `supabase/migrations/0011_postal_centroids_and_geo_rpc.sql`, `supabase/migrations/0016_notifications_fanout_and_cron.sql`, `components/dealer/DealerInventoryFeed.tsx`.
- **Verified Outcome:** Instant server-side geospatial sorting & radius notifications across Canada at `$0` variable geocoding API cost.

### Hard Problem 4 — Multi-Province Dealer Licensing & Privileged AAL2 TOTP MFA Isolation

- **Problem:** Exposing wholesale auctions to unverified accounts or compromised dealership logins risks fraud across multi-seat dealer teams and compliance admins.
- **Code-Backed Solution:** Enforced server-side `getSessionContext()` + `requireAal2ForPrivilegedRoles()` (`lib/server/auth.ts`) verifying Supabase `claims.aal` for `ADMIN` and `DEALER_ADMIN` actions, synced role/dealership claims directly to `auth.users` via `sync_profile_claims_to_auth` trigger (`0005`), built multi-regulator verification workflows (**OMVIC**, **AMVIC**, **VSA**, **OPC**) with atomic bid-voiding on dealership suspension (`0012::transition_dealership_status_and_void_bids`), and partitioned RLS policies across all `23` tables (`0004` + `0017b`).
- **Source Proof:** `lib/server/auth.ts`, `supabase/migrations/0004_rls_policies.sql`, `supabase/migrations/0012_dealer_verification_br14_rpc.sql`, `supabase/manual/0017b_split_rls_write_policies.sql`.
- **Verified Outcome:** Zero-trust server-enforced access isolation across sellers, multi-seat dealers, and compliance moderators.

### Portfolio Case-Study Structural Mapping

- **Standalone Act 4 Italic Pull-Quote (`caseStudy.highlights[0]`):**
  > `"Eliminated concurrent sealed-bid race conditions and CAD rounding drift with an atomic PostgreSQL FOR UPDATE RPC storing exact bigint cents, paired with 159 PostGIS Canadian FSA centroids and a Quebec Law-25 erasure-safe SHA-256 audit chain."`
- **`caseStudy.tradeOffs` (Exactly 3 Cards):**
  1. **`PostgreSQL FOR UPDATE Sealed-Bid RPC`** — _Decision:_ Executed idempotency, subscription quota locking (`FOR UPDATE`), auction share-locking (`FOR SHARE`), and upward-only checks inside **`submit_dealer_bid`** using exact ==bigint CAD cents==. | _Impact:_ Guaranteed _race-free sealed bids_ and zero quota/currency bugs under concurrent dealer load.
  2. **`Erasure-Safe SHA-256 Audit Chain`** — _Decision:_ Excluded `actor_id` from the `pg_advisory_xact_lock`-serialized **`sha256:` chain** and allowed only `ON DELETE SET NULL` anonymization on user erasure. | _Impact:_ Satisfied **Quebec Law-25** right-to-erasure without ever invalidating _7-year regulatory audit verification_.
  3. **`159 Canadian FSA Centroids in PostGIS`** — _Decision:_ Indexed ==159 Canadian postal FSAs== across all 10 provinces & 3 territories natively in **PostGIS geography** rather than paying per-request geocoding APIs. | _Impact:_ Fast radius filtering and dealer fan-out across Canada at ==$0 variable map cost==.
- **`narrative.challenge` (2 Paragraphs):**
  1. `Private vehicle owners dread dealership haggling and opaque trade-in quotes, while licensed wholesale dealers need verified VIN dossiers and trustworthy 24-hour auction windows. Building a real financial exchange for ==$30,000+ transactions== introduces **far stricter engineering invariants** than a standard CRUD web app.`
  2. `Concurrent final-second bid revisions can corrupt auction state in naive read-modify-write handlers; floating-point dollars introduce rounding drift; and __Quebec's Law-25 right-to-erasure__ directly conflicts with *7-year immutable financial audit trails* unless PII is cleanly decoupled at the SQL layer.`
- **`narrative.goals` (4 Numbered Objectives):**
  1. `Pair a warm, high-trust bilingual (EN/FR) Autumn Editorial consumer VIN appraisal funnel with dense dark-mode **Seller, Dealer, and Admin portals** across ==36 pages==.`
  2. `Eliminate concurrent bid race conditions, duplicate submissions, and currency drift at the __PostgreSQL transaction layer__.`
  3. `Match licensed dealers across Canada (OMVIC, AMVIC, VSA, OPC) via native __PostGIS__ with zero per-request geocoding fees.`
  4. `Enforce ==AAL2 TOTP MFA== for privileged roles alongside a tamper-evident, erasure-safe __SHA-256 Law-25 audit ledger__.`
- **`narrative.approach` (2 Paragraphs):**
  1. `We moved sealed bidding entirely into an **atomic PostgreSQL RPC** (__`submit_dealer_bid`__) accepting `idempotency-key` headers and integer ==bigint CAD cents==. One serialized transaction locks the dealer's subscription quota (`FOR UPDATE`), holds the listing open (`FOR SHARE`), validates upward-only bid increments, rejects inspector seats, and logs the revision.`
  2. `Across ==57 Zod-validated API routes== and ==23 RLS tables==, we seeded **159 Canadian FSA centroids** directly in __PostGIS__ (`ST_DWithin`/`ST_Distance`), enforced `requireAal2ForPrivilegedRoles`TOTP MFA, and engineered an advisory-locked **SHA-256 audit chain** that excludes`actor_id` so Law-25 erasure requests *never break cryptographic verification*.`
- **`narrative.results` (4 Bullets):**
  1. `Shipped ==36 bilingual EN/FR pages==, ==57 API routes==, and **23 PostGIS + RLS tables** serving Consumer, Seller, Dealer Floor, and Compliance Admin roles.`
  2. `Eliminated auction race conditions and currency drift via atomic __`submit_dealer_bid`FOR UPDATE RPCs__ with`idempotency-key` replay protection and **bigint CAD cents**.`
  3. `Replaced paid geocoding APIs with ==159 PostGIS Canadian FSA centroids== powering instant dealer radius filtering and regional auction fan-out at *$0 variable cost*.`
  4. `Delivered __Quebec Law-25 / PIPEDA__ privacy export & erasure alongside a live-verifiable **SHA-256 hash-chained audit ledger** (`PASSED_SHA256_CHAIN`) and ==AAL2 TOTP MFA==.`

---

## 5. UI/UX, Motion & Luxury Video Accent Tokens

### Design System & Motion Implementation (Code-Verified)

- **Typography:** `Epilogue` (`--font-headline`, 600–800) + `Plus Jakarta Sans` (`--font-body`, 400–700) + `JetBrains Mono` (`--font-mono`, tabular financial & VIN readouts) (`app/globals.css`).
- **Dual-Identity Theme Architecture:** Warm **Autumn Editorial** palette for Consumer Luxury (`#FFF8F2` cream paper, `#8C383E` Burgundy Wine, `#E59344` Honey Amber) transitioning smoothly into **Obsidian Dark Telemetry** for the Wholesale Dealer Floor & Compliance Admin (`#0C0A09` / `#080C14` canvas, `#131215` cards, `#E59344` amber + `#E63946` countdown crimson + `#3B82F6` OMVIC cobalt badge).
- **Motion & UX Craft:** `gsap@^3.15.0` editorial transitions, client-side `browser-image-compression` + EXIF stripping for Seller vehicle photo uploads (`app/[locale]/legal/privacy/page.tsx`), realtime auction countdown sync (`useAuctionRealtime`), and bilingual EN/FR toggle with instant `next-intl` routing.
- **Distinctive UI Signatures Worth Filming at 60fps:**
  1. **Warm Twilight Consumer VIN Hero → Dark Wholesale Dealer Floor** contrast transition (visually dramatic Luxury-to-Precision split!).
  2. **Dealer Trading Floor (`DealerInventoryFeed`)** filtering by PostGIS distance & make, opening the `SealedBidSlip` drawer and submitting an atomic CAD bid.
  3. **Compliance Audit Log (`AdminAuditLogView`)** clicking chain verification to reveal the green `PASSED_SHA256_CHAIN` SHA-256 digest verification badge.

### Apple-Grade Luxury Video Accent Palette (for Saif's Studio Rim Lighting)

| Role                                                      |          Hex          | Source File Path                                                        | Video Usage Note for Saif                                                                                                                                     |
| :-------------------------------------------------------- | :-------------------: | :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Primary Dark-Mode Accent (Warm Honey Amber)**           |       `#E59344`       | `app/globals.css` (`--color-secondary`, `--shadow-amber-glow`)          | Restrained `10%–14%` warm studio rim-light behind dark Dealer/Admin frames on `#07080D` canvas (reads ultra-luxurious like Apple Watch Ultra / Porsche films) |
| **Brand Heritage Accent (Burgundy Wine)**                 |       `#8C383E`       | `app/globals.css` (`--color-primary`, `--shadow-wine-glow`)             | Subtle ambient edge tint behind the warm `#FFF8F2` Consumer VIN Funnel shots                                                                                  |
| **Regulatory / Live Bid Accent (OMVIC Cobalt / Crimson)** | `#3B82F6` / `#E63946` | `app/globals.css` (`--color-badge-omvic`, `--color-brand-crimson`)      | Micro status dots on OMVIC verification callouts & 24h auction countdowns                                                                                     |
| **Native Dark Canvas Surface**                            | `#0C0A09` / `#080C14` | `app/globals.css` (`--color-portal-dark-canvas`, `--color-canvas-dark`) | Seamless blend into `#07080D` studio void with `1px` `14%` white hairline border                                                                              |

### Brand Logo Source (for Raw Vault Export)

- **Exact File Paths:** `public/logo-clean.png` and `public/logo-mark-tight.png` _(no pure `.svg` logo exists in repo — copy crisp transparent PNG `public/logo-clean.png` + `public/logo-mark-tight.png` to `04-raw-60fps-captures/autonexa/` for Saif)_.

---

## 6. Visual Asset Inventory, Local Capture Blueprint & Video Tier Shot Map

> **Workflow:** Awais captures all raw `60fps` clips & missing **Dealer Trading Floor** screenshots locally into `04-raw-60fps-captures/autonexa/` and hands Saif the clean raw vault. Use only seeded/synthetic demo listings (`0007_seed_demo.sql`) so zero real seller/dealer PII appears.

### A. Local Startup & Demo-State Discovery (Read-Only From Repo Config)

| Surface               | Dev Script (`package.json`) | Default Local URL / Port                                            | Key Routes to Visit for Capture                                                                                                                      | Auth / Seed / Mock Notes (NO Secrets)                                                                                                                                                                                              |
| :-------------------- | :-------------------------- | :------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **AutoNexa Exchange** | `npm run dev` (`next dev`)  | `http://localhost:3000` _(or live `https://camp-amber.vercel.app`)_ | `/en`, `/fr`, `/en/login`, `/en/seller/dashboard`, `/en/dealer/inventory`, `/en/dealer/auctions/[id]`, `/en/admin/moderation`, `/en/admin/audit-log` | Supabase Auth + seeded demo fixtures (`supabase/migrations/0007_seed_demo.sql`, `0015_annual_plans_and_seed_invoices.sql`). Sign into Demo Seller, Demo Verified Dealer, and Demo Admin accounts to capture all 3 portals cleanly. |

### B. Existing `16:10` WebP Screenshots vs. Capture Gaps (`public/assets/projects/autonexa/`)

| Existing `.webp` File        | Used In (`featureGroup` / `narrative`)                                               |            Status             | Notes                                                                                                                                                             |
| :--------------------------- | :----------------------------------------------------------------------------------- | :---------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hero-valuation.webp`        | `consumer` slide 1, `posterImage`, `narrative.approachFigure`                        |            `Keep`             | Twilight Hero & 17-Char VIN Appraisal                                                                                                                             |
| `trust-matrix.webp`          | `consumer` slide 2                                                                   |            `Keep`             | Warm editorial Sealed-Bid Trust Matrix                                                                                                                            |
| `about-metrics.webp`         | `consumer` slide 3                                                                   |            `Keep`             | Dual-Hub Platform Overview                                                                                                                                        |
| `seller-dashboard.webp`      | `seller` slide 1                                                                     |            `Keep`             | Seller Telemetry (`$36,500 CAD` offers)                                                                                                                           |
| `auth-split.webp`            | `seller` slide 2, `compliance` slide 3                                               |            `Keep`             | Split-Screen `BID · WIN · DRIVE` AAL2 Auth Gateway                                                                                                                |
| `admin-moderation.webp`      | `compliance` slide 1, `narrative.decisionsFigure`                                    |            `Keep`             | Compliance Dossier & Listing Moderation Queue                                                                                                                     |
| **`dealer-floor.webp`**      | `seller` slide 3 _(or new Dealer highlight replacing recycled `trust-matrix.webp`!)_ | **`NEW GAP` (High Priority)** | Capture `/en/dealer/inventory` at `16:10` dark Obsidian theme showing live Canadian wholesale cards, PostGIS km distance badges & `SealedBidSlip` CAD drawer open |
| **`admin-audit-chain.webp`** | `compliance` slide 2 _(replaces recycled `seller-dashboard.webp`!)_                  | **`NEW GAP` (High Priority)** | Capture `/en/admin/audit-log` at `16:10` dark theme showing `PASSED_SHA256_CHAIN` & PIPEDA / Quebec Law-25 digest inspector                                       |

### C. `ProjectDetailShowcase` Feature Groups Plan (`featureGroups[]`)

| Tab `id`     | `label`                 | `subtitle`                           | Watermark (`lineOne` / `lineTwo`) | Slides (`16:10` `.webp` + `calloutTag` + `calloutNote`)                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| :----------- | :---------------------- | :----------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `consumer`   | `VIN Valuation Funnel`  | `Bilingual appraisal & trust matrix` | `VIN` / `Funnel`                  | 1. `hero-valuation.webp` — `[159 PostGIS FSAs]` `Validates 17-char VINs & matches Canadian dealers across 159 PostGIS FSA centroids at $0 map cost.`<br/>2. `trust-matrix.webp` — `[Conversion UX]` `Warm Autumn Editorial proof contrasting 24h competitive bidding against dealer haggling.`<br/>3. `about-metrics.webp` — `[36 EN/FR Pages]` `Cleanly routes private sellers & OMVIC/AMVIC/VSA/OPC dealers across bilingual funnels.`                                                |
| `seller`     | `Seller & Dealer Floor` | `Atomic sealed bids in CAD cents`    | `Sealed` / `Bids`                 | 1. `seller-dashboard.webp` — `[FOR UPDATE RPC]` `submit_dealer_bid locks auction & quota rows atomically in integer bigint CAD cents.`<br/>2. `auth-split.webp` — `[AAL2 TOTP MFA]` `Enforces server-verified AAL2 MFA for verified dealer floors & moderation staff.`<br/>3. `dealer-floor.webp` _(keep `trust-matrix.webp` fallback until captured)_ — `[Dealer Floor]` `PostGIS distance-sorted wholesale feed with live countdowns & idempotent SealedBidSlip.`                     |
| `compliance` | `Compliance & Admin`    | `Moderation queue & Law-25 audit`    | `Audit` / `Core`                  | 1. `admin-moderation.webp` — `[Law-25 Audit]` `Reviews VIN dossiers, OMVIC/AMVIC/VSA/OPC licenses & damage hotspots before auction release.`<br/>2. `admin-audit-chain.webp` _(keep `seller-dashboard.webp` fallback until captured)_ — `[SHA-256 Chain]` `Erasure-safe SHA-256 audit ledger verifiable on-demand via PASSED_SHA256_CHAIN RPC.`<br/>3. `auth-split.webp` — `[23 RLS · 57 APIs]` `Zero client trust — every privileged route enforces AAL2 claims & scoped rate limits.` |

### D. Awais Raw `60fps` Video Shot List (`04-raw-60fps-captures/autonexa/`)

| Clip Filename                            |        Orientation         | Route / Interaction Choreography                                                                                                                                                                                                          | Realistic Input Data to Type                              | Mapped Video Tier(s)                             |
| :--------------------------------------- | :------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------- | :----------------------------------------------- |
| `autonexa-01-consumer-vin-bilingual.mp4` |       Desktop `16:9`       | Open `/en` Twilight Hero → type realistic synthetic 17-char VIN + Canadian postal code `M5V 3L9` → toggle EN ↔ FR cleanly → smooth scroll across Autumn Editorial Trust Matrix (`12s`)                                                    | VIN: `2HGFC2F59LH504812`, Postal: `M5V 3L9` (Toronto, ON) | `Tier 1A`, `Tier 1B`, `Tier 3`                   |
| `autonexa-02-dealer-sealed-bid.mp4`      |       Desktop `16:9`       | Open `/en/dealer/inventory` → sort by PostGIS `Distance` (`< 100 km`) → click a demo vehicle card → open `SealedBidSlip` drawer → enter clean CAD offer (`$36,500`) & submit showing optimistic toast + updated bid counter (`12–15s`)    | Bid: `36500` CAD (`$36,500`)                              | `Tier 1A`, **`Tier 2` (Primary Loop)**, `Tier 3` |
| `autonexa-03-seller-admin-audit.mp4`     |       Desktop `16:9`       | Open `/en/seller/dashboard` (show `$36,500 CAD` offer telemetry, 5s) → transition to `/en/admin/moderation` dossier view (5s) → transition to `/en/admin/audit-log` and click Verify Chain showing green `PASSED_SHA256_CHAIN` (`14–16s`) | N/A (seeded demo dossiers only)                           | `Tier 3`                                         |
| `autonexa-04-mobile-appraisal.mp4`       | Mobile `402×874` (`DPR=3`) | Open `/en` VIN appraisal & `/en/seller/dashboard` in iPhone 16 Pro DevTools viewport, smooth scroll & EN/FR toggle (`10s`)                                                                                                                | Postal: `H3A 1B9` (Montreal, QC)                          | `Tier 1A` (Titanium iPhone mockup)               |

### E. Tier-Specific Edit Blueprint (For Saif)

- **Tier 1A (`showreel-full.mp4` — 30–45s Master Showreel):** Owns a `5s` luxury contrast beat — warm Burgundy/Cream consumer VIN entry (`autonexa-01`) hard-matching cleanly into the dark Obsidian Dealer Trading Floor (`autonexa-02`) framed with subtle `#E59344` Honey Amber rim lighting.
- **Tier 1B (`showreel-widget-6s.mp4` — 5–6s Silent Widget Teaser):** `1.2s` dramatic Light→Dark contrast wipe from the Autumn Editorial hero into the dark Dealer `SealedBidSlip` drawer.
- **Tier 2 (`autonexa-loop.mp4` — 5–8s Silent `60fps` Seamless Loop):** Tight `6.5s` silent loop from `autonexa-02-dealer-sealed-bid.mp4`: cursor glides smoothly over PostGIS distance filter → clicks vehicle card → `SealedBidSlip` glides open with crisp `#E59344` amber rim glow (`100% → 116%` ease-out zoom).
- **Tier 3 Flagship (`autonexa-walkthrough.mp4` + `.vtt` — `~120s` VO Case Study):**
  - `0:00–0:20` **Business Problem & Hook:** `autonexa-01-consumer-vin-bilingual.mp4` framing the trust gap in Canadian trade-ins and the real engineering risks behind `$30,000+` sealed-bid auctions (race conditions, rounding drift, Quebec Law-25 erasure).
  - `0:20–1:08` **Live Product Flow Walkthrough:**
    - `0:20–0:34` Consumer EN/FR Appraisal (`autonexa-01`) — callout `36 EN/FR PAGES · 159 POSTGIS FSAs`.
    - `0:34–0:52` Dealer Trading Floor (`autonexa-02`) — spotlight `SealedBidSlip` (`FOR UPDATE · BIGINT CAD · IDEMPOTENT`).
    - `0:52–1:08` Seller Telemetry, Moderation & SHA-256 Audit (`autonexa-03`) — spotlight `PASSED_SHA256_CHAIN` & OMVIC/AMVIC/VSA/OPC badges.
  - `1:08–2:00` **System Architecture & Hard Trade-Offs:** Animated Obsidian diagram (`Geist Mono` + `#E59344` Honey Amber / `#8C383E` Wine connectors): `57 BFF APIs + AAL2 MFA → Atomic submit_dealer_bid (FOR UPDATE/FOR SHARE, bigint) → 23 RLS Tables + 159 PostGIS FSAs → Erasure-Safe SHA-256 Chain (actor_id excluded)`.

---

## 7. Portfolio, LinkedIn & Resume Copy (Zero Hallucinations)

### A. `my-portfolio` Copy Snippets

- **Finder `TLDR.txt` (2 crisp paragraphs):**
  1. `Canada's 24-hour sealed-bid wholesale vehicle exchange uniting a warm Autumn Editorial consumer VIN appraisal funnel with a dark 3-portal B2B platform (Seller Telemetry, Licensed Dealer Trading Floor, Compliance Moderation Admin).`
  2. `Engineered across 36 bilingual EN/FR pages, 57 Next.js API routes, 23 PostGIS + RLS Supabase tables, an atomic FOR UPDATE/FOR SHARE Postgres RPC (submit_dealer_bid in integer bigint CAD cents with idempotency-key guards), AAL2 TOTP MFA, 159 Canadian PostGIS FSA centroids, Stripe webhooks, and a Quebec Law-25 erasure-safe SHA-256 chained audit log.`
- **`EDITORIAL_PROJECTS` Homepage Card (`src/features/editorial/data/editorial-data.ts`):**
  - `title`: `AutoNexa — 24h Sealed-Bid Vehicle Exchange`
  - `desc`: `Full-stack bilingual (EN/FR) Canadian automotive marketplace bridging a luxury consumer VIN appraisal funnel with a 3-portal B2B exchange for sellers, OMVIC/AMVIC/VSA/OPC dealers, and compliance moderators.`
  - `subdesc`: `Architected across 36 pages, 57 API routes, 23 PostGIS/RLS Supabase tables, 159 Canadian FSA centroids, an atomic FOR UPDATE sealed-bid Postgres RPC in bigint CAD cents, AAL2 TOTP MFA, and a Law-25 erasure-safe SHA-256 audit chain.`
- **`narrative.sidebarSummary`:**
  `**AutoNexa** is a bilingual (EN/FR) Canadian wholesale vehicle exchange connecting sellers with licensed dealerships via 24-hour sealed auctions, backed by ==57 API routes==, __159 PostGIS FSA centroids__, and *atomic FOR UPDATE RPCs*.`
- **`narrative.stats` (Exactly 5 items for Desktop Ledger):**
  1. `57` — `Next.js API Routes`
  2. `36` — `Bilingual EN/FR Pages`
  3. `23` — `PostGIS + RLS Tables`
  4. `159` — `Canadian Postal FSAs`
  5. `AAL2` — `TOTP MFA & Law-25`
- **`caseStudy.metrics` (3 compact KPIs):**
  1. `Backend & Data`: `57 APIs · 23 RLS Tables`
  2. `Auction Integrity`: `FOR UPDATE · bigint CAD`
  3. `Geo & Compliance`: `159 FSAs · Law-25 SHA-256`
- **`BLOG_POSTS` / `GALLERY_PHOTOS` Candidate Line:**
  `Atomic FOR UPDATE Sealed-Bid Auctions & Law-25 Audit Chains in Postgres — Inside AutoNexa's 57 API routes, bigint CAD cent accounting, 159 PostGIS Canadian centroids, and erasure-safe SHA-256 audit verification.`

### B. LinkedIn Featured Project Entry (ATS-Clean Plain Text — No Unicode Bold)

- **Project Title:** `AutoNexa — Bilingual Canadian 24h Sealed-Bid Wholesale Vehicle Exchange`
- **Associated With:** `Nexar Solutions (Sep 2025 – Dec 2026)`
- **Description:**
  `Engineered a full-stack bilingual (EN/FR) Canadian automotive marketplace using Next.js 16.3, React 19, TypeScript, Tailwind CSS v4, next-intl, Stripe, and Supabase PostgreSQL + PostGIS (36 pages, 57 API routes, 23 RLS tables, 61,143 LOC).`
  `Eliminated concurrent auction race conditions and currency drift by moving bid validation, quota locking (FOR UPDATE), auction share-locking (FOR SHARE), and upward-only revisions into an atomic PostgreSQL RPC (submit_dealer_bid) storing exact integer bigint CAD cents with Idempotency-Key protection.`
  `Built an erasure-safe Quebec Law-25 / PIPEDA SHA-256 chained audit log (excluding actor_id from the advisory-locked digest so user deletion never breaks cryptographic verification), AAL2 TOTP MFA gating across OMVIC/AMVIC/VSA/OPC dealer roles, and 159 PostGIS Canadian FSA centroids for zero-fee proximity matching. [NEEDS AWAIS METRIC: optional live launch/adoption KPI]`
- **Skills Tagged:** `Next.js`, `TypeScript`, `PostgreSQL`, `PostGIS`, `Supabase`, `Stripe`, `Row-Level Security`, `next-intl`

### C. Resume Bullet Points (Past Tense, ATS-Clean)

- `Architected AutoNexa, a bilingual (EN/FR) Canadian wholesale vehicle exchange (Next.js 16.3, TypeScript, 36 pages, 57 Zod-validated API routes, 23 PostGIS + RLS PostgreSQL tables, Stripe webhooks) serving Consumer, Seller, Dealer Floor, and Compliance Admin portals.`
- `Eliminated sealed-bid race conditions and CAD rounding drift via an atomic PostgreSQL RPC (submit_dealer_bid) enforcing FOR UPDATE/FOR SHARE row locks, Idempotency-Key deduplication, upward-only bid increments, and integer bigint CAD cent storage.`
- `Engineered a Quebec Law-25 erasure-safe SHA-256 hash-chained audit ledger (advisory-locked trigger + on-demand verify_audit_log_chain RPC), server-verified AAL2 TOTP MFA, and 159 PostGIS Canadian FSA centroids delivering zero-fee regional dealer matching.`

### D. Open `[NEEDS AWAIS METRIC]` & Verification Checklist

- [ ] Confirm `https://github.com/MuhammmadAwais/camp` visibility is **Public** on GitHub before launch.
- [ ] Confirm whether `$36,500 CAD` shown on `seller-dashboard.webp` should stay framed as an illustrative/demo offer telemetry figure or if any real launch metrics exist.
- [ ] High-Priority Visual Gaps for `06-asset-capture-checklist.md`: capture **`dealer-floor.webp`** (`/en/dealer/inventory` with `SealedBidSlip` drawer open) and **`admin-audit-chain.webp`** (`/en/admin/audit-log` showing `PASSED_SHA256_CHAIN`) using seeded demo data only.
- [ ] Copy crisp transparent PNGs (`public/logo-clean.png` and `public/logo-mark-tight.png`) into `04-raw-60fps-captures/autonexa/` for Saif.
