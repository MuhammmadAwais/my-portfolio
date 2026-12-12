# Profile Positioning, Copy Decisions & Claims Audit

**Sources:** `Resume (1).pdf`, LinkedIn `Profile.csv` + 5 screenshots, your answers, and a code audit of your repos.
**Status:** Placeholder-but-real copy is now wired into the app (commit message: "feat(profile): ..."). You said you'll review everything manually, so this file lists the choices I made and what I need you to confirm.

---

## 1. Positioning I chose (and why)

**Title shown across the site:** `Lead Frontend Engineer & Emerging Full-Stack Developer`

- It matches your LinkedIn headline and resume (consistent for recruiters who cross-check).
- "Emerging" is deliberate and honest: your repos show real Supabase, Firebase, Redux, WebSocket and Web Worker work, but Node/Express/MongoDB is still being learned. Senior interviewers respect a clear growth story far more than an overclaimed "Full-Stack Engineer" they can disprove in 10 minutes.
- Drop "Emerging" the day you ship one backend-owned project (for example your Express + MongoDB course build, deployed on a VPS).

**One-line hook used in the hero/about:** "Award-caliber web experiences that load fast and convert."

**Audience split (your answers):** Pakistani software houses (full-time) + international remote roles/clients. Copy therefore leads with team leadership (35% fewer regression bugs, code-review standards, mentoring) and conversion/performance outcomes, not just visuals.

**Name:** The site now says **Awais Latif** (matches resume, LinkedIn and your logo). Legal name "Muhammad Awais Latif" can still go in the legal pages if you prefer. Tell me if you want it back.

---

## 2. What is now live in the code

- `SITE_CONFIG`, `ABOUT_PROFILE`, `RESUME_DATA` (title, bio, Nexar + Freelance experience, Punjab Group of Colleges education), Editorial About/Hero/FAQ/Experience cards, Footer (LinkedIn, Instagram, WhatsApp; X/Twitter removed because you have no account), macOS Contact window and iOS Contact view (X replaced by Instagram).
- `public/assets/resume.pdf` is your current resume copied in (opens from the macOS `Resume.pdf` window). **It still shows the placeholder `www.portfolio.dev` and the old Next.js 15 skills line, so replace it with your updated version when ready.**
- Domain stays a placeholder (`NEXT_PUBLIC_SITE_URL`) until you register one.

---

## 3. Claims audit: things on your resume/LinkedIn that my code audit did NOT confirm

I audited the real repos. These claims will be probed in interviews, so please verify or reword them. I did **not** put the starred items into the site copy.

| Claim (LinkedIn/Resume)                                  | What the code shows                                                                                                                               | Recommendation                                                                                                   |
| :------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------- |
| Integri: "custom **WebRTC** real-time voice interface" * | Voice uses a native `WebSocket` streaming 16kHz PCM with VAD (`VoiceWebSocketService.ts`). No WebRTC found.                                       | Reword to "real-time bidirectional voice over WebSockets (16kHz PCM + VAD)".                                     |
| DB10: "4-locale i18n (EN/NL/IT/FR)" *                    | `LANG_OPTIONS` is `EN, IT, FR` (no NL) and only toggles local state. No translation dictionary exists.                                            | Either build real i18n or say "language-switcher UI". Do not claim a shipped i18n system.                        |
| Integri: "87% main-thread blocking reduction" *          | Worker offload is real (`repoPackerWorker.ts`), but no benchmark in the repo.                                                                     | Keep only if you have a DevTools trace; otherwise say "offloaded ZIP extraction to a Web Worker".                |
| Integri: "100,000+ cross-platform downloads" *           | Not verifiable from the web repo.                                                                                                                 | Fine if it is the whole product (you built the web client). Say "web client for a product with 100k+ downloads". |
| Integri: "6-slice Redux"                                 | Code has **7** slices.                                                                                                                            | Say 7.                                                                                                           |
| Lotessa/Resume: "replaced $30k/yr Hotjar/Amplitude" *    | Telemetry pipeline is real. The $ figure is an estimate. Also `AdminLogin` uses a client-side `localStorage` credential check, not Supabase Auth. | Phrase as "estimated". Fix admin auth before showing the admin dashboard publicly; reviewers will find it.       |
| Mojito: "40% estimated increase in session duration" *   | No analytics in any repo I could audit; Mojito repo was not in the folder set.                                                                    | Remove or label it "estimated"; the resume already hedges it.                                                    |
| Resume skill "Next.js 15"                                | Your repos use Next.js 16.                                                                                                                        | Update to 16.                                                                                                    |
| Nexar start date                                         | Resume: Sep 2025. LinkedIn: Aug 2025.                                                                                                             | Pick one; I used Sep 2025.                                                                                       |
| Freelance start                                          | Resume: 2024. LinkedIn: Feb 2024.                                                                                                                 | Used Feb 2024.                                                                                                   |

**Strengths I could verify and recommend leading with:** Integri's 6-lane WebSocket fan-out, Web Worker repo packer, dual-token auth; Lotessa's zero-cookie telemetry; DB10's Lenis-in-GSAP-ticker sync. These are real and impressive.

---

## 4. Project lineup note (resume vs showcase)

Your resume features Integri, DB10, Lotessa and Mojito. My showcase picks add **Zentris, AutoNexa, Ride With Pals**, which are stronger on system design (your stated goal) but are not on your resume or LinkedIn yet. Add them there so recruiters see the same story. I advise keeping **Mojito** off the flagship slots (tutorial-looking template remnants), though it can stay on your resume.

---

## 5. Still need from you

1. Final display name: `Awais Latif` or `Muhammad Awais Latif`?
2. Phone/WhatsApp: it is wired to a WhatsApp icon in the Editorial footer only (public numbers get spam). Keep, hide, or add to contact page?
3. Your portrait photo(s) for the About window and JSON-LD.
4. Real testimonials (otherwise I will replace the 6 fake "Adrian" reviews with 3 honest placeholders you approve).
5. Whether Zentris was built for a competition (the folder is named "Competitions Projects"): placement/context is a strong credibility line.
6. Nexar Solutions: confirm which client builds you led versus contributed to (so case-study "Role" lines are accurate).
