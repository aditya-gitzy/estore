-- ============================================================================
-- SP ACC STORE — Production Supabase Schema & Strict Admin-Only RLS Policies
-- ============================================================================
-- Run this entire script in your Supabase Project -> SQL Editor.
-- Security model:
--   1. Public visitors (anon) can ONLY read public stock, proofs, approved
--      reviews, published updates, and site_settings.
--   2. Public visitors can submit a review, but RLS forces `approved = false`
--      so nothing appears publicly until the Admin approves it.
--   3. ONLY users listed in `public.admin_users` (verified via auth.uid())
--      can insert/update/delete stock, prices, proofs, updates, settings,
--      or approve/delete reviews and upload/delete images.
--   4. In Supabase Dashboard -> Authentication -> Providers -> Email:
--      DISABLE "Allow new users to sign up" so nobody from outside can
--      register an account. Create ONLY your friend's admin user manually.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. ADMIN USERS TABLE
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Admin can read own record"
  on public.admin_users for select
  using (auth.uid() = user_id);

-- Security-definer helper so RLS policies don't recurse
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 2. STOCK (BGMI ACCOUNTS)
create table if not exists public.stock (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  title text not null,
  category text not null default 'Mid Premium',
  price_inr integer not null check (price_inr >= 0),
  original_price_inr integer check (original_price_inr is null or original_price_inr >= 0),
  level integer not null default 70,
  mythics integer not null default 0,
  login_type text not null default 'Single Twitter',
  highlights text[] not null default '{}',
  description text not null default '',
  images text[] not null default '{}',
  status text not null default 'available' check (status in ('available', 'reserved', 'sold', 'hidden')),
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.stock enable row level security;

create policy "Public can view non-hidden stock"
  on public.stock for select
  using (status <> 'hidden' or public.is_admin());

create policy "Only admin can insert stock"
  on public.stock for insert
  with check (public.is_admin());

create policy "Only admin can update stock"
  on public.stock for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Only admin can delete stock"
  on public.stock for delete
  using (public.is_admin());

-- 3. TRANSACTION PROOFS
create table if not exists public.proofs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  amount_inr integer,
  deal_type text not null default 'Account Sale',
  image_url text not null,
  deal_date date not null default current_date,
  created_at timestamptz not null default now()
);

alter table public.proofs enable row level security;

create policy "Public can view proofs"
  on public.proofs for select
  using (true);

create policy "Only admin can insert proofs"
  on public.proofs for insert
  with check (public.is_admin());

create policy "Only admin can update proofs"
  on public.proofs for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Only admin can delete proofs"
  on public.proofs for delete
  using (public.is_admin());

-- 4. CUSTOMER FEEDBACK / REVIEWS
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  rating integer not null check (rating between 1 and 5),
  deal_tag text not null default 'Verified Buyer',
  message text not null,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Public can view approved reviews"
  on public.reviews for select
  using (approved = true or public.is_admin());

create policy "Public can submit unapproved review"
  on public.reviews for insert
  with check (approved = false);

create policy "Only admin can update reviews"
  on public.reviews for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Only admin can delete reviews"
  on public.reviews for delete
  using (public.is_admin());

-- 5. STORE UPDATES & ANNOUNCEMENTS
create table if not exists public.updates (
  id uuid primary key default gen_random_uuid(),
  tag text not null default 'Announcement',
  title text not null,
  body text not null,
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.updates enable row level security;

create policy "Public can view published updates"
  on public.updates for select
  using (published = true or public.is_admin());

create policy "Only admin can insert updates"
  on public.updates for insert
  with check (public.is_admin());

create policy "Only admin can update updates"
  on public.updates for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Only admin can delete updates"
  on public.updates for delete
  using (public.is_admin());

-- 6. SITE SETTINGS (WhatsApp, Telegram, Notice Banner, Stats)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

create policy "Only admin can modify site settings"
  on public.site_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- 7. STORAGE BUCKETS & STRICT POLICIES
insert into storage.buckets (id, name, public)
values
  ('stock-images', 'stock-images', true),
  ('proof-images', 'proof-images', true),
  ('update-images', 'update-images', true)
on conflict (id) do nothing;

create policy "Public read access for store images"
  on storage.objects for select
  using (bucket_id in ('stock-images', 'proof-images', 'update-images'));

create policy "Only admin can upload store images"
  on storage.objects for insert
  with check (
    bucket_id in ('stock-images', 'proof-images', 'update-images')
    and public.is_admin()
  );

create policy "Only admin can update store images"
  on storage.objects for update
  using (
    bucket_id in ('stock-images', 'proof-images', 'update-images')
    and public.is_admin()
  );

create policy "Only admin can delete store images"
  on storage.objects for delete
  using (
    bucket_id in ('stock-images', 'proof-images', 'update-images')
    and public.is_admin()
  );

-- 8. DEFAULT SITE SETTINGS SEED
insert into public.site_settings (key, value)
values (
  'store_config',
  '{
    "brandName": "SP ACC STORE",
    "shortName": "SP STORE",
    "tagline": "TRUSTED SINCE 2021",
    "noticeBanner": "New Premium BGMI Accounts Added Daily — Direct Owner Deals Only!",
    "telegramOwner": "SP_OWNER_OP",
    "telegramChannel": "https://t.me/+CotTywTGZ3YzMDg1",
    "telegramProofs": "https://t.me/SP_ALL_PROOF",
    "whatsappNumber": "",
    "instagramHandle": "",
    "youtubeHandle": "",
    "dealsCount": "10,000+",
    "reviewsEnabled": true
  }'::jsonb
)
on conflict (key) do nothing;
