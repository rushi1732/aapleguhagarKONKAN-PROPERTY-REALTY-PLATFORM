-- =============================================================================
-- AAPLE GUHAGAR — COMPLETE PRODUCTION SUPABASE SCHEMA, RLS & STORAGE
-- Project: aaple-guhagar (utdnvsceyvcouzflbweg · ap-south-1 Mumbai)
-- Domain: https://aapleguhagar.store
-- Engine: Supabase PostgreSQL 17
-- =============================================================================

create extension if not exists "pgcrypto";

-- Keep helper functions out of the exposed public schema
create schema if not exists private;

-- Immutable JWT app_metadata admin check (NEVER user_metadata, NEVER auth.role())
create or replace function private.is_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin',
    false
  );
$$;

-- Trigger helper for updated_at timestamps
create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 1. PROFILES (Synced from auth.users; role cannot be self-elevated)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  role text not null default 'viewer' check (role in ('viewer', 'admin')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function private.set_updated_at();

-- Auto-create profile row with lowest privilege ('viewer') on signup
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    case when (new.raw_app_meta_data ->> 'role') = 'admin' then 'admin' else 'viewer' end
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- -----------------------------------------------------------------------------
-- 2. PROPERTY CATEGORIES
-- -----------------------------------------------------------------------------
create table if not exists public.property_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  marathi_label text,
  tagline text not null default '',
  description text not null default '',
  hero_image_url text not null default '',
  sort_order integer not null default 0,
  show_on_home boolean not null default false,
  is_active boolean not null default true,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_categories_updated_at on public.property_categories;
create trigger trg_categories_updated_at
  before update on public.property_categories
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 3. LOCATIONS (District / Taluka / Village)
-- -----------------------------------------------------------------------------
create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  name text not null,
  marathi_name text,
  taluka text not null,
  district text not null default 'Ratnagiri',
  tagline text not null default '',
  description text not null default '',
  distance_note text not null default '',
  image_url text not null default '',
  sort_order integer not null default 0,
  show_on_home boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_locations_updated_at on public.locations;
create trigger trg_locations_updated_at
  before update on public.locations
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 4. PROPERTIES (Publicly visible when is_published = true)
-- -----------------------------------------------------------------------------
create sequence if not exists public.property_code_seq start with 1;

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  property_code text not null unique default ('AG-' || lpad(nextval('public.property_code_seq')::text, 3, '0')),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null,
  short_description text not null default '',
  description text not null default '',
  category_slug text not null references public.property_categories(slug) on update cascade on delete restrict,
  district text not null default 'Ratnagiri',
  taluka text not null default 'Guhagar',
  village text not null,
  full_address text not null default '',
  location_slug text references public.locations(slug) on update cascade on delete set null,
  price_inr numeric(14, 0) not null check (price_inr >= 0),
  price_label text,
  is_price_negotiable boolean not null default true,
  area_value numeric(12, 2) not null check (area_value > 0),
  area_unit text not null check (area_unit in ('Guntha', 'Acre', 'Sq. Ft.')),
  area_display_note text,
  land_type text not null default '',
  transaction_type text not null default 'Sale' check (transaction_type in ('Sale', 'Resale')),
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  is_published boolean not null default false,
  is_featured boolean not null default false,
  is_demo boolean not null default false,
  road_access boolean not null default false,
  road_access_note text not null default '',
  water_availability boolean not null default false,
  water_note text not null default '',
  electricity_availability boolean not null default false,
  electricity_note text not null default '',
  sea_view boolean not null default false,
  distance_to_beach text,
  ownership_summary text not null default '',
  public_documents jsonb not null default '[]'::jsonb,
  amenities jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '[]'::jsonb,
  cover_image_url text not null default '',
  gallery_images jsonb not null default '[]'::jsonb,
  video_urls jsonb not null default '[]'::jsonb,
  google_maps_embed_url text,
  google_maps_link text,
  seo_title text,
  seo_description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_properties_published_featured_created
  on public.properties (is_published, is_featured desc, created_at desc);
create index if not exists idx_properties_category on public.properties (category_slug) where is_published = true;
create index if not exists idx_properties_location on public.properties (location_slug) where is_published = true;
create index if not exists idx_properties_price on public.properties (price_inr) where is_published = true;
create index if not exists idx_properties_taluka_village on public.properties (district, taluka, village) where is_published = true;
create index if not exists idx_properties_status on public.properties (status);

drop trigger if exists trg_properties_updated_at on public.properties;
create trigger trg_properties_updated_at
  before update on public.properties
  for each row execute function private.set_updated_at();

-- Separate admin-only internal notes so private legal notes can never leak via public API
create table if not exists public.property_internal_notes (
  property_id uuid primary key references public.properties(id) on delete cascade,
  private_document_notes text not null default '',
  owner_contact_private text not null default '',
  updated_at timestamptz not null default timezone('utc', now())
);

-- -----------------------------------------------------------------------------
-- 5. PROPERTY IMAGES (Normalized image metadata pointing to Supabase Storage URLs)
-- -----------------------------------------------------------------------------
create table if not exists public.property_images (
  id uuid primary key default gen_random_uuid(),
  property_id uuid not null references public.properties(id) on delete cascade,
  storage_path text not null default '',
  image_url text not null,
  alt_text text not null default '',
  is_cover boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_property_images_property on public.property_images (property_id, sort_order);

-- -----------------------------------------------------------------------------
-- 6. ENQUIRIES (Lead capture — insert only for public, read/manage admin only)
-- -----------------------------------------------------------------------------
create sequence if not exists public.enquiry_ref_seq start with 1;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default ('AGE-' || to_char(timezone('utc', now()), 'YYYY') || '-' || lpad(nextval('public.enquiry_ref_seq')::text, 3, '0')),
  property_id uuid references public.properties(id) on delete set null,
  property_code text,
  property_title text,
  customer_name text not null check (char_length(customer_name) between 2 and 120),
  phone_number text not null check (char_length(phone_number) between 7 and 20),
  email text,
  enquiry_type text not null default 'general' check (enquiry_type in ('property', 'site_visit', 'whatsapp', 'general')),
  preferred_date date,
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'contacted', 'visit_scheduled', 'closed', 'archived')),
  internal_notes text not null default '',
  source_page text not null default '/',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_enquiries_status_created on public.enquiries (status, created_at desc);
create index if not exists idx_enquiries_created on public.enquiries (created_at desc);

drop trigger if exists trg_enquiries_updated_at on public.enquiries;
create trigger trg_enquiries_updated_at
  before update on public.enquiries
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 7. SITE VISITS (Dedicated scheduling & tracking linked to enquiries/properties)
-- -----------------------------------------------------------------------------
create sequence if not exists public.visit_ref_seq start with 1;

create table if not exists public.site_visits (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default ('AGV-' || to_char(timezone('utc', now()), 'YYYY') || '-' || lpad(nextval('public.visit_ref_seq')::text, 3, '0')),
  enquiry_id uuid references public.enquiries(id) on delete set null,
  property_id uuid references public.properties(id) on delete set null,
  property_code text,
  property_title text,
  visitor_name text not null check (char_length(visitor_name) between 2 and 120),
  phone_number text not null check (char_length(phone_number) between 7 and 20),
  email text,
  preferred_date date,
  preferred_slot text not null default 'Morning (9 AM – 1 PM)',
  status text not null default 'requested' check (status in ('requested', 'confirmed', 'completed', 'cancelled')),
  notes text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_site_visits_status_date on public.site_visits (status, preferred_date);

drop trigger if exists trg_site_visits_updated_at on public.site_visits;
create trigger trg_site_visits_updated_at
  before update on public.site_visits
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 8. SELL YOUR PROPERTY SUBMISSIONS (Insert only for public, admin manage)
-- -----------------------------------------------------------------------------
create sequence if not exists public.submission_ref_seq start with 1;

create table if not exists public.seller_submissions (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default ('AGS-' || to_char(timezone('utc', now()), 'YYYY') || '-' || lpad(nextval('public.submission_ref_seq')::text, 3, '0')),
  owner_name text not null check (char_length(owner_name) between 2 and 120),
  mobile_number text not null check (char_length(mobile_number) between 7 and 20),
  email text,
  property_category text not null,
  village text not null,
  property_area text not null,
  expected_price text not null,
  description text not null default '',
  additional_info text not null default '',
  photo_paths jsonb not null default '[]'::jsonb,
  status text not null default 'pending' check (status in ('pending', 'reviewing', 'approved', 'declined')),
  internal_notes text not null default '',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_seller_submissions_status_created on public.seller_submissions (status, created_at desc);

drop trigger if exists trg_seller_submissions_updated_at on public.seller_submissions;
create trigger trg_seller_submissions_updated_at
  before update on public.seller_submissions
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 9. TESTIMONIALS
-- -----------------------------------------------------------------------------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  author_location text not null default '',
  property_context text not null default '',
  quote text not null,
  is_demo boolean not null default true,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

-- -----------------------------------------------------------------------------
-- 10. WEBSITE SETTINGS (Single row id = 1)
-- -----------------------------------------------------------------------------
create table if not exists public.website_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'Aaple Guhagar',
  tagline text not null default 'Discover Land. Own Your Konkan Dream.',
  whatsapp_number text not null default '919579853731',
  phone_display text not null default '+91 95798 53731',
  email text not null default 'aapleguhagar@gmail.com',
  office_address text not null default 'Guhagar, District Ratnagiri, Maharashtra',
  office_hours text not null default 'Mon – Sun · 9:00 AM – 7:00 PM IST',
  social_links jsonb not null default '{}'::jsonb,
  hero_eyebrow text not null default 'YOUR DREAM PROPERTY IN KONKAN',
  hero_headline text not null default 'Find Your Place in the Heart of Konkan.',
  hero_subtitle text not null default 'Discover beautiful farmland, mango orchards, coastal homes and sea view properties in Guhagar and across Konkan.',
  hero_image_url text not null default '/images/hero-guhagar-coast.jpg',
  hero_video_url text not null default '/videos/guhagar-hero-drone.mp4',
  cta_headline text not null default 'Your Konkan Property Journey Starts Here.',
  cta_image_url text not null default '/images/cat-sea-view.jpg',
  demo_banner_enabled boolean not null default false,
  default_seo_title text not null default 'Aaple Guhagar | Konkan Property, Land & Coastal Realty',
  default_seo_description text not null default 'Discover curated Konkan agricultural land, mango orchards, bungalows, and sea view properties in Guhagar, Hedavi, Velneshwar, Dapoli, and Chiplun.',
  updated_at timestamptz not null default timezone('utc', now())
);

drop trigger if exists trg_website_settings_updated_at on public.website_settings;
create trigger trg_website_settings_updated_at
  before update on public.website_settings
  for each row execute function private.set_updated_at();

-- -----------------------------------------------------------------------------
-- 11. SEO PAGES
-- -----------------------------------------------------------------------------
create table if not exists public.seo_pages (
  route_path text primary key,
  page_label text not null,
  meta_title text not null,
  meta_description text not null,
  og_image_url text not null default '/images/hero-guhagar-coast.jpg',
  updated_at timestamptz not null default timezone('utc', now())
);

-- =============================================================================
-- EXPLICIT ROLE GRANTS & ROW LEVEL SECURITY
-- =============================================================================

grant usage on schema public to anon, authenticated;

-- Public read tables
grant select on public.property_categories to anon, authenticated;
grant select on public.locations to anon, authenticated;
grant select on public.properties to anon, authenticated;
grant select on public.property_images to anon, authenticated;
grant select on public.testimonials to anon, authenticated;
grant select on public.website_settings to anon, authenticated;
grant select on public.seo_pages to anon, authenticated;

-- Lead submission tables (insert only for public)
grant insert on public.enquiries to anon, authenticated;
grant insert on public.site_visits to anon, authenticated;
grant insert on public.seller_submissions to anon, authenticated;

-- Authenticated privileges (narrowed strictly by RLS policies below)
grant select on public.profiles to authenticated;
grant all on public.property_categories, public.locations, public.properties,
  public.property_images, public.property_internal_notes, public.enquiries,
  public.site_visits, public.seller_submissions, public.testimonials,
  public.website_settings, public.seo_pages to authenticated;

grant usage, select on sequence public.property_code_seq, public.enquiry_ref_seq,
  public.visit_ref_seq, public.submission_ref_seq to anon, authenticated;

-- Enable RLS on EVERY table in public
alter table public.profiles enable row level security;
alter table public.property_categories enable row level security;
alter table public.locations enable row level security;
alter table public.properties enable row level security;
alter table public.property_images enable row level security;
alter table public.property_internal_notes enable row level security;
alter table public.enquiries enable row level security;
alter table public.site_visits enable row level security;
alter table public.seller_submissions enable row level security;
alter table public.testimonials enable row level security;
alter table public.website_settings enable row level security;
alter table public.seo_pages enable row level security;

-- Profiles (users can only read their own row; admin can read all; nobody self-elevates)
create policy "profiles_select_self_or_admin" on public.profiles
  for select to authenticated using ((select auth.uid()) = id or (select private.is_admin()));
create policy "profiles_admin_update" on public.profiles
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- Categories
create policy "categories_public_read" on public.property_categories
  for select to anon, authenticated using (is_active = true or (select private.is_admin()));
create policy "categories_admin_insert" on public.property_categories
  for insert to authenticated with check ((select private.is_admin()));
create policy "categories_admin_update" on public.property_categories
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "categories_admin_delete" on public.property_categories
  for delete to authenticated using ((select private.is_admin()));

-- Locations
create policy "locations_public_read" on public.locations
  for select to anon, authenticated using (is_active = true or (select private.is_admin()));
create policy "locations_admin_insert" on public.locations
  for insert to authenticated with check ((select private.is_admin()));
create policy "locations_admin_update" on public.locations
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "locations_admin_delete" on public.locations
  for delete to authenticated using ((select private.is_admin()));

-- Properties
create policy "properties_public_read" on public.properties
  for select to anon, authenticated using (is_published = true or (select private.is_admin()));
create policy "properties_admin_insert" on public.properties
  for insert to authenticated with check ((select private.is_admin()));
create policy "properties_admin_update" on public.properties
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "properties_admin_delete" on public.properties
  for delete to authenticated using ((select private.is_admin()));

-- Property images (public can only read images belonging to published properties)
create policy "property_images_public_read" on public.property_images
  for select to anon, authenticated using (
    exists (
      select 1 from public.properties p
      where p.id = property_images.property_id
        and (p.is_published = true or (select private.is_admin()))
    )
  );
create policy "property_images_admin_insert" on public.property_images
  for insert to authenticated with check ((select private.is_admin()));
create policy "property_images_admin_update" on public.property_images
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "property_images_admin_delete" on public.property_images
  for delete to authenticated using ((select private.is_admin()));

-- Private internal property notes (admin only)
create policy "property_internal_notes_admin_all" on public.property_internal_notes
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- Enquiries (public insert only; admin read/update/delete)
create policy "enquiries_public_insert" on public.enquiries
  for insert to anon, authenticated with check (char_length(customer_name) >= 2 and char_length(phone_number) >= 7);
create policy "enquiries_admin_select" on public.enquiries
  for select to authenticated using ((select private.is_admin()));
create policy "enquiries_admin_update" on public.enquiries
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "enquiries_admin_delete" on public.enquiries
  for delete to authenticated using ((select private.is_admin()));

-- Site visits (public insert only; admin read/update/delete)
create policy "site_visits_public_insert" on public.site_visits
  for insert to anon, authenticated with check (char_length(visitor_name) >= 2 and char_length(phone_number) >= 7);
create policy "site_visits_admin_select" on public.site_visits
  for select to authenticated using ((select private.is_admin()));
create policy "site_visits_admin_update" on public.site_visits
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "site_visits_admin_delete" on public.site_visits
  for delete to authenticated using ((select private.is_admin()));

-- Seller submissions (public insert only; admin manage)
create policy "seller_submissions_public_insert" on public.seller_submissions
  for insert to anon, authenticated with check (char_length(owner_name) >= 2 and char_length(mobile_number) >= 7);
create policy "seller_submissions_admin_select" on public.seller_submissions
  for select to authenticated using ((select private.is_admin()));
create policy "seller_submissions_admin_update" on public.seller_submissions
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "seller_submissions_admin_delete" on public.seller_submissions
  for delete to authenticated using ((select private.is_admin()));

-- Testimonials
create policy "testimonials_public_read" on public.testimonials
  for select to anon, authenticated using (is_published = true or (select private.is_admin()));
create policy "testimonials_admin_insert" on public.testimonials
  for insert to authenticated with check ((select private.is_admin()));
create policy "testimonials_admin_update" on public.testimonials
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "testimonials_admin_delete" on public.testimonials
  for delete to authenticated using ((select private.is_admin()));

-- Website settings
create policy "website_settings_public_read" on public.website_settings
  for select to anon, authenticated using (true);
create policy "website_settings_admin_update" on public.website_settings
  for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- SEO pages
create policy "seo_pages_public_read" on public.seo_pages
  for select to anon, authenticated using (true);
create policy "seo_pages_admin_all" on public.seo_pages
  for all to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));

-- =============================================================================
-- STORAGE BUCKETS & POLICIES
-- =============================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('property-images', 'property-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('seller-uploads', 'seller-uploads', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

create policy "property_images_bucket_public_select" on storage.objects
  for select to anon, authenticated using (bucket_id = 'property-images');
create policy "property_images_bucket_admin_insert" on storage.objects
  for insert to authenticated with check (bucket_id = 'property-images' and (select private.is_admin()));
create policy "property_images_bucket_admin_update" on storage.objects
  for update to authenticated using (bucket_id = 'property-images' and (select private.is_admin()))
  with check (bucket_id = 'property-images' and (select private.is_admin()));
create policy "property_images_bucket_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'property-images' and (select private.is_admin()));

create policy "seller_uploads_bucket_public_insert" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'seller-uploads');
create policy "seller_uploads_bucket_admin_select" on storage.objects
  for select to authenticated using (bucket_id = 'seller-uploads' and (select private.is_admin()));
create policy "seller_uploads_bucket_admin_delete" on storage.objects
  for delete to authenticated using (bucket_id = 'seller-uploads' and (select private.is_admin()));
