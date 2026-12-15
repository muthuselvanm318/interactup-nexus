-- InteractUp Digital Experience 2.0 — Supabase PostgreSQL Schema
-- Run this migration in your Supabase SQL Editor before deploying.

create extension if not exists "pgcrypto";

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  enquiry_type text not null check (enquiry_type in ('general', 'college', 'corporate')),
  category text not null,
  full_name text not null,
  email text not null,
  phone text,
  organization_name text,
  subject text not null,
  message text not null,
  metadata jsonb not null default '{}'::jsonb
);

create table if not exists public.startup_ideas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  founder_name text not null,
  email text not null,
  startup_idea text not null,
  problem_solved text not null,
  industry text not null,
  skills_required text not null,
  collaboration_requirements text not null
);

create table if not exists public.opportunities (
  id text primary key,
  title text not null,
  category text not null check (
    category in (
      'Competitions',
      'Internships',
      'Live Projects',
      'Workshops',
      'Debates',
      'Networking',
      'Entrepreneurship'
    )
  ),
  description text not null,
  eligibility text not null,
  deadline text not null,
  expires_at timestamptz not null,
  status text not null check (status in ('Open', 'Closing Soon', 'Rolling Cohort', 'Demo Preview')),
  data_status text not null check (data_status in ('Verified Pathway', 'Demonstration Sample')),
  location text not null,
  apply_url text not null,
  apply_label text not null,
  created_at timestamptz not null default now()
);

-- Keep all submitted enquiries and startup ideas strictly private.
-- Public visitors may never select rows from these tables.
alter table public.enquiries enable row level security;
alter table public.startup_ideas enable row level security;
alter table public.opportunities enable row level security;

create policy "Allow server insert on enquiries"
  on public.enquiries
  for insert
  with check (true);

create policy "Allow server insert on startup_ideas"
  on public.startup_ideas
  for insert
  with check (true);

create policy "Allow public read on active opportunities"
  on public.opportunities
  for select
  using (expires_at >= now());
