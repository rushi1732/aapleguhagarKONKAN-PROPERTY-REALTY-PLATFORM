import crypto from "crypto";
import { cache } from "react";
import { isSupabaseConfigured } from "./env";
import { areaToSqFt, slugify } from "./format";
import { mutateDemoDb, readDemoDb } from "./demo-db";
import { createSupabaseServerClient } from "./supabase/server";
import type {
  DashboardMetrics,
  Enquiry,
  EnquiryStatus,
  KonkanLocation,
  Property,
  PropertyCategory,
  PropertyFilterParams,
  SellerSubmission,
  SeoArticle,
  SeoPageConfig,
  SiteSettings,
  SiteVisit,
  SubmissionStatus,
  Testimonial,
} from "./types";

function matchesFilter(p: Property, filters: PropertyFilterParams): boolean {
  if (filters.category && filters.category !== "all") {
    if (p.category_slug !== filters.category) return false;
  }
  if (filters.district && filters.district !== "all") {
    if (p.district.toLowerCase() !== filters.district.toLowerCase()) return false;
  }
  if (filters.taluka && filters.taluka !== "all") {
    if (p.taluka.toLowerCase() !== filters.taluka.toLowerCase()) return false;
  }
  if (filters.village && filters.village !== "all") {
    if (p.village.toLowerCase() !== filters.village.toLowerCase()) return false;
  }
  if (filters.location && filters.location !== "all") {
    if (
      p.location_slug !== filters.location &&
      p.village.toLowerCase() !== filters.location.toLowerCase()
    ) {
      return false;
    }
  }
  if (typeof filters.minPrice === "number" && filters.minPrice > 0) {
    if (p.price_inr < filters.minPrice) return false;
  }
  if (typeof filters.maxPrice === "number" && filters.maxPrice > 0) {
    if (p.price_inr > filters.maxPrice) return false;
  }
  if (typeof filters.minArea === "number" && filters.minArea > 0) {
    const reqSqFt = areaToSqFt(filters.minArea, filters.areaUnit || "Guntha");
    const propSqFt = areaToSqFt(p.area_value, p.area_unit);
    if (propSqFt < reqSqFt) return false;
  }
  if (filters.roadAccess) {
    if (!p.road_access) return false;
  }
  if (filters.seaView) {
    if (!p.sea_view) return false;
  }
  if (filters.availability && filters.availability !== "all") {
    if (p.status !== filters.availability) return false;
  }
  if (filters.q && filters.q.trim()) {
    const needle = filters.q.trim().toLowerCase();
    const haystack = [
      p.property_code,
      p.title,
      p.village,
      p.taluka,
      p.district,
      p.category_slug,
      p.short_description,
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(needle)) return false;
  }
  return true;
}

function sortProperties(list: Property[], sort?: PropertyFilterParams["sort"]): Property[] {
  const copy = [...list];
  switch (sort) {
    case "price_asc":
      return copy.sort((a, b) => a.price_inr - b.price_inr);
    case "price_desc":
      return copy.sort((a, b) => b.price_inr - a.price_inr);
    case "newest":
    default:
      return copy.sort((a, b) => {
        if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }
}

/* ============================================================================
 * PUBLIC READERS
 * ============================================================================ */

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("website_settings")
      .select("*")
      .eq("id", 1)
      .single();
    if (data) return data as SiteSettings;
  }
  const db = await readDemoDb();
  return db.site_settings;
});

export async function getSeoPage(routePath: string): Promise<SeoPageConfig | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("seo_pages")
      .select("*")
      .eq("route_path", routePath)
      .maybeSingle();
    return (data as SeoPageConfig) || null;
  }
  const db = await readDemoDb();
  return db.seo_pages.find((s) => s.route_path === routePath) || null;
}

export async function getAllSeoPages(): Promise<SeoPageConfig[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from("seo_pages").select("*").order("route_path");
    return (data as SeoPageConfig[]) || [];
  }
  const db = await readDemoDb();
  return db.seo_pages;
}

export async function getCategories(includeInactive = false): Promise<PropertyCategory[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    let q = supabase.from("property_categories").select("*").order("sort_order");
    if (!includeInactive) q = q.eq("is_active", true);
    const { data } = await q;
    return (data as PropertyCategory[]) || [];
  }
  const db = await readDemoDb();
  return db.property_categories
    .filter((c) => includeInactive || c.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getCategoryBySlug(slug: string): Promise<PropertyCategory | null> {
  const categories = await getCategories(false);
  return categories.find((c) => c.slug === slug) || null;
}

export async function getLocations(includeInactive = false): Promise<KonkanLocation[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    let q = supabase.from("locations").select("*").order("sort_order");
    if (!includeInactive) q = q.eq("is_active", true);
    const { data } = await q;
    return (data as KonkanLocation[]) || [];
  }
  const db = await readDemoDb();
  return db.locations
    .filter((l) => includeInactive || l.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getLocationBySlug(slug: string): Promise<KonkanLocation | null> {
  const locations = await getLocations(false);
  return locations.find((l) => l.slug === slug) || null;
}

export async function getPublishedArticles(): Promise<SeoArticle[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("seo_articles")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    return (data as SeoArticle[]) || [];
  }
  return [];
}

export async function getArticleBySlug(slug: string): Promise<SeoArticle | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("seo_articles")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();
    return (data as SeoArticle) || null;
  }
  return null;
}

export async function getTestimonials(includeUnpublished = false): Promise<Testimonial[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    let q = supabase.from("testimonials").select("*").order("sort_order");
    if (!includeUnpublished) q = q.eq("is_published", true);
    const { data } = await q;
    return (data as Testimonial[]) || [];
  }
  const db = await readDemoDb();
  return db.testimonials
    .filter((t) => includeUnpublished || t.is_published)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getPublicProperties(
  filters: PropertyFilterParams = {}
): Promise<Property[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    let q = supabase.from("properties").select("*").eq("is_published", true);

    if (filters.category && filters.category !== "all") {
      q = q.eq("category_slug", filters.category);
    }
    if (filters.district && filters.district !== "all") {
      q = q.ilike("district", filters.district);
    }
    if (filters.taluka && filters.taluka !== "all") {
      q = q.ilike("taluka", filters.taluka);
    }
    if (filters.village && filters.village !== "all") {
      q = q.ilike("village", filters.village);
    }
    if (filters.location && filters.location !== "all") {
      q = q.eq("location_slug", filters.location);
    }
    if (typeof filters.minPrice === "number" && filters.minPrice > 0) {
      q = q.gte("price_inr", filters.minPrice);
    }
    if (typeof filters.maxPrice === "number" && filters.maxPrice > 0) {
      q = q.lte("price_inr", filters.maxPrice);
    }
    if (filters.roadAccess) q = q.eq("road_access", true);
    if (filters.seaView) q = q.eq("sea_view", true);
    if (filters.availability && filters.availability !== "all") {
      q = q.eq("status", filters.availability);
    }

    const { data } = await q;
    const rows = ((data as Property[]) || []).filter((p) => matchesFilter(p, filters));
    return sortProperties(rows, filters.sort);
  }

  const db = await readDemoDb();
  const filtered = db.properties
    .filter((p) => p.is_published)
    .filter((p) => matchesFilter(p, filters));
  return sortProperties(filtered, filters.sort);
}

export async function getFeaturedProperties(limit = 4): Promise<Property[]> {
  const all = await getPublicProperties({ sort: "newest" });
  const featured = all.filter((p) => p.is_featured && p.status !== "sold");
  return (featured.length > 0 ? featured : all).slice(0, limit);
}

export const getPropertyBySlug = cache(async (slugOrCode: string): Promise<Property | null> => {
  const trimmed = decodeURIComponent(slugOrCode).trim();
  const slugCandidates = new Set<string>();
  const codeCandidates = new Set<string>();

  if (trimmed) {
    slugCandidates.add(trimmed);
    slugCandidates.add(trimmed.toLowerCase());
    codeCandidates.add(trimmed);
    codeCandidates.add(trimmed.toUpperCase());
  }

  // Pattern 1: trailing AG-001 or AG001
  const agMatch = trimmed.match(/-(AG)-?(\d{1,6})$/i) || trimmed.match(/^(AG)-?(\d{1,6})$/i);
  if (agMatch) {
    codeCandidates.add(`${agMatch[1].toUpperCase()}-${agMatch[2].padStart(3, "0")}`);
    codeCandidates.add(`${agMatch[1].toUpperCase()}${agMatch[2]}`);
    const stripped = trimmed.replace(/-(?:AG)-?\d{1,6}$/i, "").replace(/^-|-$/g, "");
    if (stripped) slugCandidates.add(stripped.toLowerCase());
  }

  // Pattern 2: any custom trailing Property ID (e.g. "rushikesh-tawade-13511" -> code "13511", slug "rushikesh-tawade")
  const lastHyphen = trimmed.lastIndexOf("-");
  if (lastHyphen > 0 && lastHyphen < trimmed.length - 1) {
    const prefix = trimmed.slice(0, lastHyphen).replace(/^-|-$/g, "");
    const suffix = trimmed.slice(lastHyphen + 1);
    if (prefix) slugCandidates.add(prefix.toLowerCase());
    if (suffix) {
      codeCandidates.add(suffix);
      codeCandidates.add(suffix.toUpperCase());
    }
  }

  const safePattern = /^[a-zA-Z0-9-]+$/;
  const safeSlugs = Array.from(slugCandidates).filter((s) => safePattern.test(s));
  const safeCodes = Array.from(codeCandidates).filter((c) => safePattern.test(c));

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const orParts: string[] = [];
    if (safeSlugs.length > 0) orParts.push(`slug.in.(${safeSlugs.join(",")})`);
    if (safeCodes.length > 0) orParts.push(`property_code.in.(${safeCodes.join(",")})`);
    if (orParts.length === 0) return null;

    const { data } = await supabase
      .from("properties")
      .select("*")
      .eq("is_published", true)
      .or(orParts.join(","));

    const rows = (data as Property[]) || [];
    if (rows.length === 0) return null;

    const needleLower = trimmed.toLowerCase();
    return (
      rows.find((p) => p.slug.toLowerCase() === needleLower) ||
      rows.find((p) => p.property_code.toLowerCase() === needleLower) ||
      rows.find((p) => safeCodes.some((c) => c.toLowerCase() === p.property_code.toLowerCase())) ||
      rows.find((p) => safeSlugs.includes(p.slug.toLowerCase())) ||
      rows[0]
    );
  }

  const db = await readDemoDb();
  const needle = trimmed.toLowerCase();
  return (
    db.properties.find(
      (p) =>
        p.is_published &&
        (p.slug.toLowerCase() === needle ||
          p.property_code.toLowerCase() === needle ||
          safeSlugs.includes(p.slug.toLowerCase()) ||
          safeCodes.some((c) => c.toLowerCase() === p.property_code.toLowerCase()))
    ) || null
  );
});

export async function getPublicPropertiesPaginated(
  filters: PropertyFilterParams = {},
  page = 1,
  pageSize = 6
): Promise<{
  items: Property[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}> {
  const all = await getPublicProperties(filters);
  const safePageSize = Math.max(1, Math.min(24, pageSize));
  const total = all.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const currentPage = Math.max(1, Math.min(totalPages, page));
  const start = (currentPage - 1) * safePageSize;
  return {
    items: all.slice(start, start + safePageSize),
    total,
    page: currentPage,
    pageSize: safePageSize,
    totalPages,
  };
}

export async function getPropertyFilterOptions(): Promise<{
  districts: string[];
  talukas: string[];
  villages: string[];
}> {
  const props = await getPublicProperties();
  const districts = Array.from(new Set(props.map((p) => p.district))).sort();
  const talukas = Array.from(new Set(props.map((p) => p.taluka))).sort();
  const villages = Array.from(new Set(props.map((p) => p.village))).sort();
  return { districts, talukas, villages };
}

/* ============================================================================
 * PUBLIC WRITERS (Enquiries & Seller Submissions)
 * ============================================================================ */

export async function createEnquiry(
  input: Omit<
    Enquiry,
    "id" | "reference_code" | "status" | "internal_notes" | "created_at" | "updated_at"
  >
): Promise<{ reference_code: string }> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const enquiryId = crypto.randomUUID();
    const year = new Date().getFullYear();
    const refCode = `AGE-${year}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const { error } = await supabase.from("enquiries").insert({
      id: enquiryId,
      reference_code: refCode,
      property_id: input.property_id || null,
      property_code: input.property_code || null,
      property_title: input.property_title || null,
      customer_name: input.customer_name,
      phone_number: input.phone_number,
      email: input.email || null,
      enquiry_type: input.enquiry_type,
      preferred_date: input.preferred_date || null,
      message: input.message,
      source_page: input.source_page,
    });
    if (error) throw new Error(error.message);

    // Also log dedicated site_visits row when visitor requests a site visit
    if (input.enquiry_type === "site_visit") {
      const visitRef = `AGV-${year}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
      const { error: visitErr } = await supabase.from("site_visits").insert({
        reference_code: visitRef,
        enquiry_id: enquiryId,
        property_id: input.property_id || null,
        property_code: input.property_code || null,
        property_title: input.property_title || null,
        visitor_name: input.customer_name,
        phone_number: input.phone_number,
        email: input.email || null,
        preferred_date: input.preferred_date || null,
        notes: input.message,
      });
      if (visitErr) throw new Error(visitErr.message);
    }
    return { reference_code: refCode };
  }

  return mutateDemoDb((db) => {
    db.counters.enquiry_ref += 1;
    const year = new Date().getFullYear();
    const ref = `AGE-${year}-${String(db.counters.enquiry_ref).padStart(3, "0")}`;
    const now = new Date().toISOString();
    const row: Enquiry = {
      id: crypto.randomUUID(),
      reference_code: ref,
      property_id: input.property_id || null,
      property_code: input.property_code || null,
      property_title: input.property_title || null,
      customer_name: input.customer_name,
      phone_number: input.phone_number,
      email: input.email || null,
      enquiry_type: input.enquiry_type,
      preferred_date: input.preferred_date || null,
      message: input.message,
      status: "new",
      internal_notes: "",
      source_page: input.source_page,
      created_at: now,
      updated_at: now,
    };
    db.enquiries.unshift(row);
    return { reference_code: ref };
  });
}

export async function createSellerSubmission(
  input: Omit<
    SellerSubmission,
    "id" | "reference_code" | "status" | "internal_notes" | "created_at" | "updated_at"
  >
): Promise<{ reference_code: string }> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const year = new Date().getFullYear();
    const refCode = `AGS-${year}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const { error } = await supabase.from("seller_submissions").insert({
      reference_code: refCode,
      owner_name: input.owner_name,
      mobile_number: input.mobile_number,
      email: input.email || null,
      property_category: input.property_category,
      village: input.village,
      property_area: input.property_area,
      expected_price: input.expected_price,
      description: input.description,
      additional_info: input.additional_info,
      photo_paths: input.photo_paths,
    });
    if (error) throw new Error(error.message);
    return { reference_code: refCode };
  }

  return mutateDemoDb((db) => {
    db.counters.submission_ref += 1;
    const year = new Date().getFullYear();
    const ref = `AGS-${year}-${String(db.counters.submission_ref).padStart(3, "0")}`;
    const now = new Date().toISOString();
    db.seller_submissions.unshift({
      id: crypto.randomUUID(),
      reference_code: ref,
      ...input,
      status: "pending",
      internal_notes: "",
      created_at: now,
      updated_at: now,
    });
    return { reference_code: ref };
  });
}

/* ============================================================================
 * ADMIN READERS & WRITERS (Callers MUST verify admin session first!)
 * ============================================================================ */

export async function adminGetOverviewData(): Promise<{
  metrics: DashboardMetrics;
  recentEnquiries: Array<
    Pick<
      Enquiry,
      "id" | "customer_name" | "phone_number" | "property_code" | "status" | "created_at" | "enquiry_type"
    >
  >;
  recentSubmissions: Array<
    Pick<
      SellerSubmission,
      "id" | "owner_name" | "expected_price" | "village" | "property_category" | "status" | "reference_code" | "created_at"
    >
  >;
}> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const [propsRes, enqRes, subRes, visitsRes] = await Promise.all([
      supabase.from("properties").select("id, is_published, status, is_featured"),
      supabase
        .from("enquiries")
        .select("id, customer_name, phone_number, property_code, status, created_at, enquiry_type")
        .order("created_at", { ascending: false }),
      supabase
        .from("seller_submissions")
        .select("id, owner_name, expected_price, village, property_category, status, reference_code, created_at")
        .order("created_at", { ascending: false }),
      supabase.from("site_visits").select("id", { count: "exact", head: true }),
    ]);

    const props = (propsRes.data || []) as Array<{
      id: string;
      is_published: boolean;
      status: string;
      is_featured: boolean;
    }>;
    const enquiries = (enqRes.data || []) as Array<
      Pick<
        Enquiry,
        "id" | "customer_name" | "phone_number" | "property_code" | "status" | "created_at" | "enquiry_type"
      >
    >;
    const submissions = (subRes.data || []) as Array<
      Pick<
        SellerSubmission,
        "id" | "owner_name" | "expected_price" | "village" | "property_category" | "status" | "reference_code" | "created_at"
      >
    >;
    const visitCount = visitsRes.count ?? 0;

    return {
      metrics: {
        totalProperties: props.length,
        activeListings: props.filter((p) => p.is_published && p.status === "available").length,
        soldProperties: props.filter((p) => p.status === "sold").length,
        featuredProperties: props.filter((p) => p.is_featured).length,
        totalEnquiries: enquiries.length,
        pendingEnquiries: enquiries.filter((e) => e.status === "new").length,
        totalSiteVisits: Math.max(
          visitCount,
          enquiries.filter((e) => e.enquiry_type === "site_visit").length
        ),
        pendingSellerSubmissions: submissions.filter((s) => s.status === "pending").length,
      },
      recentEnquiries: enquiries.slice(0, 5),
      recentSubmissions: submissions.slice(0, 5),
    };
  }

  const [metrics, enquiries, submissions] = await Promise.all([
    adminGetDashboardMetrics(),
    adminGetEnquiries(),
    adminGetSellerSubmissions(),
  ]);
  return {
    metrics,
    recentEnquiries: enquiries.slice(0, 5),
    recentSubmissions: submissions.slice(0, 5),
  };
}

export async function adminGetDashboardMetrics(): Promise<DashboardMetrics> {
  const [properties, enquiries, submissions, visits] = await Promise.all([
    adminGetAllProperties(),
    adminGetEnquiries(),
    adminGetSellerSubmissions(),
    adminGetSiteVisits(),
  ]);

  return {
    totalProperties: properties.length,
    activeListings: properties.filter((p) => p.is_published && p.status === "available").length,
    soldProperties: properties.filter((p) => p.status === "sold").length,
    featuredProperties: properties.filter((p) => p.is_featured).length,
    totalEnquiries: enquiries.length,
    pendingEnquiries: enquiries.filter((e) => e.status === "new").length,
    totalSiteVisits: Math.max(
      visits.length,
      enquiries.filter((e) => e.enquiry_type === "site_visit").length
    ),
    pendingSellerSubmissions: submissions.filter((s) => s.status === "pending").length,
  };
}

export async function adminGetSiteVisits(): Promise<SiteVisit[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("site_visits")
      .select("*")
      .order("created_at", { ascending: false });
    return (data as SiteVisit[]) || [];
  }
  return [];
}

export async function adminUpdateSiteVisit(
  id: string,
  update: {
    status: SiteVisit["status"];
    preferred_date?: string | null;
    preferred_slot?: string;
    notes: string;
  }
): Promise<SiteVisit> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("site_visits")
    .update(update)
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw new Error(error.message);
  return data as SiteVisit;
}

export async function adminDeleteSiteVisit(id: string): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.from("site_visits").delete().eq("id", id);
}

export async function adminGetAllProperties(): Promise<
  Array<Property & { private_document_notes?: string; owner_contact_private?: string }>
> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const [{ data: props }, { data: notes }] = await Promise.all([
      supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase.from("property_internal_notes").select("*"),
    ]);
    const noteMap = new Map(
      (notes || []).map((n: { property_id: string; private_document_notes: string; owner_contact_private: string }) => [
        n.property_id,
        n,
      ])
    );
    return ((props as Property[]) || []).map((p) => ({
      ...p,
      private_document_notes: noteMap.get(p.id)?.private_document_notes || "",
      owner_contact_private: noteMap.get(p.id)?.owner_contact_private || "",
    }));
  }

  const db = await readDemoDb();
  return [...db.properties]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .map((p) => ({
      ...p,
      private_document_notes: db.property_internal_notes[p.id]?.private_document_notes || "",
      owner_contact_private: db.property_internal_notes[p.id]?.owner_contact_private || "",
    }));
}

export async function adminCreateProperty(
  payload: Omit<Property, "id" | "property_code" | "created_at" | "updated_at"> & {
    property_code?: string;
    private_document_notes?: string;
    owner_contact_private?: string;
  }
): Promise<Property> {
  const { private_document_notes, owner_contact_private, ...fields } = payload;
  const cleanSlug = slugify(fields.slug || fields.title);

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const insertData = {
      ...fields,
      slug: cleanSlug,
      ...(fields.property_code ? { property_code: fields.property_code } : {}),
    };
    const { data, error } = await supabase
      .from("properties")
      .insert(insertData)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    if (private_document_notes || owner_contact_private) {
      await supabase.from("property_internal_notes").upsert({
        property_id: data.id,
        private_document_notes: private_document_notes || "",
        owner_contact_private: owner_contact_private || "",
      });
    }
    if (fields.gallery_images?.length) {
      await supabase.from("property_images").insert(
        fields.gallery_images.map((url, idx) => ({
          property_id: data.id,
          image_url: url,
          alt_text: fields.title,
          is_cover: url === fields.cover_image_url,
          sort_order: idx,
        }))
      );
    }
    return data as Property;
  }

  return mutateDemoDb((db) => {
    db.counters.property_code += 1;
    const code =
      fields.property_code?.trim() ||
      `AG-${String(db.counters.property_code).padStart(3, "0")}`;
    const existingSlug = db.properties.some((p) => p.slug === cleanSlug);
    const finalSlug = existingSlug ? `${cleanSlug}-${code.toLowerCase()}` : cleanSlug;
    const now = new Date().toISOString();
    const id = crypto.randomUUID();
    const row: Property = {
      ...fields,
      id,
      property_code: code,
      slug: finalSlug,
      created_at: now,
      updated_at: now,
    };
    db.properties.unshift(row);
    if (private_document_notes || owner_contact_private) {
      db.property_internal_notes[id] = {
        private_document_notes: private_document_notes || "",
        owner_contact_private: owner_contact_private || "",
      };
    }
    return row;
  });
}

export async function adminUpdateProperty(
  id: string,
  payload: Partial<Property> & {
    private_document_notes?: string;
    owner_contact_private?: string;
  }
): Promise<Property> {
  const { private_document_notes, owner_contact_private, ...fields } = payload;

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("properties")
      .update(fields)
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    if (private_document_notes !== undefined || owner_contact_private !== undefined) {
      await supabase.from("property_internal_notes").upsert({
        property_id: id,
        private_document_notes: private_document_notes ?? "",
        owner_contact_private: owner_contact_private ?? "",
      });
    }
    if (fields.gallery_images !== undefined) {
      await supabase.from("property_images").delete().eq("property_id", id);
      if (fields.gallery_images.length > 0) {
        await supabase.from("property_images").insert(
          fields.gallery_images.map((url, idx) => ({
            property_id: id,
            image_url: url,
            alt_text: (data as Property).title,
            is_cover: url === (data as Property).cover_image_url,
            sort_order: idx,
          }))
        );
      }
    }
    return data as Property;
  }

  return mutateDemoDb((db) => {
    const idx = db.properties.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Property not found");
    const updated: Property = {
      ...db.properties[idx],
      ...fields,
      id,
      updated_at: new Date().toISOString(),
    };
    db.properties[idx] = updated;
    if (private_document_notes !== undefined || owner_contact_private !== undefined) {
      db.property_internal_notes[id] = {
        private_document_notes:
          private_document_notes ?? db.property_internal_notes[id]?.private_document_notes ?? "",
        owner_contact_private:
          owner_contact_private ?? db.property_internal_notes[id]?.owner_contact_private ?? "",
      };
    }
    return updated;
  });
}

export async function adminDeleteProperty(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  await mutateDemoDb((db) => {
    db.properties = db.properties.filter((p) => p.id !== id);
    delete db.property_internal_notes[id];
  });
}

export async function adminGetEnquiries(): Promise<Enquiry[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    return (data as Enquiry[]) || [];
  }
  const db = await readDemoDb();
  return [...db.enquiries].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function adminUpdateEnquiry(
  id: string,
  update: { status: EnquiryStatus; internal_notes: string }
): Promise<Enquiry> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("enquiries")
      .update(update)
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as Enquiry;
  }
  return mutateDemoDb((db) => {
    const idx = db.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) throw new Error("Enquiry not found");
    db.enquiries[idx] = {
      ...db.enquiries[idx],
      ...update,
      updated_at: new Date().toISOString(),
    };
    return db.enquiries[idx];
  });
}

export async function adminDeleteEnquiry(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.from("enquiries").delete().eq("id", id);
    return;
  }
  await mutateDemoDb((db) => {
    db.enquiries = db.enquiries.filter((e) => e.id !== id);
  });
}

export async function adminGetSellerSubmissions(): Promise<SellerSubmission[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase
      .from("seller_submissions")
      .select("*")
      .order("created_at", { ascending: false });
    return (data as SellerSubmission[]) || [];
  }
  const db = await readDemoDb();
  return [...db.seller_submissions].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function adminUpdateSubmission(
  id: string,
  update: { status: SubmissionStatus; internal_notes: string }
): Promise<SellerSubmission> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("seller_submissions")
      .update(update)
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as SellerSubmission;
  }
  return mutateDemoDb((db) => {
    const idx = db.seller_submissions.findIndex((s) => s.id === id);
    if (idx === -1) throw new Error("Submission not found");
    db.seller_submissions[idx] = {
      ...db.seller_submissions[idx],
      ...update,
      updated_at: new Date().toISOString(),
    };
    return db.seller_submissions[idx];
  });
}

export async function adminUpsertCategory(
  payload: Omit<PropertyCategory, "id"> & { id?: string }
): Promise<PropertyCategory> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { id, ...fields } = payload;
    const { data, error } = id
      ? await supabase.from("property_categories").update(fields).eq("id", id).select("*").single()
      : await supabase.from("property_categories").upsert(fields, { onConflict: "slug" }).select("*").single();
    if (error) throw new Error(error.message);
    return data as PropertyCategory;
  }
  return mutateDemoDb((db) => {
    const idx = db.property_categories.findIndex(
      (c) => (payload.id && c.id === payload.id) || c.slug === payload.slug
    );
    const row: PropertyCategory = {
      ...payload,
      id: idx >= 0 ? db.property_categories[idx].id : payload.id || crypto.randomUUID(),
    };
    if (idx >= 0) db.property_categories[idx] = row;
    else db.property_categories.push(row);
    return row;
  });
}

export async function adminDeleteCategory(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("property_categories").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  await mutateDemoDb((db) => {
    db.property_categories = db.property_categories.filter((c) => c.id !== id);
  });
}

export async function adminUpsertLocation(
  payload: Omit<KonkanLocation, "id"> & { id?: string }
): Promise<KonkanLocation> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { id, ...fields } = payload;
    const { data, error } = id
      ? await supabase.from("locations").update(fields).eq("id", id).select("*").single()
      : await supabase.from("locations").upsert(fields, { onConflict: "slug" }).select("*").single();
    if (error) throw new Error(error.message);
    return data as KonkanLocation;
  }
  return mutateDemoDb((db) => {
    const idx = db.locations.findIndex(
      (l) => (payload.id && l.id === payload.id) || l.slug === payload.slug
    );
    const row: KonkanLocation = {
      ...payload,
      id: idx >= 0 ? db.locations[idx].id : payload.id || crypto.randomUUID(),
    };
    if (idx >= 0) db.locations[idx] = row;
    else db.locations.push(row);
    return row;
  });
}

export async function adminDeleteLocation(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("locations").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  await mutateDemoDb((db) => {
    db.locations = db.locations.filter((l) => l.id !== id);
  });
}

export async function adminUpsertTestimonial(
  payload: Omit<Testimonial, "id" | "created_at"> & { id?: string }
): Promise<Testimonial> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = payload.id
      ? await supabase.from("testimonials").update(payload).eq("id", payload.id).select("*").single()
      : await supabase.from("testimonials").insert(payload).select("*").single();
    if (error) throw new Error(error.message);
    return data as Testimonial;
  }
  return mutateDemoDb((db) => {
    const idx = payload.id ? db.testimonials.findIndex((t) => t.id === payload.id) : -1;
    const row: Testimonial = {
      ...payload,
      id: idx >= 0 ? db.testimonials[idx].id : payload.id || crypto.randomUUID(),
      created_at: idx >= 0 ? db.testimonials[idx].created_at : new Date().toISOString(),
    };
    if (idx >= 0) db.testimonials[idx] = row;
    else db.testimonials.push(row);
    return row;
  });
}

export async function adminDeleteTestimonial(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.from("testimonials").delete().eq("id", id);
    return;
  }
  await mutateDemoDb((db) => {
    db.testimonials = db.testimonials.filter((t) => t.id !== id);
  });
}

export async function adminUpdateSiteSettings(
  payload: Omit<SiteSettings, "id" | "updated_at">
): Promise<SiteSettings> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("website_settings")
      .update(payload)
      .eq("id", 1)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as SiteSettings;
  }
  return mutateDemoDb((db) => {
    db.site_settings = {
      ...db.site_settings,
      ...payload,
      id: 1,
      updated_at: new Date().toISOString(),
    };
    return db.site_settings;
  });
}

export async function adminUpsertSeoPage(payload: SeoPageConfig): Promise<SeoPageConfig> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("seo_pages")
      .upsert(payload, { onConflict: "route_path" })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as SeoPageConfig;
  }
  return mutateDemoDb((db) => {
    const idx = db.seo_pages.findIndex((s) => s.route_path === payload.route_path);
    if (idx >= 0) db.seo_pages[idx] = payload;
    else db.seo_pages.push(payload);
    return payload;
  });
}
