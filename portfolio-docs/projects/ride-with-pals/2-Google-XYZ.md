# Ride With Pals — Google XYZ Impact Metrics (100% Code-Verified)

> Formula: **Accomplished [X] as measured by [Y], by engineering [Z].**

## Top 3 Hero Telemetry Cards (`CaseStudyReader`)

1. **`156 Routes · 17 i18n`** (`Dual-App SaaS`) — 302 TypeScript modules and 158 RTK Query endpoints spanning Athlete, Club Owner, and Platform Admin portals.
2. **`0-Dep GPX 1.1`** (`Haversine + Geo`) — Native `DOMParser` XML route/elevation engine paired with a 7-stage Google/OSM Nominatim geocoding waterfall.
3. **`-70% CMS Size`** (`RBAC & Billing`) — 5-flag per-member club RBAC, HTTP `402` auto-recovery, Stripe Connect Express, and code-split `.docx` Markdown serialization.

## Resume & LinkedIn Senior Engineering Bullets (Google XYZ)

- **Dual-Application Multi-Tenant Endurance SaaS:** Architected **302 TypeScript modules across 156 routes and 17 Lingui locales** (`Ride-WP` athlete/club platform + `Ride-WP-Admin` governance console), integrating **158 RTK Query endpoints**, Firebase OAuth, Stripe Connect Express payouts, Strava OAuth leaderboards, and `8s` ACK-queued Socket.IO ride rooms.
- **Zero-Dependency GPX 1.1 & 7-Stage Geospatial Pipeline:** Eliminated third-party GPX parser bundle overhead across regional club and activity maps, by engineering a browser-native `DOMParser` XML & Haversine distance/elevation-gain calculator (`RideJoining.tsx`) backed by a 7-stage Google Maps + OSM Nominatim geocoding and deterministic jitter waterfall (`clubGeocoding.ts`).
- **Granular Tenant RBAC, `402` Session Recovery & `-70%` CMS Serialization:** Protected **31 Club Management routes** against cross-account tenant leakage and billing deadlocks via user-scoped active-club validation, 5 per-member permission toggles (`<PermissionGate>`), and transparent HTTP `402 x-subscription-key` retry interceptors—while shrinking Admin CMS storage payloads by **~70%** via code-split `mammoth` `.docx`-to-Markdown serialization.
