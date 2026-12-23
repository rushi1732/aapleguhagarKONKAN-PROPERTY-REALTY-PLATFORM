export type AreaUnit = "Guntha" | "Acre" | "Sq. Ft.";
export type TransactionType = "Sale" | "Resale";
export type PropertyStatus = "available" | "reserved" | "sold";
export type EnquiryType = "property" | "site_visit" | "whatsapp" | "general";
export type EnquiryStatus =
  | "new"
  | "contacted"
  | "visit_scheduled"
  | "closed"
  | "archived";
export type SubmissionStatus = "pending" | "reviewing" | "approved" | "declined";

export interface PublicDocumentItem {
  label: string;
  status: string;
  visible: boolean;
}

export interface PropertyCategory {
  id: string;
  slug: string;
  name: string;
  marathi_label: string | null;
  tagline: string;
  description: string;
  hero_image_url: string;
  sort_order: number;
  show_on_home: boolean;
  is_active: boolean;
  seo_title: string | null;
  seo_description: string | null;
  seo_content?: string;
}

export interface KonkanLocation {
  id: string;
  slug: string;
  name: string;
  marathi_name: string | null;
  taluka: string;
  district: string;
  tagline: string;
  description: string;
  distance_note: string;
  image_url: string;
  sort_order: number;
  show_on_home: boolean;
  is_active: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_content?: string;
}

export interface Property {
  id: string;
  property_code: string;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  category_slug: string;
  district: string;
  taluka: string;
  village: string;
  full_address?: string;
  location_slug: string | null;
  price_inr: number;
  price_label: string | null;
  is_price_negotiable: boolean;
  area_value: number;
  area_unit: AreaUnit;
  area_display_note: string | null;
  land_type: string;
  transaction_type: TransactionType;
  status: PropertyStatus;
  is_published: boolean;
  is_featured: boolean;
  is_demo: boolean;
  road_access: boolean;
  road_access_note: string;
  water_availability: boolean;
  water_note: string;
  electricity_availability: boolean;
  electricity_note: string;
  sea_view: boolean;
  distance_to_beach: string | null;
  ownership_summary: string;
  public_documents: PublicDocumentItem[];
  amenities: string[];
  highlights: string[];
  cover_image_url: string;
  gallery_images: string[];
  video_urls: string[];
  google_maps_embed_url: string | null;
  google_maps_link: string | null;
  seo_title: string | null;
  seo_description: string | null;
  focus_keyword?: string;
  canonical_url?: string | null;
  meta_robots?: string;
  cover_image_alt?: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  reference_code: string;
  property_id: string | null;
  property_code: string | null;
  property_title: string | null;
  customer_name: string;
  phone_number: string;
  email: string | null;
  enquiry_type: EnquiryType;
  preferred_date: string | null;
  message: string;
  status: EnquiryStatus;
  internal_notes: string;
  source_page: string;
  created_at: string;
  updated_at: string;
}

export interface SiteVisit {
  id: string;
  reference_code: string;
  enquiry_id: string | null;
  property_id: string | null;
  property_code: string | null;
  property_title: string | null;
  visitor_name: string;
  phone_number: string;
  email: string | null;
  preferred_date: string | null;
  preferred_slot: string;
  status: "requested" | "confirmed" | "completed" | "cancelled";
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface SellerSubmission {
  id: string;
  reference_code: string;
  owner_name: string;
  mobile_number: string;
  email?: string | null;
  property_category: string;
  village: string;
  property_area: string;
  expected_price: string;
  description: string;
  additional_info: string;
  photo_paths: string[];
  status: SubmissionStatus;
  internal_notes: string;
  created_at: string;
  updated_at: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_location: string;
  property_context: string;
  quote: string;
  is_demo: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  linkedin?: string;
}

export interface SiteSettings {
  id: number;
  brand_name: string;
  tagline: string;
  whatsapp_number: string;
  phone_display: string;
  email: string;
  office_address: string;
  office_hours: string;
  social_links: SocialLinks;
  hero_eyebrow: string;
  hero_headline: string;
  hero_subtitle: string;
  hero_image_url: string;
  hero_video_url: string;
  cta_headline: string;
  cta_image_url: string;
  demo_banner_enabled: boolean;
  default_seo_title: string;
  default_seo_description: string;
  google_site_verification?: string;
  ga4_measurement_id?: string;
  default_og_image_url?: string;
  robots_disallow_paths?: string;
  updated_at: string;
}

export interface SeoArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body_markdown: string;
  category: string;
  reading_time: string;
  cover_image_url: string;
  cover_image_alt: string;
  focus_keyword: string;
  seo_title: string | null;
  seo_description: string | null;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface SeoPageConfig {
  route_path: string;
  page_label: string;
  meta_title: string;
  meta_description: string;
  og_image_url: string;
}

export interface PropertyFilterParams {
  category?: string;
  district?: string;
  taluka?: string;
  village?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  areaUnit?: AreaUnit | "";
  roadAccess?: boolean;
  seaView?: boolean;
  availability?: PropertyStatus | "all";
  sort?: "newest" | "price_asc" | "price_desc";
  q?: string;
}

export interface DashboardMetrics {
  totalProperties: number;
  activeListings: number;
  soldProperties: number;
  featuredProperties: number;
  totalEnquiries: number;
  pendingEnquiries: number;
  totalSiteVisits: number;
  pendingSellerSubmissions: number;
}

export interface DemoDatabase {
  property_categories: PropertyCategory[];
  locations: KonkanLocation[];
  properties: Property[];
  property_internal_notes: Record<
    string,
    { private_document_notes: string; owner_contact_private: string }
  >;
  enquiries: Enquiry[];
  seller_submissions: SellerSubmission[];
  testimonials: Testimonial[];
  site_settings: SiteSettings;
  seo_pages: SeoPageConfig[];
  counters: {
    property_code: number;
    enquiry_ref: number;
    submission_ref: number;
  };
}
