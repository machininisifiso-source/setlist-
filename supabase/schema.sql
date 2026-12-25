create extension if not exists pgcrypto;

create table if not exists public.sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  routine_id text,
  routine_name text not null,
  color text not null default '#FF4D2E',
  style text,
  duration_seconds integer not null default 0,
  exercise_count integer not null default 0,
  total_sets integer,
  total_reps integer,
  total_volume_kg numeric,
  completed_at timestamptz not null default now()
);

alter table public.sessions add column if not exists style text;
alter table public.sessions add column if not exists total_sets integer;
alter table public.sessions add column if not exists total_reps integer;
alter table public.sessions add column if not exists total_volume_kg numeric;

create index if not exists sessions_user_completed_idx on public.sessions (user_id, completed_at desc);

alter table public.sessions enable row level security;

drop policy if exists "sessions_select_own" on public.sessions;
create policy "sessions_select_own" on public.sessions for select using (auth.uid() = user_id);

drop policy if exists "sessions_insert_own" on public.sessions;
create policy "sessions_insert_own" on public.sessions for insert with check (auth.uid() = user_id);

drop policy if exists "sessions_update_own" on public.sessions;
create policy "sessions_update_own" on public.sessions for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "sessions_delete_own" on public.sessions;
create policy "sessions_delete_own" on public.sessions for delete using (auth.uid() = user_id);
