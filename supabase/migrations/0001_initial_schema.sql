-- PIERO database schema (Supabase / PostgreSQL)
create extension if not exists pgcrypto;

create table if not exists public.daily_rounds (
  id uuid primary key default gen_random_uuid(),
  round_date date not null unique,
  status text not null default 'open' check (status in ('open','closed','video_published')),
  opens_at timestamptz not null,
  closes_at timestamptz not null,
  closed_at timestamptz,
  snapshot jsonb,
  video_url text,
  video_caption text,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  check (closes_at > opens_at)
);

create table if not exists public.annoyances (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  status text not null default 'inactive' check (status in ('active','inactive','pending')),
  source text not null default 'preset' check (source in ('preset','custom')),
  created_at timestamptz not null default now(),
  activated_at timestamptz,
  removed_at timestamptz
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique,
  stripe_payment_intent_id text unique,
  round_id uuid references public.daily_rounds(id),
  product_type text not null check (product_type in ('move','burst','custom')),
  amount_cents integer not null check (amount_cents > 0),
  currency text not null default 'eur',
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','refunded','failed')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create table if not exists public.round_actions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  round_id uuid not null references public.daily_rounds(id),
  annoyance_id uuid references public.annoyances(id),
  action_type text not null check (action_type in ('add','remove')),
  created_at timestamptz not null default now()
);

create table if not exists public.custom_proposals (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id),
  proposal_text text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note text,
  annoyance_id uuid references public.annoyances(id),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.daily_videos (
  id uuid primary key default gen_random_uuid(),
  round_id uuid not null unique references public.daily_rounds(id),
  video_url text not null,
  caption text,
  published_at timestamptz not null default now()
);

create index if not exists orders_round_id_idx on public.orders(round_id);
create index if not exists actions_round_id_idx on public.round_actions(round_id);
create index if not exists proposals_status_idx on public.custom_proposals(status);

-- Public can view published daily videos and active annoyances.
alter table public.daily_rounds enable row level security;
alter table public.annoyances enable row level security;
alter table public.orders enable row level security;
alter table public.round_actions enable row level security;
alter table public.custom_proposals enable row level security;
alter table public.daily_videos enable row level security;

create policy "Public can read published rounds"
on public.daily_rounds for select
using (status = 'video_published');

create policy "Public can read active annoyances"
on public.annoyances for select
using (status = 'active');

create policy "Public can read published videos"
on public.daily_videos for select
using (true);

-- No public write policies: all payment, order, action, moderation and closeout
-- operations must run server-side using the Supabase service role key.
