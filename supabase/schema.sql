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

-- Keep all submitted enquiries and startup ideas strictly private.
-- Public visitors may never select rows from these tables.
alter table public.enquiries enable row level security;
alter table public.startup_ideas enable row level security;

-- Optional policy if submitting with anon key from server route without service role:
create policy "Allow server insert on enquiries"
  on public.enquiries
  for insert
  with check (true);

create policy "Allow server insert on startup_ideas"
  on public.startup_ideas
  for insert
  with check (true);
