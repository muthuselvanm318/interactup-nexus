# InteractUp Digital Experience 2.0 — Project Documentation

## 1. Original Website Analysis (`https://www.interactup.in/`)

A thorough inspection of `https://www.interactup.in/` revealed a rich, authentic youth-development ecosystem paired with significant structural and UX bottlenecks:

- **Existing Strengths Preserved**:
  - Authentic brand identity (`logo.png`), InspireTalk executive speaker posters (Bain & Company VP, Paytm VP, Volvo India HR Lead, Agam Agarwal, Rajeev Tiwari, Darpan Vashishtha, CA/CFA practitioners), Battle of Nations & Turncoat debate formats, and Bangalore offline mixer assets.
  - 13+ distinct initiatives (Connect Circle, Mrs. Shweta Shukla's 4-person Fluency batches, Mind Nutrients, Live Projects, Blueprint Syndicate, Startup Group, Theatre Collective, LinkedIn Personal Branding, InteractUp Professionals, InteractUp Social, InteractUp International).
  - Verified communication channels: WhatsApp Community, direct WhatsApp (`+91 83838 48516`), LinkedIn, Instagram, and initiative-specific Google Forms.
- **Problem Identification**:
  1. **Single-Page Dashboard Lock**: The legacy site locked `html`/`body` to `height: 100vh; overflow: hidden` behind a collapsible left sidebar, obscuring public discovery and limiting SEO crawlability per initiative.
  2. **Monolithic Assets & Slow Initial Paint**: A 239 KB HTML document, 202 KB stylesheet, and 370+ KB `app.js` bundled public content together with internal admin/demerit consoles behind a full-screen intro loader overlay.
  3. **Fragmented External Forms**: College, corporate, and startup enquiries relied on disconnected external links without structured in-site validation or tailored pathways.
  4. **Verification Ambiguity**: Public reach figures and demo mechanics needed clearer distinction from verified records.

## 2. Design Concept & Visual Identity

- **Concept**: *"INTERACTUP — WHERE POTENTIAL MEETS OPPORTUNITY."*
- **Color System**:
  - Midnight Navy (`#0B1020`) & Deep Indigo (`#171A38`) for authoritative editorial sections.
  - Electric Violet (`#7957FF`) & Bright Cyan (`#39D5FF`) for focal interactions and hierarchy.
  - Soft White (`#F7F8FC`) & Ink Slate (`#10152B`) for breathable, high-contrast reading surfaces.
- **Typography**: `Plus Jakarta Sans` (display headings), `Inter` (UI and long-form reading), and `JetBrains Mono` (metrics, telemetry, and verification badges).
- **Alternating Light/Dark Cadence**: Avoids monotonous glassmorphism grids by alternating dark editorial storytelling bands with crisp architectural light surfaces.

## 3. Information Architecture

- `/` — Editorial Homepage (Hero Constellation, Impact Claims, 14 Ecosystems, Featured Opportunities, Interactive Live Projects, 4 Audience Pathways, Signature Labs, Community Stories, Final CTA)
- `/about` — Story, Mission, Vision, Beliefs, Differentiators, and Verification Registry
- `/ecosystem` & `/ecosystem/[slug]` — Filterable directory + dedicated pages for all 14 initiatives
- `/opportunities` — Filterable Opportunity Explorer with modal details & expiry filtering
- `/find-your-circle` — 3-step deterministic matching questionnaire (no account required)
- `/speaker-booth` — Interactive 30-second public-speaking practice booth
- `/linkedin-builder` — AI & template-backed LinkedIn portfolio generator
- `/streak-simulator` — Pause-on-loss progression ladder demonstration
- `/students`, `/colleges`, `/partners`, `/community`, `/innovation`, `/contact`, `/privacy`, `/terms`

## 4. Technical Architecture

- **Next.js 16 App Router (TypeScript)**: Server Components by default, static prerendering (`generateStaticParams` on `/ecosystem/[slug]`), and dynamic API route handlers (`/api/enquiries`, `/api/startup-ideas`, `/api/linkedin-post`, `/api/opportunities`, `/api/health`).
- **Unified Dual-Database Layer (`src/lib/db.ts`)**: Connects seamlessly to **MySQL 8.0+ (`mysql2`)** using `database/mysql_schema.sql` (for MySQL Workbench / cloud MySQL) OR **Supabase PostgreSQL** (`@supabase/supabase-js`) using `supabase/schema.sql` with RLS policies.
- **Validation & Security**: Shared Zod schemas (`src/lib/validations.ts`) enforce both client-side React Hook Form checks and server-side validation, paired with honeypot spam checks.
- **Graceful Degradation**:
  - Enquiries and Startup Ideas fail honestly with HTTP `503` and direct pre-filled WhatsApp fallback if neither MySQL nor Supabase is configured.
  - AI LinkedIn Portfolio Studio (`/linkedin-builder`) checks `/api/health`, provides 4 one-click scenario presets, length & hook controls, and seamlessly falls back to a tone-aware local copywriter engine if `OPENAI_API_KEY` is absent.
  - Speaker Booth supports manual transcript input when browser SpeechRecognition is unavailable.

## 5. Accessibility, Performance & Testing

- **Accessibility**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip-to-content link, native `<dialog>` modals, `:focus-visible` high-contrast outlines, `aria-live` status updates, explicit `<label>`/`aria-describedby` bindings, and `MotionConfig reducedMotion="user"`.
- **QA Verification & Walkthrough Deliverable**:
  - `npx tsc --noEmit` passed with 0 errors.
  - `npm run lint` passed with 0 errors and 0 warnings.
  - `npm run build` generated all 41 static/dynamic App Router paths cleanly.
  - Headless Chrome CDP audit verified `0` console exceptions, `0` broken images, and `0` horizontal overflow across 13 core routes at both `1440×900` (Desktop) and `390×844` (Mobile).
  - API endpoint tests confirmed Zod 400 validation, LinkedIn generation (200), `/api/health`, `/api/opportunities`, and honest unconfigured fallback (503).
  - Recorded 59-second H.264 walkthrough video at `docs/InteractUp_Walkthrough.mp4` covering all required routes and responsive mobile views.
