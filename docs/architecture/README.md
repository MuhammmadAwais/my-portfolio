# Portfolio Architecture Decision Pack

> **Owner:** Muhammad Awais Latif — Senior Frontend Engineer & Full-Stack AI-Assisted Web Developer  
> **Status:** Accepted & Active · **Date:** 2026-12-03  
> **Core Constraint:** Next.js 16 (App Router) + Vercel + Supabase (`srkeqfibxaalkruubwlq`), **$0/month free-tier infrastructure**, and **95–100 Lighthouse** scores across Performance, Accessibility, Best Practices, and SEO.

## Documents in This Pack

| #   | Document                                                                     | Purpose                                                                                                                                              |
| :-- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| —   | [MASTER-ARCHITECTURE.md](./MASTER-ARCHITECTURE.md)                           | **Start here.** Finalized system topology, route map, code-splitting budget, Supabase schema, email/AI/video adapters, security, and SEO/AIO design. |
| 01  | [01-navigation-and-3d-scenarios.md](./01-navigation-and-3d-scenarios.md)     | Evaluates 3 frontend experience architectures: Direct-to-OS + Dual Routes _(Chosen)_, 3D Hardware Scroll-Intro, and Pure Single-Page OS.             |
| 02  | [02-backend-media-email-scenarios.md](./02-backend-media-email-scenarios.md) | Evaluates 3 backend, CMS, $0 video CDN, custom-domain email, AI, and analytics architectures.                                                        |

## Scoring Matrix Summary

| Criterion                                       |  Weight  | Scenario A: Hybrid Dual-Route + Code-Split 3D/GSAP + Git-MDX/Supabase _(Chosen)_ | Scenario B: 3D Scroll-Intro + Full Supabase CMS | Scenario C: Pure SPA OS + Static Only |
| :---------------------------------------------- | :------: | :------------------------------------------------------------------------------: | :---------------------------------------------: | :-----------------------------------: |
| **Recruiter Speed & UX (`<1s` LCP)**            |   20%    |                                    **10/10**                                     |                      6/10                       |                 8/10                  |
| **Awwwards Craft (Video, 3D, Scroll, Springs)** |   20%    |                                    **10/10**                                     |                      9/10                       |                 6/10                  |
| **Lighthouse Performance (`95–100`)**           |   15%    |                                    **9.5/10**                                    |                      6/10                       |                 9/10                  |
| **SEO & AIO Crawlability (`/llms.txt`, URLs)**  |   15%    |                                    **10/10**                                     |                      8/10                       |                 4/10                  |
| **$0/Month Free-Tier Sustainability**           |   15%    |                                    **10/10**                                     |                      7/10                       |                 10/10                 |
| **Full-Stack & AI Engineering Proof**           |   15%    |                                    **9.5/10**                                    |                      10/10                      |                 4/10                  |
| **Weighted Total**                              | **100%** |                                  **9.85 / 10**                                   |                  **7.55 / 10**                  |             **6.85 / 10**             |
