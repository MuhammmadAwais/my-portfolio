# AutoNexa — System Architecture & Technical Blueprint (100% Code-Verified)

**Repository:** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\camp`
**Live Deployment:** `https://camp-amber.vercel.app`
**Scale:** **36** localized (`en`/`fr`) pages · **57** API routes · **22** domain services · **23** RLS-protected Postgres + PostGIS tables · **8** Vitest suites

---

## 1. Executive Thesis

AutoNexa is a regulated three-sided Canadian 24-hour sealed-bid vehicle exchange (`Seller`, `OMVIC/AMVIC/VSA Dealer`, and `Compliance Admin`) engineered around database-enforced bid secrecy, atomic `FOR UPDATE` Postgres bidding RPCs, `bigint` integer CAD cents, AAL2 TOTP MFA, PostGIS distance dispatch across 115 Canadian postal centroids, and a tamper-evident SHA-256 chained audit ledger compliant with PIPEDA / Quebec Law 25 erasure.

## 2. Verified Tech Stack Matrix (`package.json`)

- **Core & Dual-Theme UI:** Next.js `16.3.5` (App Router + Turbopack), React `19.2.8`, TypeScript `5`, Tailwind CSS v4 (`Autumn Editorial` `#FFF8F2`/`#8C383E` consumer tokens + `Obsidian` `#0C0A09`/`#E59344` trading-floor tokens), `next-intl` `4.15.3` (`en`, `fr`), GSAP `3.15.0`
- **State, Forms & Validation:** TanStack Query `5.104.1` (21 domain hooks, `30s` `staleTime`), Zustand `5.0.15` (`useListingWizardStore` persistent 5-step intake), `react-hook-form` `7.89.0` + Zod `4.6.5`
- **Database, Spatial, Cron & Security:** Supabase PostgreSQL (`@supabase/supabase-js` `2.119.2`, `@supabase/ssr` `0.12.7`), **PostGIS** (`geography(Point, 4326)`), **`pg_cron`** (`* * * * *`), **`pgcrypto`**, **Supabase Realtime** CDC, Upstash Redis sliding-window rate limiter (8 policies)
- **Payments, Media & Testing:** Stripe `23.2.0` (idempotent webhook ledger), S3 SigV4 / Supabase presigned uploads + `browser-image-compression` `2.0.2`, Vitest `3.2.7` (`rls-sealed-bids.test.ts`)

## 3. System Architecture & 3-Tier Data Flow

```mermaid
flowchart LR
  Seller["5-Step VIN + Hotspot Wizard"] --> Proxy["Edge JWT + AAL2 MFA + Redis Limit"]
  Dealer["PostGIS Dealer Floor (115 FSAs)"] --> Proxy
  Proxy --> RPC["Atomic submit_dealer_bid RPC (FOR UPDATE)"]
  RPC --> Cron["pg_cron Unseal + Realtime CDC"]
  RPC --> Audit["SHA-256 Chained Immutable Audit Log"]
```

### Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "portals"` · `label: "3 EN/FR Portals"` · `sublabel: "Seller · Dealer · Admin"`
- **Node 2 (`col: 0, row: 1`):** `id: "edge"` · `label: "Edge JWT & AAL2 MFA"` · `sublabel: "getClaims + Redis Limit"`
- **Node 3 (`col: 1, row: 0`):** `id: "rpc"` · `label: "Sealed-Bid RPC"` · `sublabel: "FOR UPDATE + Idempotency"`
- **Node 4 (`col: 1, row: 1`):** `id: "postgis"` · `label: "PostGIS + VIN Cache"` · `sublabel: "115 FSAs · 30d vPIC TTL"`
- **Node 5 (`col: 2, row: 0`):** `id: "cron"` · `label: "pg_cron & Realtime"` · `sublabel: "Auto-Unseal + Query CDC"`
- **Node 6 (`col: 2, row: 1`):** `id: "audit"` · `label: "SHA-256 Audit Chain"` · `sublabel: "Law 25 Erasure-Safe"`
- **Edges:** `portals -> edge ("Guard")`, `edge -> rpc ("Lock & Bid")`, `postgis -> rpc ("Geo-Filter")`, `rpc -> cron ("Broadcast")`, `rpc -> audit ("Hash-Chain")`

## 4. Deep-Dive Engineering Subsystems (Verified Source Paths)

1. **Concurrency-Safe Sealed-Bid Secrecy & Atomic `submit_dealer_bid` RPC** (`supabase/migrations/0004_rls_policies.sql`, `0005_rpc_functions.sql`, `0006_pg_cron_and_realtime.sql`, `lib/server/services/bidding.service.ts`, `hooks/useAuctionRealtime.ts`):
   - `bids` exposes zero client `INSERT/UPDATE/DELETE` RLS policies; `bids_sealed_select` hides competitor bids and `reserve_price_cents` (`NO_RESERVE` / `RESERVE_PENDING` only) until `listings.status` transitions to `UNSEALED`.
   - `submit_dealer_bid` checks dealership-scoped `idempotency_key`, excludes `DEALER_INSPECTOR` seats, locks `subscriptions` (`FOR UPDATE` for `monthly_bid_quota`), locks `listings` (`FOR SHARE` against `pg_cron`), and locks `bids` (`FOR UPDATE`) to enforce strictly upward-only `bigint` cent revisions.
2. **Layered Multi-Role RBAC, Seat Permissions & AAL2 TOTP MFA** (`proxy.ts`, `lib/supabase/proxy.ts`, `lib/server/auth.ts`):
   - Syncs `profiles.role` to `auth.users.app_metadata` via `trg_sync_profile_claims_to_auth` (never trusting client `user_metadata`), enforces 4 primary roles + 3 dealership seat roles (`ADMIN`, `BUYER`, `INSPECTOR`), and requires AAL2 TOTP MFA for `ADMIN` and `DEALER_ADMIN`.
3. **PIPEDA / Law 25 Erasure-Safe SHA-256 Chained Audit Ledger** (`0013_analytics_views_and_audit_hash.sql`):
   - `REVOKE UPDATE, DELETE, TRUNCATE` on `audit_logs` + `pg_advisory_xact_lock`-serialized `BEFORE INSERT` SHA-256 digest chaining deliberately excluding `actor_id` from the hash input so statutory `ON DELETE SET NULL` user erasure never breaks cryptographic chain verification.
4. **5-Step Vehicle Intake, ISO 3779 VIN Cache & PostGIS Dispatch** (`store/useListingWizardStore.ts`, `vin.adapter.ts`, `0011_postal_centroids_and_geo_rpc.sql`):
   - Local ISO 3779 check-digit validation + 30-day `vin_decode_cache` before NHTSA vPIC (`3s` cap), `0–100%` coordinate damage HUD hotspots, presigned S3 uploads, and `ST_DWithin` radius filtering across 115 Canadian postal FSA centroids.
