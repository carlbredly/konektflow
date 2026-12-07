-- KONEKTflow waitlist table
create extension if not exists "pgcrypto";

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now(),
  source text not null default 'landing'
);

create index if not exists waitlist_created_at_idx
  on public.waitlist (created_at desc);

alter table public.waitlist enable row level security;

-- No public read/write policies: inserts go through the service role API only.
revoke all on public.waitlist from anon, authenticated;
grant select, insert on public.waitlist to service_role;
