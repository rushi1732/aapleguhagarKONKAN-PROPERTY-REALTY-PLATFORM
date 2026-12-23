# Aaple Guhagar — Project Brief

## Brand
- **Name:** Aaple Guhagar (`AAPLE GUHAGAR – KONKAN PROPERTY & REALTY`)
- **Domain:** https://aapleguhagar.store
- **Tagline:** Discover Land. Own Your Konkan Dream.
- **Business:** Konkan property buying, selling, and resale consultancy specializing in Guhagar and the wider Ratnagiri / Konkan belt of Maharashtra, India.

## Visual Direction
- **Editorial Luxury Realty** — inspired by international architecture monographs and heritage land brokerages. Zero repetitive white card grids, zero emoji icons, zero generic Bootstrap/Tailwind real estate templates.
- **Color Tokens:**
  - Deep Forest Green (primary dark surface & anchor): `#142B25`
  - Warm Ivory (editorial canvas): `#F3EFE5`
  - Muted Gold (sparingly applied rule/accent): `#C6A46A`
  - Charcoal (primary ink): `#202522`
- **Typography:** `Playfair Display` (display & editorial headings), `Inter` (UI, body, tabular numbers), `Noto Sans Devanagari` (subtle authentic Marathi descriptors such as `शेत जमीन`, `आंबा बाग`).
- **Iconography:** Lucide monoline icons + custom geometric SVG emblem for Aaple Guhagar.
- **Motion:** Lenis smooth scroll + single-ticker GSAP ScrollTrigger choreography + Motion for React micro-transitions, respecting `prefers-reduced-motion`.

## Architecture & Data
- Next.js 15 App Router, TypeScript, Tailwind CSS v4, Zod validation.
- Production Supabase PostgreSQL + Storage (`property-media`) + Auth (`@supabase/ssr`, `getClaims()`, `app_metadata.role = 'admin'`, strict RLS policies).
- Seamless local Demo Persistence Layer (`data/demo-db.json` + `public/uploads/`) active only when Supabase environment variables are not configured, enabling complete end-to-end verification of CRUD, filters, enquiries, seller submissions, and uploads right out of the box.
- All initial listings, prices, testimonials, and contact placeholders are explicitly labeled as **Sample / Demo Content**.
