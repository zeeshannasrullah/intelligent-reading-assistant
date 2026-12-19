-- Intelligent Reading Assistant - Phase 1 MVP PostgreSQL Schema (Supabase)

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  native_language text not null default 'ur',
  cefr_level text not null default 'B1',
  theme_preference text not null default 'light',
  plan_tier text not null default 'free',
  plan_expires_at timestamptz,
  student_verified boolean not null default false,
  daily_ai_count int not null default 0,
  daily_ai_reset_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  file_type text not null check (file_type in ('pdf', 'txt')),
  storage_path text not null,
  file_size_bytes int not null default 0,
  page_count int not null default 1,
  last_page int not null default 1,
  last_scroll_ratio real not null default 0,
  folder_name text not null default 'General',
  last_opened_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.highlights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  document_id uuid not null references public.documents(id) on delete cascade,
  page_number int not null default 1,
  selected_text text not null,
  position_rects jsonb,
  color text not null default 'yellow',
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.vocabulary_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  document_id uuid references public.documents(id) on delete set null,
  page_number int not null default 1,
  word text not null,
  lemma text,
  context_sentence text not null,
  contextual_meaning text not null,
  native_translation text not null,
  roman_translation text,
  part_of_speech text,
  ipa text,
  mastery_status text not null default 'new' check (mastery_status in ('new', 'learning', 'mastered')),
  next_review_at timestamptz not null default now(),
  interval_days int not null default 1,
  ease_factor real not null default 2.5,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  gateway text not null,
  provider_order_id text unique not null,
  amount_pkr int not null,
  plan_sku text not null,
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed')),
  created_at timestamptz not null default now()
);

create table if not exists public.lookup_cache (
  cache_key text primary key,
  word text not null,
  target_lang text not null default 'ur',
  cefr_level text not null default 'B1',
  payload jsonb not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.profiles enable row level security;
alter table public.documents enable row level security;
alter table public.highlights enable row level security;
alter table public.vocabulary_items enable row level security;
alter table public.payments enable row level security;

-- RLS Policies
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own documents" on public.documents
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own highlights" on public.highlights
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own vocabulary" on public.vocabulary_items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users view own payments" on public.payments
  for select using (auth.uid() = user_id);
