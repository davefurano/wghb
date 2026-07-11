-- Run this once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'admin' check (role in ('admin','reviewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.auditions (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  location text not null,
  primary_role text not null,
  bio text not null,
  youtube_url text,
  audition_video_url text not null,
  instagram_url text,
  tiktok_url text,
  facebook_url text,
  music_url text,
  website_url text,
  additional_url text,
  notes text,
  status text not null default 'new' check (status in ('new','reviewed','shortlist','callback','finalist','selected','declined')),
  rating integer check (rating between 1 and 10),
  internal_notes text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

drop trigger if exists auditions_set_updated_at on public.auditions;
create trigger auditions_set_updated_at before update on public.auditions
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;
alter table public.auditions enable row level security;

create policy "Public may submit auditions"
on public.auditions for insert to anon, authenticated
with check (status = 'new' and rating is null and internal_notes is null and reviewed_by is null);

create policy "Admins may read auditions"
on public.auditions for select to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "Admins may update auditions"
on public.auditions for update to authenticated
using (exists (select 1 from public.admin_users a where a.user_id = auth.uid()))
with check (exists (select 1 from public.admin_users a where a.user_id = auth.uid()));

create policy "Admins may read own admin record"
on public.admin_users for select to authenticated
using (user_id = auth.uid());

-- After creating Brian in Authentication > Users, run:
-- insert into public.admin_users (user_id,email,full_name,role)
-- select id,email,'Brian Furano','admin' from auth.users where email='brian@wghband.com'
-- on conflict (user_id) do update set role='admin', full_name='Brian Furano';
