-- =============================================================================
-- AAPLE GUHAGAR — INITIAL LIVE SUPABASE SEED (7 Categories, 7 Locations, 7 Sample Properties)
-- Replace clearly labeled sample properties/testimonials via /admin when live inventory is ready.
-- =============================================================================

insert into public.website_settings (id) values (1) on conflict (id) do nothing;

insert into public.property_categories (slug, name, marathi_label, tagline, description, hero_image_url, sort_order, show_on_home, seo_title, seo_description) values
  ('agricultural-land', 'Agricultural Land', 'शेत जमीन', 'Fertile red-laterite estates & valley parcels', 'Expansive farmland across Guhagar and inland Ratnagiri corridors, suited to coastal plantations, eco-farming, and generational land ownership.', '/images/cat-agricultural-land.jpg', 1, true, 'Konkan Agricultural Land in Guhagar | Aaple Guhagar', 'Sample agricultural land listings in Guhagar and the Konkan region of Maharashtra.'),
  ('mango-orchards', 'Mango Orchards', 'आंबा बाग', 'Alphonso groves along sunlit coastal ridges', 'Mature Hapus mango orchards and mixed cashew-coconut plantations situated across Konkan''s prized coastal laterite belt.', '/images/cat-mango-orchard.jpg', 2, true, 'Mango Orchard for Sale in Konkan & Guhagar | Aaple Guhagar', 'Discover sample Alphonso mango orchards in Guhagar, Hedavi, Dapoli, and Chiplun.'),
  ('bungalows-villas', 'Bungalows & Villas', 'बंगले आणि व्हिला', 'Laterite-and-teak homes nestled in coconut groves', 'Bespoke coastal bungalows, heritage Konkan homes, and independent resale villas framed by palms and laterite walls.', '/images/cat-luxury-bungalow.jpg', 3, true, 'Bungalow for Sale in Guhagar | Coastal Villas | Aaple Guhagar', 'Browse sample coastal bungalows and laterite-and-teak villas in Guhagar, Konkan.'),
  ('sea-view-properties', 'Sea View Properties', 'समुद्र दृश्य मालमत्ता', 'Cliffside horizons above the Arabian Sea', 'Elevated headlands, coastal estates, and ocean-facing plots overlooking the quiet coves of Hedavi, Velneshwar, and Anjanvel.', '/images/cat-sea-view.jpg', 4, true, 'Sea View Land in Konkan & Guhagar | Aaple Guhagar', 'Curated sample sea view land parcels overlooking the Arabian Sea across Konkan.'),
  ('houses', 'Houses', 'घरे', 'Traditional tiled-roof family residences', 'Independent resale village homes featuring shaded verandahs and private fruit-tree compounds.', '/images/cat-luxury-bungalow.jpg', 5, false, 'Independent Houses in Guhagar | Aaple Guhagar', 'Sample independent Konkan homes and resale houses in Guhagar.'),
  ('commercial-properties', 'Commercial Properties', 'व्यावसायिक मालमत्ता', 'Road-facing hospitality & retail frontage', 'Main-road and beach-corridor parcels suited to boutique homestays, cafes, and coastal commercial enterprise.', '/images/hero-guhagar-coast.jpg', 6, false, 'Commercial Property in Guhagar | Aaple Guhagar', 'Sample commercial land and hospitality opportunities in Guhagar.'),
  ('investment-properties', 'Investment Properties', 'गुंतवणूक मालमत्ता', 'Patient coastal land banking & acreage', 'Larger tracts and strategically positioned valley holdings curated for long-term Konkan appreciation.', '/images/cat-agricultural-land.jpg', 7, false, 'Konkan Investment Land & Properties | Aaple Guhagar', 'Sample land investment opportunities in Ratnagiri and Konkan.')
on conflict (slug) do nothing;

insert into public.locations (slug, name, marathi_name, taluka, district, tagline, description, distance_note, image_url, sort_order, show_on_home) values
  ('guhagar', 'Guhagar', 'गुहागर', 'Guhagar', 'Ratnagiri', 'Temple town & calm six-kilometre shoreline', 'Taluka center uniting an unspoiled sandy shoreline, Vyadeshwar heritage precinct, and deep coconut valleys.', 'Taluka Headquarters', '/images/loc-guhagar.jpg', 1, true),
  ('hedavi', 'Hedavi', 'हेदवी', 'Guhagar', 'Ratnagiri', 'Sculpted red-laterite cliffs & sea coves', 'Coastal hamlet framed by dramatic basalt-laterite headlands and tranquil orchards.', '~21 km south of Guhagar', '/images/loc-hedavi.jpg', 2, true),
  ('velneshwar', 'Velneshwar', 'वेलणेश्वर', 'Guhagar', 'Ratnagiri', 'Curved palm-lined bay & calm cove', 'Crescent beach destination sought after for coastal villas and boutique retreats.', '~18 km south of Guhagar', '/images/loc-velneshwar.jpg', 3, true),
  ('anjanvel', 'Anjanvel', 'अंजनवेल', 'Guhagar', 'Ratnagiri', 'Lighthouse bluff over Dabhol creek', 'Elevated headland connecting Guhagar with historic lighthouse panoramas and Vashishti waters.', '~15 km north of Guhagar', '/images/loc-anjanvel.jpg', 4, true),
  ('asgoli', 'Asgoli', 'असगोली', 'Guhagar', 'Ratnagiri', 'Quiet cove & gentle orchard slopes', 'Low-density coastal settlement balancing quiet shoreline character with gentle hill slopes.', '~7 km south of Guhagar', '/images/loc-asgoli.jpg', 5, true),
  ('chiplun', 'Chiplun', 'चिपळूण', 'Chiplun', 'Ratnagiri', 'Sahyadri foothills & Vashishti valley hub', 'Major railway and highway gateway linking Mumbai–Goa corridor with coastal Guhagar.', '~42 km inland via SH-78', '/images/cat-agricultural-land.jpg', 6, true),
  ('dapoli', 'Dapoli', 'दापोली', 'Dapoli', 'Ratnagiri', 'Cooler coastal plateau & mango belt', 'Renowned university town and second-home corridor surrounded by Alphonso estates.', '~45 km north via ferry', '/images/loc-dapoli.jpg', 7, true)
on conflict (slug) do nothing;

insert into public.seo_pages (route_path, page_label, meta_title, meta_description, og_image_url) values
  ('/', 'Home', 'Aaple Guhagar | Konkan Property, Land & Coastal Realty', 'Discover sample agricultural land, mango orchards, bungalows, and sea view properties in Guhagar and across Konkan.', '/images/hero-guhagar-coast.jpg'),
  ('/properties', 'All Properties', 'All Konkan Properties | Guhagar Land & Villas', 'Search and filter listings across Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Chiplun, and Dapoli.', '/images/cat-sea-view.jpg'),
  ('/about', 'About Us', 'About Aaple Guhagar | Konkan Property Consultancy', 'Learn about Aaple Guhagar''s local Konkan property consultancy approach across buying, selling, and resale.', '/images/loc-guhagar.jpg'),
  ('/services', 'Services', 'Konkan Property Services | Buying, Selling & Site Visits', 'Explore property sourcing, resale marketing, guided site visits, and documentation coordination services.', '/images/cat-luxury-bungalow.jpg'),
  ('/sell-property', 'Sell Your Property', 'List Your Konkan Property | Aaple Guhagar', 'Submit your Guhagar or Konkan land, orchard, or coastal villa for consultancy review.', '/images/cat-agricultural-land.jpg'),
  ('/contact', 'Contact Us', 'Contact Aaple Guhagar | Guhagar Realty Consultancy', 'Reach our Konkan property desk for enquiries, site visits, and resale discussions.', '/images/loc-velneshwar.jpg')
on conflict (route_path) do nothing;

insert into public.properties (
  id, property_code, slug, title, short_description, description, category_slug,
  district, taluka, village, full_address, location_slug, price_inr, price_label,
  is_price_negotiable, area_value, area_unit, area_display_note, land_type,
  transaction_type, status, is_published, is_featured, is_demo, road_access,
  road_access_note, water_availability, water_note, electricity_availability,
  electricity_note, sea_view, distance_to_beach, ownership_summary, public_documents,
  amenities, highlights, cover_image_url, gallery_images, google_maps_link,
  seo_title, seo_description, sort_order
) values
  (
    '11111111-1111-4111-8111-111111110001', 'AG-001', 'sample-cliffside-sea-view-acreage-hedavi',
    'Sample Cliffside Sea-View Land Parcel, Hedavi',
    'Illustrative demo listing showcasing an elevated red-laterite plateau overlooking the Arabian Sea near Hedavi headlands.',
    E'IMPORTANT — SAMPLE DEMO LISTING: Replace images, exact pricing, and verified records inside /admin before going live.\n\nPositioned on a gentle coastal plateau framed by casuarina and coconut foliage, this demonstration parcel highlights panoramic western sea orientation, sunset views, and access toward Hedavi village lanes.',
    'sea-view-properties', 'Ratnagiri', 'Guhagar', 'Hedavi', 'Near Hedavi Headland Road, Taluka Guhagar, District Ratnagiri', 'hedavi',
    18500000, '₹ 1.85 Cr (Sample)', true, 2.5, 'Acre', 'Illustrative area', 'Coastal Agricultural / Plateau (Demo)',
    'Sale', 'available', true, true, true, true, 'Demo note: Gram Panchayat tar road approach',
    true, 'Demo note: Open well feasibility noted', true, 'Demo note: Pole line near approach lane',
    true, 'Approx. 1.2 km (Sample)',
    'Sample entry only. Ownership details, encumbrance status, and revenue records are shared solely after verification.',
    '[{"label":"7/12 Extract (Satbara)","status":"Placeholder — shared upon verification","visible":true},{"label":"8A Holding Summary","status":"Placeholder — on request","visible":true},{"label":"Zone / CRZ Clarification","status":"Pending independent survey (demo)","visible":true}]'::jsonb,
    '["Panoramic western sea horizon","Gentle sloped plateau terrain","Natural laterite perimeter edge","Proximity to Hedavi coastline"]'::jsonb,
    '["Sample record ready to edit in /admin","Unobstructed evening light orientation"]'::jsonb,
    '/images/cat-sea-view.jpg', '["/images/cat-sea-view.jpg","/images/loc-hedavi.jpg","/images/hero-guhagar-coast.jpg"]'::jsonb,
    'https://maps.google.com/?q=Hedavi,Guhagar,Maharashtra',
    'Sample Sea View Land in Hedavi, Guhagar (Demo)', 'Sample sea view land listing in Hedavi, Guhagar.', 1
  ),
  (
    '11111111-1111-4111-8111-111111110002', 'AG-002', 'sample-alphonso-mango-orchard-guhagar-ridge',
    'Sample Alphonso Mango Orchard, Guhagar Ridge',
    'Demo orchard listing demonstrating mature Hapus plantation details, soil notes, and seasonal water infrastructure fields.',
    E'IMPORTANT — SAMPLE DEMO LISTING: Replace tree counts, yield history, and pricing with verified owner data before going live.\n\nThis sample listing models a mature Alphonso (Hapus) mango orchard situated on sunlit laterite terraces inland from Guhagar beach.',
    'mango-orchards', 'Ratnagiri', 'Guhagar', 'Guhagar', 'Guhagar Ridge Approach, Taluka Guhagar, District Ratnagiri', 'guhagar',
    9200000, '₹ 92 Lakh (Sample)', true, 3.0, 'Acre', 'Sample plantation block', 'Horticultural / Orchard Land (Demo)',
    'Resale', 'available', true, true, true, true, 'Demo note: All-season kachha-laterite road',
    true, 'Demo note: Borewell & storage tank example', true, 'Demo note: Agricultural line nearby',
    false, 'Approx. 6.5 km (Sample)',
    'Sample resale orchard record. No real seller title or yield guarantee is represented here.',
    '[{"label":"7/12 Extract (Satbara)","status":"Placeholder — verification required","visible":true},{"label":"Boundary Map","status":"Placeholder — site visit handout","visible":true}]'::jsonb,
    '["Laterite-lined orchard walkways","Natural slope drainage","Peaceful green valley backdrop"]'::jsonb,
    '["Illustrative Hapus mango orchard template","Easy access from Guhagar–Chiplun road"]'::jsonb,
    '/images/cat-mango-orchard.jpg', '["/images/cat-mango-orchard.jpg","/images/cat-agricultural-land.jpg","/images/loc-guhagar.jpg"]'::jsonb,
    'https://maps.google.com/?q=Guhagar,Maharashtra',
    'Sample Mango Orchard in Guhagar, Konkan (Demo)', 'Sample Alphonso mango orchard listing in Guhagar.', 2
  ),
  (
    '11111111-1111-4111-8111-111111110003', 'AG-003', 'sample-laterite-teak-coastal-villa-velneshwar',
    'Sample Laterite & Teak Coastal Villa, Velneshwar',
    'Demo architectural villa listing highlighting red laterite masonry, Mangalore roof tiles, and deep shaded teak verandah.',
    E'IMPORTANT — SAMPLE DEMO LISTING: Architectural imagery and pricing are illustrative placeholders for demonstrating bungalow and resale villa listings.\n\nSet inside a palm-shaded compound near Velneshwar bay, this sample residence embodies timeless Konkan materiality.',
    'bungalows-villas', 'Ratnagiri', 'Guhagar', 'Velneshwar', 'Velneshwar Bay Lane, Taluka Guhagar, District Ratnagiri', 'velneshwar',
    14500000, '₹ 1.45 Cr (Sample)', true, 3200, 'Sq. Ft.', 'Sample built-up area', 'Residential Villa (Demo)',
    'Resale', 'available', true, true, true, true, 'Demo note: Paved village coastal lane',
    true, 'Demo note: Private well & overhead tank', true, 'Demo note: Three-phase metered connection',
    true, 'Approx. 800 m (Sample)',
    'Sample resale home placeholder. Approved building plans must be confirmed per live listing.',
    '[{"label":"Grampanchayat House Record","status":"Placeholder — demo status","visible":true},{"label":"Sanctioned Plan","status":"On request after site visit (demo)","visible":true}]'::jsonb,
    '["Dressed laterite (chira) facade","Burma teak verandah columns","Landscaped coconut yard","Covered parking court"]'::jsonb,
    '["Editorial gallery showcase ready","Short walk to Velneshwar crescent bay"]'::jsonb,
    '/images/cat-luxury-bungalow.jpg', '["/images/cat-luxury-bungalow.jpg","/images/loc-velneshwar.jpg"]'::jsonb,
    'https://maps.google.com/?q=Velneshwar,Guhagar,Maharashtra',
    'Sample Bungalow & Villa in Velneshwar, Guhagar (Demo)', 'Sample coastal laterite-and-teak villa listing in Velneshwar.', 3
  ),
  (
    '11111111-1111-4111-8111-111111110005', 'AG-004', 'sample-fertile-valley-farmland-chiplun',
    'Sample Fertile Valley Farmland, Chiplun Belt',
    'Demo multi-acre agricultural estate along the Sahyadri foothills corridor connecting Mumbai–Goa Highway with Guhagar.',
    'IMPORTANT — SAMPLE DEMO LISTING: Illustrative agricultural listing near Chiplun showing inland Ratnagiri taluka coverage.',
    'agricultural-land', 'Ratnagiri', 'Chiplun', 'Chiplun', 'SH-78 Feeder Corridor, Taluka Chiplun, District Ratnagiri', 'chiplun',
    6500000, '₹ 65 Lakh (Sample)', true, 4.0, 'Acre', 'Illustrative valley acreage', 'Agricultural Land (Demo)',
    'Sale', 'available', true, false, true, true, 'Demo note: District road feeder lane',
    true, 'Demo note: Seasonal stream proximity', false, 'Demo note: Extension required (~400m)',
    false, 'Approx. 42 km inland (Sample)',
    'Sample inland farmland entry. Legal due diligence is coordinated independently.',
    '[{"label":"7/12 Extract (Satbara)","status":"Placeholder — shared on request","visible":true}]'::jsonb,
    '["Rich red alluvial soil","Scenic Sahyadri hill backdrop","Highway corridor access"]'::jsonb,
    '["Demonstrates Chiplun taluka filtering"]'::jsonb,
    '/images/cat-agricultural-land.jpg', '["/images/cat-agricultural-land.jpg"]'::jsonb,
    'https://maps.google.com/?q=Chiplun,Maharashtra',
    'Sample Agricultural Land in Chiplun (Demo)', 'Sample Konkan valley farmland listing near Chiplun.', 4
  ),
  (
    '11111111-1111-4111-8111-111111110006', 'AG-005', 'sample-headland-estate-anjanvel',
    'Sample Creek & Sea-Bluff Estate, Anjanvel',
    'Demo coastal headland parcel near Anjanvel lighthouse looking out toward Dabhol creek and the Arabian Sea.',
    'IMPORTANT — SAMPLE DEMO LISTING: Placeholder record demonstrating lighthouse-corridor sea view holdings in Anjanvel.',
    'sea-view-properties', 'Ratnagiri', 'Guhagar', 'Anjanvel', 'Anjanvel Lighthouse Road, Taluka Guhagar, District Ratnagiri', 'anjanvel',
    11200000, '₹ 1.12 Cr (Sample)', false, 30, 'Guntha', 'Sample headland holding', 'Coastal Land / Bluff (Demo)',
    'Resale', 'reserved', true, false, true, true, 'Demo note: Blacktop village road nearby',
    true, 'Demo note: Gram water supply nearby', true, 'Demo note: Overhead transformer in village',
    true, 'Approx. 1.0 km (Sample)',
    'Sample reserved-status listing demonstrating availability filters.',
    '[{"label":"7/12 Extract (Satbara)","status":"Placeholder — demo status","visible":true}]'::jsonb,
    '["Estuary & ocean horizon views","Near Dabhol ferry approach","Quiet village ambience"]'::jsonb,
    '["Demonstrates Reserved status badge"]'::jsonb,
    '/images/loc-anjanvel.jpg', '["/images/loc-anjanvel.jpg","/images/cat-sea-view.jpg"]'::jsonb,
    'https://maps.google.com/?q=Anjanvel,Guhagar,Maharashtra',
    'Sample Headland Property in Anjanvel (Demo)', 'Sample estuary and sea-view property listing near Anjanvel.', 5
  ),
  (
    '11111111-1111-4111-8111-111111110007', 'AG-006', 'sample-plateau-orchard-dapoli',
    'Sample Mixed Mango & Cashew Orchard, Dapoli',
    'Demo plateau plantation listing in Dapoli taluka ideal for eco-retreat enthusiasts or orchard stewards.',
    'IMPORTANT — SAMPLE DEMO LISTING: Placeholder listing representing Dapoli''s cool coastal plateau orchards.',
    'mango-orchards', 'Ratnagiri', 'Dapoli', 'Dapoli', 'Dapoli Plateau Road, Taluka Dapoli, District Ratnagiri', 'dapoli',
    7800000, '₹ 78 Lakh (Sample)', true, 2.0, 'Acre', 'Sample orchard acreage', 'Orchard / Agricultural (Demo)',
    'Sale', 'available', true, false, true, true, 'Demo note: Gram panchayat access road',
    true, 'Demo note: Rainwater harvesting contour', true, 'Demo note: Available at road edge',
    false, 'Approx. 11 km (Sample)',
    'Sample Dapoli orchard record pending real seller onboarding.',
    '[{"label":"7/12 Extract (Satbara)","status":"Placeholder — demo status","visible":true}]'::jsonb,
    '["Elevated plateau microclimate","Mixed cashew & mango grove","Quiet rural setting"]'::jsonb,
    '["Illustrates Dapoli taluka filter coverage"]'::jsonb,
    '/images/loc-dapoli.jpg', '["/images/loc-dapoli.jpg","/images/cat-mango-orchard.jpg"]'::jsonb,
    'https://maps.google.com/?q=Dapoli,Maharashtra',
    'Sample Mango Orchard in Dapoli (Demo)', 'Sample Dapoli mixed mango and cashew orchard listing.', 6
  ),
  (
    '11111111-1111-4111-8111-111111110009', 'AG-007', 'sample-sold-heritage-house-velneshwar',
    'Sample Heritage Courtyard House, Velneshwar',
    'Demo archived sold listing showing how completed Konkan transactions appear in admin metrics and status filters.',
    'IMPORTANT — SAMPLE DEMO LISTING: Marked Sold purely to demonstrate status tracking and Admin Dashboard metrics.',
    'houses', 'Ratnagiri', 'Guhagar', 'Velneshwar', 'Velneshwar Village Precinct, Taluka Guhagar, District Ratnagiri', 'velneshwar',
    5400000, 'Sold (Sample)', false, 1850, 'Sq. Ft.', 'Sample tiled-roof home', 'Village Residential House (Demo)',
    'Resale', 'sold', true, false, true, true, 'Demo note: Village lane',
    true, 'Demo note: Traditional well', true, 'Demo note: Single-phase connection',
    false, 'Approx. 650 m (Sample)',
    'Sample sold listing placeholder.',
    '[]'::jsonb,
    '["Deep shaded osari verandah","Mangalore clay-tile roof","Mature fruit trees"]'::jsonb,
    '["Demonstrates Sold status workflow"]'::jsonb,
    '/images/cat-luxury-bungalow.jpg', '["/images/cat-luxury-bungalow.jpg"]'::jsonb,
    null,
    'Sample Sold Konkan House, Velneshwar (Demo)', 'Sample archived sold house record.', 7
  )
on conflict (slug) do nothing;

select setval('public.property_code_seq', greatest((select coalesce(max(cast(substring(property_code from 4) as int)), 0) from public.properties where property_code ~ '^AG-[0-9]+$'), 7));

-- Sync normalized property_images rows from seeded listings
insert into public.property_images (property_id, image_url, alt_text, is_cover, sort_order)
select p.id, img.val, p.title, (img.val = p.cover_image_url), (img.ord - 1)
from public.properties p,
     jsonb_array_elements_text(p.gallery_images) with ordinality as img(val, ord)
where not exists (select 1 from public.property_images pi where pi.property_id = p.id);

insert into public.testimonials (author_name, author_location, property_context, quote, is_demo, is_published, sort_order)
select * from (values
  ('Sample Client Entry A', 'Pune (Placeholder)', 'Mango Orchard Enquiry — Guhagar', 'Placeholder testimonial text demonstrating layout and typography. Replace with verified client feedback inside /admin before launch.', true, true, 1),
  ('Sample Client Entry B', 'Mumbai (Placeholder)', 'Coastal Property — Velneshwar', 'Clearly labeled demo review entry. Genuine buyer and seller testimonials can be published or removed at any time from /admin.', true, true, 2),
  ('Sample Client Entry C', 'Thane (Placeholder)', 'Laterite Villa Resale — Asgoli', 'Demo consultancy note illustrating spacing. No fabricated claims are displayed on live inventory.', true, true, 3)
) as v(author_name, author_location, property_context, quote, is_demo, is_published, sort_order)
where not exists (select 1 from public.testimonials);
