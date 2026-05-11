create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  timezone text not null default 'Europe/Istanbul',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text not null default 'Personal',
  milestone_target integer not null default 57,
  status text not null default 'active' check (status in ('active', 'paused', 'archived')),
  is_current boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.promise_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  goal_id uuid not null references public.goals(id) on delete cascade,
  duration_seconds integer not null default 57,
  status text not null default 'completed' check (status in ('started', 'completed', 'missed')),
  source text not null default 'web' check (source in ('web', 'whatsapp')),
  started_at timestamptz not null default now(),
  completed_at timestamptz
);

create table if not exists public.reminder_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  whatsapp_enabled boolean not null default false,
  phone text,
  reminder_time time not null default '09:00',
  timezone text not null default 'Europe/Istanbul',
  gentle_follow_up boolean not null default false,
  weekly_summary boolean not null default true,
  status text not null default 'paused' check (status in ('active', 'paused')),
  updated_at timestamptz not null default now()
);

create table if not exists public.automation_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null,
  status text not null default 'queued',
  payload jsonb not null default '{}',
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.goals enable row level security;
alter table public.promise_sessions enable row level security;
alter table public.reminder_settings enable row level security;
alter table public.automation_events enable row level security;

create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can manage own goals" on public.goals
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own promise sessions" on public.promise_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own reminders" on public.reminder_settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can read own automation events" on public.automation_events
  for select using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;

  insert into public.reminder_settings (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
