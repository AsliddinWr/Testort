-- Optional schema for Testora. Run this in Supabase SQL editor if you want real data tables.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text default 'student' check (role in ('student', 'admin', 'teacher')),
  target_band numeric default 7.0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.tests (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  skill text not null check (skill in ('reading', 'listening', 'writing', 'speaking', 'fullmock')),
  level text default 'B2',
  duration_minutes int default 60,
  status text default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid references public.tests(id) on delete cascade,
  question text not null,
  answer text,
  options jsonb default '[]'::jsonb,
  order_index int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  test_id uuid references public.tests(id) on delete set null,
  score int default 0,
  total int default 40,
  band numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
