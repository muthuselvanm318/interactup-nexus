# InteractUp Digital Experience 2.0

**InteractUp — Where Potential Meets Opportunity.**

A full-stack, multi-route Next.js replacement website for **InteractUp** ([interactup.in](https://www.interactup.in/)), built for the **InteractUp NEXUS National Hackathon**.

---

## 1. Project Overview

InteractUp is a national youth-development, public-speaking, leadership, live-project, and entrepreneurship ecosystem connecting students across all academic streams, working professionals, colleges, corporate partners, and early-stage founders.

This Digital Experience 2.0 platform replaces the legacy single-page hash dashboard with a modern, editorial, multi-route architecture featuring:

- **Editorial Homepage (`/`)**: Asymmetric hero with interactive Community & Opportunity Constellation (`HeroNetwork`), animated impact counters with explicit verification status, 14-initiative ecosystem explorer, featured opportunities, interactive 6-track Live Projects explorer, 4 audience pathways, verified community archive, and final CTA.
- **About InteractUp (`/about`)**: Story, Mission, Vision, core beliefs, differentiators, and an explicit verification registry separating confirmed brand facts from records awaiting organizational approval.
- **Ecosystem Directory (`/ecosystem` & `/ecosystem/[slug]`)**: Searchable, filterable directory across all 14 specialized ecosystems with dedicated detail pages.
- **Opportunity Explorer (`/opportunities`)**: Category filtering (`Competitions`, `Internships`, `Live Projects`, `Workshops`, `Debates`, `Networking`, `Entrepreneurship`), instant keyword search, accessible modal details, automatic exclusion of expired listings, and transparent `Verified Pathway` vs. `Demonstration Sample` labeling.
- **Find Your Circle (`/find-your-circle`)**: 3-step no-login interactive matcher using deterministic scoring rules to recommend best-fit initiatives with transparent reasons and next steps.
- **30-Second Speaker Booth (`/speaker-booth`)**: Browser-only impromptu speaking practice studio using Web Audio `AnalyserNode` live waveform visualization, `MediaRecorder` local playback (never uploaded), `SpeechRecognition` live transcript with manual fallback, WPM estimation, and filler-word cues.
- **AI LinkedIn Portfolio Builder (`/linkedin-builder`)**: Achievement-to-LinkedIn-post studio backed by `/api/linkedin-post` (uses OpenAI server-side when `OPENAI_API_KEY` is configured; falls back cleanly to a local template copywriter engine).
- **Achievement Streak Simulator (`/streak-simulator`)**: Interactive demonstration of InteractUp's pause-on-loss progression ladder (`Newcomer` → `Leader`) clearly marked as a demo.
- **Audience & Partnership Pathways**: `/students`, `/colleges`, `/partners`, `/community`, `/innovation`, `/contact`, `/privacy`, and `/terms`.

---

## 2. Technology Stack

- **Framework**: Next.js 16.5.1 (App Router, Turbopack, Cache Components, React 19)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/turbopack`) + custom CSS tokens
- **Motion & Icons**: Framer Motion (`MotionConfig reducedMotion="user"`), Lucide React
- **Forms & Validation**: React Hook Form, Zod, `@hookform/resolvers`
- **Database Connectivity (Dual Adapter)**: Unified server adapter ([src/lib/db.ts](src/lib/db.ts)) supporting both **MySQL / MySQL Workbench** (`mysql2`, schema in [database/mysql_schema.sql](database/mysql_schema.sql)) and **Supabase PostgreSQL** (`@supabase/supabase-js`, schema in [supabase/schema.sql](supabase/schema.sql))
- **AI Integration**: OpenAI Node SDK (`openai`) server-side inside `src/app/api/linkedin-post/route.ts` with instant preset & local template fallback
- **API Endpoints**: `/api/enquiries`, `/api/startup-ideas`, `/api/linkedin-post`, `/api/opportunities`, `/api/health`

---

## 3. Installation

```bash
npm install
```

---

## 4. Local Development

```bash
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run verification checks:

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## 5. Environment Variables

See `.env.example`:

| Variable | Required | Scope | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Public | Canonical URL used for SEO metadata, `sitemap.xml`, and `robots.txt` (defaults to `https://www.interactup.in`) |
| `MYSQL_URL` or `MYSQL_HOST` / `MYSQL_USER` / `MYSQL_PASSWORD` / `MYSQL_DATABASE` | For MySQL | Server-only | Connects `src/lib/db.ts` to MySQL 8.0+ / MySQL Workbench (`MYSQL_SSL=true` for cloud TLS) |
| `NEXT_PUBLIC_SUPABASE_URL` | For Supabase | Public/Server | Supabase project URL (used when MySQL vars are unset) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For Supabase | Public/Server | Supabase anon key (fallback if service role key is omitted) |
| `SUPABASE_SERVICE_ROLE_KEY` | Recommended for Supabase | Server-only | Preferred server-side key for inserting into RLS-protected tables |
| `OPENAI_API_KEY` | Optional | Server-only | Enables AI generation in `/api/linkedin-post`; falls back locally when unset |
| `OPENAI_MODEL` | Optional | Server-only | Model override for OpenAI post generation (defaults to `gpt-4o-mini`) |

---

## 6. Database Configuration (MySQL Workbench OR Supabase)

### Option A: MySQL / MySQL Workbench
1. Open **MySQL Workbench** and connect to your MySQL 8.0+ instance (use a cloud MySQL host like Railway, Aiven, or AWS RDS for public Vercel deployments).
2. Run `database/mysql_schema.sql` to create `interactup_nexus` (`enquiries`, `startup_ideas`, `opportunities`).
3. Set `MYSQL_URL` (or `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_SSL`) in `.env.local` or Vercel Environment Variables.

### Option B: Supabase PostgreSQL
1. Create a new Supabase project and execute `supabase/schema.sql` in the **SQL Editor**. This provisions `public.enquiries`, `public.startup_ideas`, and `public.opportunities` with Row-Level Security (RLS) enabled.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local` or Vercel Environment Variables.

**Honest Unconfigured Behavior**: When neither MySQL nor Supabase credentials are configured, `/api/enquiries` and `/api/startup-ideas` return HTTP `503` with `configured: false`, and the UI displays an honest notice with a pre-filled link to InteractUp's verified WhatsApp channel (`+91 83838 48516`) instead of showing a fake confirmation. You can inspect live database and AI readiness anytime at `GET /api/health`.

---

## 7. AI Integration

- Route: `POST /api/linkedin-post` (`src/app/api/linkedin-post/route.ts`)
- Input validated server-side with `linkedinPostSchema` (Zod).
- `OPENAI_API_KEY` stays strictly on the server—never exposed to browser bundles.
- When `OPENAI_API_KEY` is missing or unreachable, the endpoint returns a structured, tone-aware draft from `buildLocalFallbackPost` (`mode: "local-template"`).

---

## 8. Deployment (Vercel + Supabase)

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and optional `OPENAI_API_KEY` in Vercel Project Settings → Environment Variables.
4. Vercel detects Next.js automatically (`npm run build` / `.next`).
5. Verify `/`, `/ecosystem`, `/opportunities`, `/contact`, `/sitemap.xml`, and `/robots.txt` on the live domain.

---

## 9. Key Design Decisions

1. **Multi-Route Architecture Over Single-Page Hash Lock**: Replaced the legacy `overflow: hidden` dashboard shell with semantic App Router routes (`/ecosystem/[slug]`, `/opportunities`, `/colleges`, `/partners`, etc.) for SEO, deep linking, and mobile usability.
2. **Authentic Brand Assets & Zero Fabricated Claims**: Preserved InteractUp's official logo and authentic InspireTalk / Debate / Initiative photography from `interactup.in`, while explicitly distinguishing `interactup.in` claims (6,000+ members, 45+ campuses) and demonstration samples from independently audited statistics.
3. **Browser-Private Audio & Honest Form Fallbacks**: Kept Speaker Booth microphone recordings strictly in-browser and built explicit HTTP 503 fallback routing rather than silent or fake form success states.
4. **Accessibility & Reduced Motion**: Implemented skip links, native `<dialog>` modals, `:focus-visible` contrast rings, explicit `<label>`/`aria-describedby` form errors, and `MotionConfig reducedMotion="user"`.
