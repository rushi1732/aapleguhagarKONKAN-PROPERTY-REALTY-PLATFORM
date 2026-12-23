# Aaple Guhagar — Premium Konkan Property & Realty Platform

Editorial multi-page real estate website and SaaS admin dashboard for **Aaple Guhagar** (`https://aapleguhagar.store`).

> **Tagline:** *Discover Land. Own Your Konkan Dream.*

## Tech Stack
- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Motion for React, GSAP + ScrollTrigger, Lenis, Lucide Icons
- **Backend / Database:** Supabase PostgreSQL, Supabase Storage (`property-media`, `seller-uploads`), Supabase Auth (`@supabase/ssr`, `getClaims()`, `app_metadata.role = 'admin'`)
- **Validation:** Zod
- **Local Preview Fallback:** When Supabase env vars are blank, the app automatically persists changes inside `data/demo-db.json` and `public/uploads/` with clearly labeled **Sample / Demo** data so every page, filter, form, upload, and admin CRUD flow runs end-to-end immediately.

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and configure values.

### Demo Mode Admin Login (when Supabase env vars are blank)
- Default email: `admin@aapleguhagar.store`
- Default password: `aapleguhagar-demo` (override via `DEMO_ADMIN_EMAIL`, `DEMO_ADMIN_PASSWORD`, `DEMO_SESSION_SECRET`)

## Connecting Live Supabase
1. Create a Supabase project (recommended region: `ap-south-1` Mumbai).
2. Run `supabase/migrations/0001_initial_schema.sql` in the SQL Editor (or via Supabase CLI).
3. Optionally run `supabase/seed.sql` for sample categories, locations, and SEO entries.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.
5. Grant admin role in Supabase Auth using **`app_metadata`** (never `user_metadata`):
   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
   where email = 'your-admin@aapleguhagar.store';
   ```
6. Replace all clearly labeled Sample / Demo listings, contact numbers, and testimonials inside `/admin` before launch.

## Public Routes (14)
- `/` Home
- `/properties` All Properties (advanced search, filters & sorting)
- `/agricultural-land` Agricultural Land (`शेत जमीन`)
- `/mango-orchards` Mango Orchards (`आंबा बाग`)
- `/bungalows-villas` Bungalows & Villas
- `/sea-view-properties` Sea View Properties
- `/properties/[slug]` Property Details + Lightbox + Sticky Enquiry + JSON-LD
- `/about` About Us
- `/contact` Contact Us
- `/sell-property` Sell Your Property (multi-photo upload + reference ID)
- `/services` Services
- `/privacy-policy` Privacy Policy
- `/terms` Terms & Conditions
- `/sitemap.xml` & `/robots.txt`

## Protected Admin Routes
- `/admin/login`
- `/admin` Overview KPIs
- `/admin/properties` Full CRUD, publish/unpublish, sold, featured, image uploads, cover image, public document visibility toggles, private internal notes
- `/admin/enquiries` Buyer & site visit enquiry management
- `/admin/submissions` Seller submission review
- `/admin/catalog` Categories, Konkan locations & testimonials
- `/admin/settings` Contact, WhatsApp number, social links, hero/CTA banners & per-page SEO metadata
