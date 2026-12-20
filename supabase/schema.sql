-- KS Accountants Ltd - Supabase Database Schema
-- Run this SQL in your Supabase Project SQL Editor (or via Supabase MCP apply_migration)

create extension if not exists "pgcrypto";

-- 1. Consultation Bookings (from ConsultationModal)
create table if not exists public.consultation_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text,
  service_pillar text not null,
  preferred_date date not null,
  preferred_time text not null,
  notes text,
  status text not null default 'pending'
);

alter table public.consultation_bookings enable row level security;

drop policy if exists "Allow public booking inserts" on public.consultation_bookings;
create policy "Allow public booking inserts"
  on public.consultation_bookings
  for insert
  to anon, authenticated
  with check (true);

-- 2. Contact Inquiries (from FaqAndContact form)
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  company_name text,
  service_needed text not null,
  message text not null,
  status text not null default 'new'
);

alter table public.contact_inquiries enable row level security;

drop policy if exists "Allow public inquiry inserts" on public.contact_inquiries;
create policy "Allow public inquiry inserts"
  on public.contact_inquiries
  for insert
  to anon, authenticated
  with check (true);

-- 3. Newsletter Subscribers (from Footer briefing signup)
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

alter table public.newsletter_subscribers enable row level security;

drop policy if exists "Allow public newsletter inserts" on public.newsletter_subscribers;
create policy "Allow public newsletter inserts"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (true);
