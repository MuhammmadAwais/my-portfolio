# Portfolio Content & Brand Intake Brief (`PORTFOLIO-CONTENT-BRIEF.md`)

**Owner:** Muhammad Awais Latif
**Target Codebase:** `c:\Users\Prime\OneDrive\Documents\Office\my-portfolio`
**Purpose:** Everything I need from you (**excluding tech-stack lists, which I already extract directly from your repositories**) to replace every single demo placeholder across **macOS Desktop**, **Mobile iOS**, **3D Editorial Mode**, **Case Studies (`/projects/[slug]`)**, **Terminal (`@awais %`)**, **"Ask Awais AI" Spotlight**, and **SEO / OG / `/llms.txt`**.

---

## Quickest Way to Reply to This Brief

You **do not** need to write polished marketing essays yourself. Simply send me:

1. **Your current `Resume.pdf`** (both for parsing your history AND to host as the downloadable `/assets/resume.pdf` inside macOS `Resume.pdf` Preview & Editorial links).
2. **Your LinkedIn Profile Export** (PDF or copy-paste of Headline, About, Experience, Education, Certifications, and any Recommendations).
3. **Short bullet answers (even rough voice-note style!)** to the **8 Sections below** wherever your Resume/LinkedIn doesn't already cover them.

Once you share those, I will audit your positioning for your target audience, sharpen every headline and bullet into **Awwwards + Google-XYZ senior copy**, review it with you, and wire it across the entire app in one pass.

---

## 1. Positioning & Target Audience Strategy _(Crucial — Shapes Every Headline)_

Tell me how you want to balance your two audiences right now:

1. **Primary Goal (next 3–6 months):**
   - [ ] Global Remote Full-Time Role (e.g., Senior Frontend Engineer / Design Engineer / Full-Stack AI Engineer — US, UK, EU, UAE, Canada?)
   - [ ] High-Ticket Freelance / Agency / Retainer Clients (Founders, SaaS startups, creative agencies?)
   - [ ] Equal 50/50 split between Full-Time Remote Roles & Direct Client Founders?
2. **Preferred Official Title** _(currently `"Senior Frontend Engineer & Full-Stack AI-Assisted Web Developer"`)_:
   - Do you want `"Design Engineer & Full-Stack AI Developer"`, `"Senior Frontend & Full-Stack Engineer"`, `"Full-Stack & Creative Frontend Engineer"`, or keep the current title?
3. **Years of Commercial / Building Experience** _(for hero stats, `llms.txt`, and AI assistant answers)_:
   - Total years coding & shipping + total production apps/websites shipped?
4. **Location & Availability Line:**
   - City + Country to display? _(Currently `"Pakistan (Remote Worldwide)"` / `"Lahore, Pakistan · PKT (UTC+5)"`)_
   - Exact availability badge text? _(e.g., `"Available for Global Remote Roles & Select Q1 Builds"`)_

---

## 2. Brand Assets, Domain & Contact Coordinates

1. **Final Production Domain** _(for canonical SEO URLs, `sitemap.xml`, OpenGraph cards, JSON-LD `Person` schema, and `Resend` custom sender)_:
   - e.g., `awaislatif.com` / `muhammadawais.dev` / other?
2. **Logos & Avatar / Portrait Photos:**
   - **Personal Wordmark Logo:** Already integrated from `public/assets/logos/black-theme-logo.svg` & `white-theme-logo.svg`. Confirm if final or if you also have a **square `1:1` favicon / monogram icon** (`apple-touch-icon.png` / `icon.svg`).
   - **Your Portrait / Headshot Photo(s):** Needed for:
     - macOS `About Me` window profile card (`src/config/portfolio-data.ts -> ABOUT_PROFILE.avatarImage`)
     - JSON-LD structured `Person` image & OpenGraph author card
     - Optional `Photos.app` gallery ("Workspace / Behind the Scenes")
3. **Verified Contact & Social Links** _(confirm exact URLs + handles; tell me which ones to hide if unused)_:
   - **Primary Business Email:** _(currently `awaisbusinessofficial@gmail.com`)_
   - **GitHub URL:** _(currently `https://github.com/MuhammmadAwais`)_
   - **LinkedIn URL:** `https://www.linkedin.com/in/...`
   - **X / Twitter URL:** _(include or remove?)_
   - **Instagram / Behance / Dribbble / YouTube / Discord / WhatsApp / Calendly booking link:** _(any you want in Editorial Footer & macOS Contact window?)_
   - **Phone Number in Editorial Footer:** Currently has a placeholder support block from the `nexar-dispatch` footer template—should we **remove phone numbers completely** and show **Email + Timezone (`UTC+5`) + Book a Call / Direct `/contact` link** instead? _(Recommended for developer portfolios.)_

---

## 3. Personal Story & Bio Copy _(Powers macOS `About Me`, Editorial Bento & `"Ask Awais AI"`)_

_(If your LinkedIn/Resume covers part of this, just add the personal color below)_

1. **The 1-Sentence Hook:** What makes you different from a generic React developer? _(e.g., bridging Apple/Awwwards-level motion & 3D UI craft with real multi-tenant full-stack & multimodal AI systems)._
2. **Your Origin / Passion Note (2–3 sentences):** Needed for Editorial Bento Card 4 (_"My Passion for Coding"_) and macOS `About Me`—how you got obsessed with building products, what kind of engineering problems excite you most, and how you work asynchronously with global teams.
3. **Education & Certifications / Hackathon Wins:**
   - University name, degree title, graduation year (or current year if enrolled).
   - Any notable **competitions / hackathons** (e.g., was **Zentris** built for a specific AI hackathon or competition? Winning/finalist/submission context adds huge credibility!).

---

## 4. Work Experience Framing _(Powers `Resume.pdf` Window + Editorial 3D Character Cards + LinkedIn Alignment)_

Right now Editorial Mode features **2 signature `MovingBorderCard` roles** driving your 3D character (`clapping` and `victory`), and `Resume.pdf` lists your full timeline:

1. **Nexar Solutions Role:**
   - Exact official job title(s) at **Nexar Solutions** (e.g., _Lead Frontend Developer_ / _Full-Stack Web Engineer_)?
   - Exact start date – end date (or `Present`)?
   - Which client builds in our folder were shipped under **Nexar Solutions** (`Integri AI`, `Ride With Pals`, `Lotessa`, `AutoNexa`, `DB10`, `Nexar Dispatch`, `NovaSmile`)?
   - Any real team/delivery numbers? _(e.g., led frontend across X client products, collaborated with Y designers/backend engineers, reduced turnaround time, etc.)_
2. **Freelance / Independent Product Engineering Role:**
   - Date range (e.g., `2023 – Present`)?
   - Key independent clients or self-directed products (`Zentris`, `SAIF°` for Muhammad Saif Latif, etc.)?
3. **Any Additional Past Roles / Internships** you want included in `Resume.pdf` (even if Editorial Mode highlights only the top 2)?

---

## 5. Projects Metadata & Business Context _(Non-Code Facts Only)_

_(I am already extracting the architecture, tech stack, and code metrics directly from your 12 local repos! I only need these non-repo business facts from you:)_

1. **Confirm Your Temporary Top 5 Showcase Selection** _(from my audit in `CASE-STUDY-AND-ASSET-STRATEGY.md`)_:
   - Proposed Top 5: **1. `Zentris`** · **2. `AutoNexa`** · **3. `Integri AI`** · **4. `Ride With Pals`** · **5. `Lotessa`** _(+ `DB10` & `Nexar Dispatch` in Finder Archive / Creative Showcase)_.
   - Are any of these under NDA where we must hide the live URL or GitHub repo link (e.g., `"Private Client Repo — Architecture Walkthrough Available"` button instead of public GitHub)?
2. **Exact Live Production URLs** for each showcased project _(e.g. should `AutoNexa`, `Integri`, `Lotessa`, `Ride With Pals`, `Zentris` link to custom client domains like `integri.app` / `lotessa.app` / `nexardispatch.com` or your Vercel deployments?)_.
3. **Your Exact Role & Ownership % on Each Project:**
   - e.g., _"100% solo full-stack + UI"_ on `Zentris` vs. _"Lead Frontend Engineer (built 100% of Next.js web app & motion, integrated with Python/Node backend team)"_ on `Integri` / `Ride With Pals`? _(Being precise and honest here makes you sound 10x more senior in interviews!)_
4. **Any Real Business / Launch Outcomes** _(optional—even 1 fact helps Google-XYZ bullets shine)_:
   - e.g., active clubs/riders on `Ride With Pals`, competition placement on `Zentris`, enterprise launch on `Integri`, UK launch on `Lotessa`, carrier leads on `Nexar Dispatch`?

---

## 6. Client & Colleague Testimonials _(Powers Editorial 3D Open-Envelope Vertical Marquee — `6` Cards)_

Right now `EDITORIAL_CLIENT_REVIEWS` has 6 placeholder reviews (still mentioning `"Adrian"` in 4 of them!). We need **6 clean review cards** (3 in Column 1 scrolling up, 3 in Column 2 scrolling down):

- Do you have real quotes from **Nexar Solutions leadership / PMs**, **freelance clients**, **Saif Latif** (`saiflatif.me`), or **hackathon teammates/mentors**?
- For each real testimonial you have, share:
  1. **Reviewer Name**
  2. **Role & Company** _(e.g., `"Founder, Nexar Solutions"` / `"Creative Director, SAIF°"` / `"Product Lead, ..."`)_
  3. **Quote (2–3 sentences)** _(or rough notes on what they praised—I can polish the phrasing for your approval)_
  4. **Headshot photo** _(or we use clean monochrome verified-initial avatars so zero fake stock faces appear!)_
- _(If you only have 2–3 real client quotes right now, tell me and we can either loop 3 authentic verified quotes per column or include colleague/engineering-lead endorsements—never fake stock names.)_

---

## 7. Video Assets, Safari Writing & Photos Gallery

1. **Showreel & Walkthrough Videos (with Saif — Cloudinary Free `$0` Pipeline):**
   - **40s Desktop/Mobile Showreel Widget** (`SHOWREEL_CONFIG`): Will Saif cut a 30–45s montage of `Zentris`, `AutoNexa`, `Integri AI`, `Ride With Pals`, `Lotessa`, and `DB10`? _(Once uploaded to Cloudinary, just send me the Cloudinary URLs!)_
   - **Editorial 3D Monitor Loops (`project1.mp4`..`project5.mp4`) & Case Study Walkthroughs:** Short `8–15s` muted screen-recording loops of each of your Top 5 projects so the 3D `DemoComputer` screen in `/editorial` plays your **real** apps instead of `Podcastr`/`LiveDoc`!
2. **macOS `Safari.app` ("Articles / Engineering Notes" — 3 Cards):**
   - Right now `BLOG_POSTS` has 3 placeholder engineering articles linking to case studies. Would you like me to:
     - **(Option A — Zero Extra Work, High Impact):** Turn those 3 Safari slots into **3 Flagship Engineering Deep-Dives** (_e.g., "Architecting Zentris: Real-Time Voice + Deterministic Whiteboard Synthesis"_, _"Dual-Theme Marketplace Systems in AutoNexa"_, _"4-Model Concurrent LLM Streaming in Integri AI"_) that route directly to your real `/projects/[slug]` case studies?
     - **(Option B):** Link to real Medium / Dev.to / LinkedIn engineering posts you've published?
3. **macOS `Photos.app` ("Gallery" — 4 to 8 Visual Highlights):**
   - Right now `GALLERY_PHOTOS` has 4 demo images across `Library`, `Highlights`, `Workspace`, and `Favorites`. Should we curate:
     - Your **best UI & 3D architectural shots** from `Zentris`, `AutoNexa`, `Integri`, `DB10`, `Lotessa` + **1–2 real desk/workspace or portrait shots** of you?
4. **Editorial FAQ (`5` Accordion Questions):**
   - Currently covers _Tech Stack_, _End-to-End vs Frontend-Only_, _Remote Timezone Overlap (`UTC+5`)_, _95+ Lighthouse Performance with 3D/Motion_, and _How to Start a Project_. Let me know if you want to add pricing/engagement-model or full-time notice-period FAQs!

---

## 8. `"Ask Awais AI"` Guardrails _(Spotlight `Cmd+K` Gemini Assistant)_

Is there anything specific you **want** `"Ask Awais AI"` to know (e.g., preferred notice period, work authorization/contract setup via Deel/Wise, favorite stack, current `Zoom` & `Uber` system-design builds in progress) — or anything you **never** want it to disclose (e.g., specific salary numbers or private client names)?
