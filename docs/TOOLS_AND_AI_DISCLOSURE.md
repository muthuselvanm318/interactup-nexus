# Tools and AI Disclosure

Prepared for the **InteractUp NEXUS National Hackathon (Round 1 Submission)**.

## 1. Programming Languages
- **TypeScript 5** (primary application & API logic)
- **CSS3 / Tailwind CSS v4** (design tokens, fluid typography, responsive grid/flex architecture)
- **SQL (PostgreSQL)** (`supabase/schema.sql` schema and RLS policies)

## 2. Frameworks & Runtime
- **Next.js 16.5.1** (App Router, Turbopack, Server Components, Route Handlers, Metadata API)
- **React 19.3.1** & **React DOM 19.3.1**
- **Node.js 26.6.0** (build, tooling, verification scripts)

## 3. Libraries & Packages
- `framer-motion` — Accessible motion orchestration (`MotionConfig reducedMotion="user"`)
- `lucide-react` — Crisp UI iconography
- `react-hook-form` & `@hookform/resolvers` — Performant form state management
- `zod` — Shared client + server schema validation
- `mysql2` — Parameterized connection pool for MySQL 8.0+ / MySQL Workbench connectivity
- `@supabase/supabase-js` — Server-side PostgreSQL persistence client
- `openai` — Official server-side SDK for optional LinkedIn post generation

## 4. Design & Media Sourcing
- Custom responsive UI system designed directly in code using Tailwind CSS v4 tokens (`#0B1020`, `#171A38`, `#7957FF`, `#39D5FF`, `#F7F8FC`, `#A4ABC0`).
- Official InteractUp brand emblem (`logo.png`) and authentic published initiative/event visuals mirrored from `https://www.interactup.in/` into `public/images/interactup/`.
- Walkthrough video (`docs/InteractUp_Walkthrough.mp4`) recorded from live headless Chrome interactions and encoded to H.264 MP4 using native macOS AVFoundation.

## 5. AI Coding Tools & AI Services
- **AI Coding Assistant**: Antigravity AI coding agent (used for codebase exploration of the legacy `interactup.in` site, full-stack Next.js architecture planning, component implementation, TypeScript/ESLint refactoring, automated headless Chrome QA auditing, and technical documentation drafting).
- **In-App AI Service**: Optional server-side OpenAI Chat Completions (`gpt-4o-mini` via `OPENAI_API_KEY`) inside `/api/linkedin-post` for the AI LinkedIn Portfolio Builder, paired with a deterministic local template fallback when credentials are omitted.
- **Role of Human Review & Guardrails**: Every organizational claim, verified link, initiative profile, and visual asset was grounded strictly against `https://www.interactup.in/`. No partnerships, testimonials, or certificates were fabricated; all demonstration features and unverified claims are explicitly labeled in the UI.

## 6. Hosting Platforms & Database
- **Target Hosting**: Vercel (Next.js App Router production hosting)
- **Database**: Supabase (PostgreSQL with Row-Level Security via `supabase/schema.sql`)
- **Browser APIs Used**: Web Audio API (`AnalyserNode`), `MediaRecorder`, and Web `SpeechRecognition` (with manual text fallback; audio remains 100% browser-local).
