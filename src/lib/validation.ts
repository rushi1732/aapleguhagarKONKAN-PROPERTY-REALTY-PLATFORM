import { z } from "zod";

const safeUrlOrPath = z
  .string()
  .trim()
  .refine(
    (val) =>
      val === "" ||
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://"),
    "Must be a valid relative path or http(s) URL"
  );

export const enquirySchema = z.object({
  property_id: z.string().uuid().optional().nullable().or(z.literal("")),
  property_code: z.string().max(40).optional().nullable(),
  property_title: z.string().max(200).optional().nullable(),
  customer_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120),
  phone_number: z
    .string()
    .trim()
    .regex(/^[+0-9\s-]{7,20}$/, "Enter a valid mobile or WhatsApp number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal(""))
    .nullable(),
  enquiry_type: z
    .enum(["property", "site_visit", "whatsapp", "general"])
    .default("general"),
  preferred_date: z.string().optional().nullable(),
  message: z.string().trim().max(2000).default(""),
  source_page: z.string().trim().max(200).default("/"),
});

export const sellerSubmissionSchema = z.object({
  owner_name: z
    .string()
    .trim()
    .min(2, "Please enter the owner name.")
    .max(120),
  mobile_number: z
    .string()
    .trim()
    .regex(/^[+0-9\s-]{7,20}$/, "Enter a valid mobile number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .optional()
    .or(z.literal(""))
    .nullable(),
  property_category: z.string().trim().min(2, "Select a property category.").max(80),
  village: z.string().trim().min(2, "Enter the village or locality.").max(120),
  property_area: z.string().trim().min(1, "Specify total area (e.g. 20 Guntha).").max(80),
  expected_price: z.string().trim().min(1, "Enter your expected price range.").max(80),
  description: z.string().trim().max(3000).default(""),
  additional_info: z.string().trim().max(2000).default(""),
  photo_paths: z.array(safeUrlOrPath).max(8).default([]),
});

export const propertyInputSchema = z.object({
  property_code: z.string().trim().max(40).optional(),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  title: z.string().trim().min(3, "Title is required.").max(180),
  short_description: z.string().trim().max(500).default(""),
  description: z.string().trim().max(8000).default(""),
  category_slug: z.string().trim().min(2).max(80),
  district: z.string().trim().min(2).max(80).default("Ratnagiri"),
  taluka: z.string().trim().min(2).max(80).default("Guhagar"),
  village: z.string().trim().min(2).max(120),
  full_address: z.string().trim().max(400).default(""),
  location_slug: z.string().trim().max(80).optional().nullable(),
  price_inr: z.coerce.number().min(0).max(99999999999),
  price_label: z.string().trim().max(80).optional().nullable(),
  is_price_negotiable: z.boolean().default(true),
  area_value: z.coerce.number().positive("Area must be greater than zero."),
  area_unit: z.enum(["Guntha", "Acre", "Sq. Ft."]),
  area_display_note: z.string().trim().max(100).optional().nullable(),
  land_type: z.string().trim().max(120).default(""),
  transaction_type: z.enum(["Sale", "Resale"]).default("Sale"),
  status: z.enum(["available", "reserved", "sold"]).default("available"),
  is_published: z.boolean().default(false),
  is_featured: z.boolean().default(false),
  is_demo: z.boolean().default(true),
  road_access: z.boolean().default(false),
  road_access_note: z.string().trim().max(240).default(""),
  water_availability: z.boolean().default(false),
  water_note: z.string().trim().max(240).default(""),
  electricity_availability: z.boolean().default(false),
  electricity_note: z.string().trim().max(240).default(""),
  sea_view: z.boolean().default(false),
  distance_to_beach: z.string().trim().max(120).optional().nullable(),
  ownership_summary: z.string().trim().max(600).default(""),
  public_documents: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(120),
        status: z.string().trim().min(1).max(160),
        visible: z.boolean().default(true),
      })
    )
    .default([]),
  amenities: z.array(z.string().trim().min(1).max(100)).default([]),
  highlights: z.array(z.string().trim().min(1).max(200)).default([]),
  cover_image_url: safeUrlOrPath.default(""),
  gallery_images: z.array(safeUrlOrPath).max(20).default([]),
  video_urls: z.array(safeUrlOrPath).max(6).default([]),
  google_maps_embed_url: safeUrlOrPath.optional().nullable(),
  google_maps_link: safeUrlOrPath.optional().nullable(),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  focus_keyword: z.string().trim().max(120).optional(),
  canonical_url: safeUrlOrPath.optional().nullable(),
  meta_robots: z.enum(["index,follow", "noindex,follow", "noindex,nofollow"]).optional(),
  cover_image_alt: z.string().trim().max(220).optional(),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  private_document_notes: z.string().trim().max(4000).optional(),
  owner_contact_private: z.string().trim().max(300).optional(),
});

export const siteSettingsSchema = z.object({
  brand_name: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(2).max(180),
  whatsapp_number: z.string().trim().regex(/^[0-9]{10,15}$/, "Digits only including country code (e.g. 919579853731)."),
  phone_display: z.string().trim().max(60),
  email: z.string().trim().email(),
  office_address: z.string().trim().max(400),
  office_hours: z.string().trim().max(160),
  social_links: z
    .object({
      instagram: safeUrlOrPath.optional(),
      facebook: safeUrlOrPath.optional(),
      youtube: safeUrlOrPath.optional(),
      linkedin: safeUrlOrPath.optional(),
    })
    .default({}),
  hero_eyebrow: z.string().trim().max(100),
  hero_headline: z.string().trim().max(160),
  hero_subtitle: z.string().trim().max(400),
  hero_image_url: safeUrlOrPath,
  hero_video_url: safeUrlOrPath.default(""),
  cta_headline: z.string().trim().max(160),
  cta_image_url: safeUrlOrPath,
  demo_banner_enabled: z.boolean().default(true),
  default_seo_title: z.string().trim().max(160),
  default_seo_description: z.string().trim().max(320),
  google_site_verification: z.string().trim().max(200).optional(),
  ga4_measurement_id: z.string().trim().max(40).optional(),
  default_og_image_url: safeUrlOrPath.optional(),
  robots_disallow_paths: z.string().trim().max(1000).optional(),
});

export const categorySchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(80),
  marathi_label: z.string().trim().max(80).optional().nullable(),
  tagline: z.string().trim().max(160).default(""),
  description: z.string().trim().max(1000).default(""),
  hero_image_url: safeUrlOrPath.default(""),
  sort_order: z.coerce.number().int().min(0).default(0),
  show_on_home: z.boolean().default(false),
  is_active: z.boolean().default(true),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  seo_content: z.string().trim().max(4000).optional(),
});

export const locationSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/),
  name: z.string().trim().min(2).max(80),
  marathi_name: z.string().trim().max(80).optional().nullable(),
  taluka: z.string().trim().min(2).max(80),
  district: z.string().trim().min(2).max(80).default("Ratnagiri"),
  tagline: z.string().trim().max(160).default(""),
  description: z.string().trim().max(1000).default(""),
  distance_note: z.string().trim().max(100).default(""),
  image_url: safeUrlOrPath.default(""),
  sort_order: z.coerce.number().int().min(0).default(0),
  show_on_home: z.boolean().default(true),
  is_active: z.boolean().default(true),
  seo_title: z.string().trim().max(160).optional().nullable(),
  seo_description: z.string().trim().max(320).optional().nullable(),
  seo_content: z.string().trim().max(4000).optional(),
});

export const testimonialSchema = z.object({
  author_name: z.string().trim().min(2).max(120),
  author_location: z.string().trim().max(120).default(""),
  property_context: z.string().trim().max(160).default(""),
  quote: z.string().trim().min(10).max(1200),
  is_demo: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.coerce.number().int().min(0).default(0),
});

export const seoPageSchema = z.object({
  route_path: z.string().trim().startsWith("/"),
  page_label: z.string().trim().min(2).max(80),
  meta_title: z.string().trim().min(2).max(160),
  meta_description: z.string().trim().min(2).max(320),
  og_image_url: safeUrlOrPath.default("/images/hero-guhagar-coast.png"),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "visit_scheduled", "closed", "archived"]),
  internal_notes: z.string().trim().max(4000).default(""),
});

export const submissionUpdateSchema = z.object({
  status: z.enum(["pending", "reviewing", "approved", "declined"]),
  internal_notes: z.string().trim().max(4000).default(""),
});

export const siteVisitUpdateSchema = z.object({
  status: z.enum(["requested", "confirmed", "completed", "cancelled"]),
  preferred_date: z.string().optional().nullable(),
  preferred_slot: z.string().trim().max(80).optional(),
  notes: z.string().trim().max(4000).default(""),
});
