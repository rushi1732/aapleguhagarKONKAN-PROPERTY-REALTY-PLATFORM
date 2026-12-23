-- =============================================================================
-- AAPLE GUHAGAR — ADVANCED SEO, ANALYTICS & CONTENT SCHEMA (NON-DESTRUCTIVE)
-- Migration: 0003_advanced_seo_system.sql
--
-- SAFETY GUARANTEE:
--   - ZERO DROP TABLE / DROP COLUMN / DROP TRIGGER / DROP POLICY statements
--   - ZERO TRUNCATE, DELETE, or UPDATE statements
--   - Strictly additive & idempotent: safe to run on a live production database
--   - Preserves all existing tables, rows, admin accounts, RLS policies & buckets
-- =============================================================================

-- 1. Add optional SEO columns to public.properties (non-destructive)
alter table public.properties
  add column if not exists focus_keyword text not null default '',
  add column if not exists canonical_url text,
  add column if not exists meta_robots text not null default 'index,follow',
  add column if not exists cover_image_alt text not null default '';

-- 2. Add long-form SEO content column to public.property_categories
alter table public.property_categories
  add column if not exists seo_content text not null default '';

-- 3. Add SEO metadata & content columns to public.locations
alter table public.locations
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists seo_content text not null default '';

-- 4. Add Search Console, GA4, default OG image & robots columns to public.website_settings
alter table public.website_settings
  add column if not exists google_site_verification text not null default '',
  add column if not exists ga4_measurement_id text not null default '',
  add column if not exists default_og_image_url text not null default '/images/hero-guhagar-coast.jpg',
  add column if not exists robots_disallow_paths text not null default E'/admin\n/api/';

-- 5. Create new public.seo_articles table for Konkan buyer guides / blog
create table if not exists public.seo_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  excerpt text not null default '',
  body_markdown text not null default '',
  category text not null default 'Buyer Guide',
  reading_time text not null default '5 min read',
  cover_image_url text not null default '/images/hero-guhagar-coast.jpg',
  cover_image_alt text not null default '',
  focus_keyword text not null default '',
  seo_title text,
  seo_description text,
  is_published boolean not null default true,
  published_at timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- Index for fast published guide listing ordered by newest published date
create index if not exists idx_seo_articles_published_date
  on public.seo_articles (is_published, published_at desc);

-- 6. Attach updated_at trigger ONLY if it does not already exist (no DROP TRIGGER)
do $$
begin
  if not exists (
    select 1
    from pg_trigger t
    join pg_class c on c.oid = t.tgrelid
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relname = 'seo_articles'
      and t.tgname = 'trg_seo_articles_updated_at'
  ) then
    create trigger trg_seo_articles_updated_at
      before update on public.seo_articles
      for each row execute function private.set_updated_at();
  end if;
end $$;

-- 7. Explicit role privileges & Row Level Security on the new table only
grant select on public.seo_articles to anon, authenticated;
grant insert, update, delete on public.seo_articles to authenticated;

alter table public.seo_articles enable row level security;

-- 8. Create RLS policies ONLY if they do not already exist (no DROP POLICY)
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'seo_articles' and policyname = 'seo_articles_public_read'
  ) then
    create policy "seo_articles_public_read" on public.seo_articles
      for select to anon, authenticated
      using (is_published = true or (select private.is_admin()));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'seo_articles' and policyname = 'seo_articles_admin_insert'
  ) then
    create policy "seo_articles_admin_insert" on public.seo_articles
      for insert to authenticated
      with check ((select private.is_admin()));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'seo_articles' and policyname = 'seo_articles_admin_update'
  ) then
    create policy "seo_articles_admin_update" on public.seo_articles
      for update to authenticated
      using ((select private.is_admin()))
      with check ((select private.is_admin()));
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'seo_articles' and policyname = 'seo_articles_admin_delete'
  ) then
    create policy "seo_articles_admin_delete" on public.seo_articles
      for delete to authenticated
      using ((select private.is_admin()));
  end if;
end $$;
