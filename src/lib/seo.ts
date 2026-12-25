import { SITE_URL, toCanonicalUrl } from "./env";
import type { Property, SiteSettings } from "./types";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildCanonicalPropertyPath(property: Pick<Property, "slug" | "property_code">): string {
  const cleanCode = property.property_code.replace(/[^a-zA-Z0-9]/g, "");
  if (property.slug.toLowerCase().endsWith(cleanCode.toLowerCase())) {
    return `/property/${property.slug}`;
  }
  return `/property/${property.slug}-${cleanCode}`;
}

export function extractPropertyLookup(param: string): { slug: string; code: string | null } {
  const codeMatch = param.match(/(AG)-?(\d{2,6})$/i);
  if (codeMatch) {
    const code = `${codeMatch[1].toUpperCase()}-${codeMatch[2].padStart(3, "0")}`;
    const trimmedSlug = param
      .replace(/-(?:AG)-?\d{2,6}$/i, "")
      .replace(/^-|-$/g, "");
    return { slug: trimmedSlug || param, code };
  }
  return { slug: param, code: null };
}

export function organizationSchema(settings: SiteSettings) {
  const sameAs = Object.values(settings.social_links || {}).filter(
    (u): u is string => Boolean(u && u.startsWith("http"))
  );
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.brand_name,
    url: SITE_URL,
    email: settings.email,
    telephone: settings.phone_display,
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function webSiteSchema(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.brand_name,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/properties?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function realEstateAgentSchema(settings: SiteSettings) {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    name: settings.brand_name,
    url: SITE_URL,
    telephone: settings.phone_display,
    email: settings.email,
    description: settings.default_seo_description,
    areaServed: [
      "Guhagar",
      "Hedavi",
      "Velneshwar",
      "Anjanvel",
      "Asgoli",
      "Chiplun",
      "Dapoli",
      "Ratnagiri",
      "Konkan",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Guhagar",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    openingHours: "Mo-Su 09:00-19:00",
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href.startsWith("http") ? item.href : `${SITE_URL}${item.href}`,
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function propertyListingSchema(property: Property, categoryName: string) {
  const canonicalPath = buildCanonicalPropertyPath(property);
  const canonical = toCanonicalUrl(property.canonical_url, canonicalPath);
  const isResidence =
    property.category_slug === "bungalows-villas" || property.category_slug === "houses";
  const gallery =
    property.gallery_images?.length > 0
      ? property.gallery_images
      : property.cover_image_url
        ? [property.cover_image_url]
        : [];

  return {
    "@context": "https://schema.org",
    "@type": isResidence ? ["RealEstateListing", "SingleFamilyResidence"] : "RealEstateListing",
    name: property.title,
    url: canonical,
    description: property.seo_description || property.short_description,
    image: gallery.map((img) => (img.startsWith("http") ? img : `${SITE_URL}${img}`)),
    datePosted: property.created_at,
    offers: {
      "@type": "Offer",
      price: property.price_inr,
      priceCurrency: "INR",
      availability:
        property.status === "sold"
          ? "https://schema.org/SoldOut"
          : property.status === "reserved"
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
      url: canonical,
    },
    about: {
      "@type": "Place",
      name: `${property.village}, ${property.taluka}, ${property.district}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: property.full_address || property.village,
        addressLocality: property.village,
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Property ID", value: property.property_code },
      { "@type": "PropertyValue", name: "Category", value: categoryName },
      {
        "@type": "PropertyValue",
        name: "Area",
        value: `${property.area_value} ${property.area_unit}`,
      },
    ],
  };
}
