# AutoNexa — Google XYZ Impact Metrics (100% Code-Verified)

> Formula: **Accomplished [X] as measured by [Y], by engineering [Z].**

## Top 3 Hero Telemetry Cards (`CaseStudyReader`)

1. **`57 APIs · 23 Tbls`** (`Regulated Exchange`) — Default-deny RLS, `bigint` CAD cents, and 3 bilingual (`EN`/`FR`) Seller, Dealer, and Admin portals.
2. **`Atomic RPC`** (`Sealed-Bid Engine`) — Prevented race-condition double bids and reserve leakage via `FOR UPDATE` row locking and DB unseal gates.
3. **`SHA-256 Chain`** (`Law 25 Audit Log`) — Advisory-locked immutable audit ledger engineered to survive statutory PIPEDA user erasure without hash breakage.

## Resume & LinkedIn Senior Engineering Bullets (Google XYZ)

- **Concurrency-Safe Sealed-Bid Wholesale Engine:** Eliminated double-bidding race conditions, subscription quota overruns, and premature bid/reserve leakage across **57 API endpoints and 23 RLS-protected PostgreSQL tables**, by encapsulating upward-only blind bidding in an atomic Postgres RPC (`submit_dealer_bid`) with `FOR UPDATE`/`FOR SHARE` row locks, dealership-scoped idempotency keys, and `pg_cron` 1-minute unsealing sweeps.
- **Erasure-Resilient Cryptographic Audit & Financial Precision:** Guaranteed zero floating-point rounding drift and tamper-evident regulatory compliance (PIPEDA / Quebec Law 25) across all auction, Stripe v23 webhook, and hoist-dispute workflows, by enforcing `bigint` integer CAD cents and a `pg_advisory_xact_lock`-serialized SHA-256 `audit_logs` hash chain resilient to `ON DELETE SET NULL` user erasure.
- **Bilingual 3-Portal RBAC, AAL2 MFA & PostGIS Geo-Dispatch:** Shipped **36 localized (`EN`/`FR`) Next.js 16 pages** spanning Seller Telemetry, Dealer Trading Floor (3 seat roles), and Admin Moderation Queue, combining edge JWT `getClaims()` verification, AAL2 TOTP MFA, Upstash Redis sliding-window rate limiting, **115 PostGIS Canadian FSA centroids (`ST_DWithin`)**, and Supabase Realtime CDC wired to TanStack Query v5.
