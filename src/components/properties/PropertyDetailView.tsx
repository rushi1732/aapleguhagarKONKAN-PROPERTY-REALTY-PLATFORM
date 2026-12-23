import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Droplets,
  ExternalLink,
  FileText,
  Info,
  MapPin,
  Route,
  Waves,
  XCircle,
  Zap,
} from "lucide-react";
import {
  getCategories,
  getPropertyBySlug,
  getPublicProperties,
  getSiteSettings,
} from "@/lib/repository";
import {
  formatArea,
  formatInrPrice,
  safeExternalUrl,
  safeGoogleMapsEmbed,
} from "@/lib/format";
import {
  buildCanonicalPropertyPath,
  propertyListingSchema,
} from "@/lib/seo";
import { PropertyGallery } from "@/components/properties/PropertyLightbox";
import { EnquiryForm } from "@/components/properties/EnquiryForm";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import { EditorialPropertyRow } from "@/components/properties/EditorialPropertyRow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PropertyViewTracker } from "@/components/analytics/PropertyViewTracker";
import { SITE_URL } from "@/lib/env";

export async function generatePropertyMetadata(slugParam: string): Promise<Metadata> {
  const [property, categories] = await Promise.all([
    getPropertyBySlug(slugParam),
    getCategories(false),
  ]);
  if (!property) {
    return { title: "Property Not Found" };
  }
  const categoryName =
    categories.find((c) => c.slug === property.category_slug)?.name ||
    property.category_slug;
  const canonicalPath = buildCanonicalPropertyPath(property);
  const canonical = property.canonical_url || `${SITE_URL}${canonicalPath}`;
  const title =
    property.seo_title ||
    `${property.title} | ${categoryName} in ${property.village}, ${property.taluka} (${property.property_code})`;
  const description =
    property.seo_description ||
    property.short_description ||
    `${property.title} in ${property.village}, ${property.taluka}, ${property.district}. Area: ${formatArea(property.area_value, property.area_unit)}. Price: ${formatInrPrice(property.price_inr, property.price_label)}. ID: ${property.property_code}.`;
  const robotsValue = (property.meta_robots || "index,follow").toLowerCase();

  return {
    title,
    description,
    keywords: property.focus_keyword
      ? [property.focus_keyword, `${property.village} property`, `${property.taluka} land`]
      : undefined,
    alternates: { canonical },
    robots: {
      index: !robotsValue.includes("noindex"),
      follow: !robotsValue.includes("nofollow"),
    },
    openGraph: {
      title,
      description,
      url: canonical,
      images: property.cover_image_url
        ? [
            {
              url: property.cover_image_url,
              alt:
                property.cover_image_alt ||
                `${property.title} in ${property.village}, ${property.taluka}`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: property.cover_image_url ? [property.cover_image_url] : undefined,
    },
  };
}

export async function PropertyDetailView({ slugParam }: { slugParam: string }) {
  const [property, categories, settings, allProps] = await Promise.all([
    getPropertyBySlug(slugParam),
    getCategories(false),
    getSiteSettings(),
    getPublicProperties(),
  ]);

  if (!property) notFound();

  const categoryMap = new Map(categories.map((c) => [c.slug, c.name]));
  const categoryName = categoryMap.get(property.category_slug) || property.category_slug;
  const visibleDocs = (property.public_documents || []).filter((d) => d.visible);
  const embedUrl = safeGoogleMapsEmbed(property.google_maps_embed_url);
  const mapsLink = safeExternalUrl(property.google_maps_link);
  const canonicalPath = buildCanonicalPropertyPath(property);

  const related = allProps
    .filter((p) => p.id !== property.id && p.status !== "sold")
    .sort((a, b) => {
      const aMatch = a.category_slug === property.category_slug ? 1 : 0;
      const bMatch = b.category_slug === property.category_slug ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 2);

  const gallery =
    property.gallery_images?.length > 0
      ? property.gallery_images
      : property.cover_image_url
        ? [property.cover_image_url]
        : ["/images/hero-guhagar-coast.jpg"];

  const altLabel =
    property.cover_image_alt ||
    `${property.title} in ${property.village}, ${property.taluka}`;

  const jsonLd = propertyListingSchema(property, categoryName);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Properties", href: "/properties" },
    ...(property.location_slug
      ? [{ label: property.village, href: `/locations/${property.location_slug}` }]
      : []),
    { label: property.property_code, href: canonicalPath },
  ];

  return (
    <div className="pt-20 pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PropertyViewTracker
        propertyCode={property.property_code}
        category={property.category_slug}
        village={property.village}
        priceInr={property.price_inr}
      />

      {/* Editorial title strip */}
      <section className="border-b border-rule bg-parchment/60">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="mb-4">
            <Breadcrumbs items={breadcrumbs} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-[0.18em] uppercase text-muted">
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-forest hover:text-gold-dark transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Listings</span>
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-forest px-3 py-1 font-medium text-ivory">
                {property.property_code}
              </span>
              <span className="border border-rule bg-ivory px-3 py-1 text-forest">
                {categoryName}
              </span>
              {property.is_demo && (
                <span className="border border-gold bg-gold/15 px-3 py-1 font-semibold text-forest">
                  Sample / Demo
                </span>
              )}
              {property.status === "sold" && (
                <span className="bg-danger px-3 py-1 font-semibold text-ivory">
                  Sold
                </span>
              )}
              {property.status === "reserved" && (
                <span className="bg-gold px-3 py-1 font-semibold text-forest">
                  Reserved
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="font-display text-3xl leading-tight text-forest sm:text-4xl lg:text-5xl">
                {property.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-sm text-muted sm:text-base">
                <MapPin className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <span>
                  {property.village}, Tal. {property.taluka}, District {property.district}, Maharashtra
                </span>
              </p>
            </div>
            <div className="border-t border-rule pt-4 lg:border-t-0 lg:pt-0 lg:text-right">
              <p className="text-[10px] tracking-[0.2em] text-muted uppercase">
                Guide Price {property.is_price_negotiable ? "· Negotiable" : ""}
              </p>
              <p className="mt-1 font-display text-3xl text-forest tabular-nums sm:text-4xl">
                {formatInrPrice(property.price_inr, property.price_label)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto max-w-[1440px] px-5 pt-8 sm:px-8 lg:px-12 lg:pt-10">
        <PropertyGallery images={gallery} title={altLabel} />
      </section>

      {/* Main split body + sticky enquiry panel */}
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {property.status === "sold" && (
              <div className="border border-danger/40 bg-danger/5 p-4 text-xs leading-relaxed text-forest">
                <strong>Listing Sold:</strong> This property ({property.property_code}) is no longer
                available. Explore related properties below or contact our desk for comparable Konkan options.
              </div>
            )}

            {property.is_demo && (
              <div className="flex items-start gap-3 border border-gold/70 bg-parchment/70 p-4 text-xs leading-relaxed text-forest">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <p>
                  <strong>Sample Listing Notice:</strong> All figures, photographs,
                  and document placeholders for <strong>{property.property_code}</strong>{" "}
                  are clearly labeled demonstration content. Replace with verified
                  property details inside the Admin Dashboard before publication.
                </p>
              </div>
            )}

            <div>
              <h2 className="border-b border-rule pb-3 font-display text-2xl text-forest">
                Property Overview &amp; Specifications
              </h2>
              <dl className="mt-0 grid grid-cols-1 divide-y divide-rule border-b border-rule sm:grid-cols-2 sm:divide-y-0">
                {[
                  ["Property ID", property.property_code],
                  ["Category", categoryName],
                  [
                    "Total Land Area",
                    formatArea(property.area_value, property.area_unit, property.area_display_note),
                  ],
                  ["Land Type", property.land_type || "—"],
                  ["Transaction Type", property.transaction_type],
                  ["Availability", property.status.toUpperCase()],
                  ["Distance to Coast", property.distance_to_beach || "Confirmed on enquiry"],
                  ["Sea View", property.sea_view ? "Yes — coastal horizon" : "No / Inland setting"],
                ].map(([label, val]) => (
                  <div key={label} className="border-b border-rule py-4 sm:pr-6">
                    <dt className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-forest tabular-nums">
                      {val}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="border-b border-rule pb-3 font-display text-2xl text-forest">
                Access &amp; Essential Infrastructure
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {[
                  {
                    title: "Road Access",
                    active: property.road_access,
                    note: property.road_access_note || (property.road_access ? "Access road available" : "To be verified"),
                    icon: Route,
                  },
                  {
                    title: "Water Availability",
                    active: property.water_availability,
                    note: property.water_note || (property.water_availability ? "Water source noted" : "To be verified"),
                    icon: Droplets,
                  },
                  {
                    title: "Electricity",
                    active: property.electricity_availability,
                    note: property.electricity_note || (property.electricity_availability ? "Line available nearby" : "To be verified"),
                    icon: Zap,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="border border-rule bg-parchment/45 p-5">
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-gold-dark" strokeWidth={1.6} aria-hidden="true" />
                        {item.active ? (
                          <CheckCircle2 className="h-4 w-4 text-success" aria-label="Available" />
                        ) : (
                          <XCircle className="h-4 w-4 text-muted" aria-label="Not confirmed" />
                        )}
                      </div>
                      <h3 className="mt-3 text-sm font-semibold text-forest">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{item.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="border-b border-rule pb-3 font-display text-2xl text-forest">
                Property Narrative
              </h2>
              <div className="mt-5 space-y-4 text-sm leading-7 text-charcoal/90 sm:text-[15px]">
                {property.description.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {(property.amenities?.length > 0 || property.highlights?.length > 0) && (
              <div className="grid grid-cols-1 gap-8 border-t border-rule pt-8 sm:grid-cols-2">
                {property.amenities?.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl text-forest">Key Amenities</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-charcoal/85">
                      {property.amenities.map((a) => (
                        <li key={a} className="flex items-start gap-2.5">
                          <Waves className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {property.highlights?.length > 0 && (
                  <div>
                    <h3 className="font-display text-xl text-forest">Highlights</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-charcoal/85">
                      {property.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-gold-dark" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="border-t border-rule pt-8">
              <h2 className="font-display text-2xl text-forest">
                Ownership &amp; Documentation Status
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {property.ownership_summary ||
                  "Only admin-approved documentation statuses are displayed publicly. Buyers are encouraged to conduct independent legal verification."}
              </p>

              {visibleDocs.length > 0 && (
                <ul className="mt-5 divide-y divide-rule border-y border-rule">
                  {visibleDocs.map((doc) => (
                    <li
                      key={doc.label}
                      className="flex flex-col justify-between gap-1 py-3.5 text-sm sm:flex-row sm:items-center"
                    >
                      <span className="flex items-center gap-2 font-medium text-forest">
                        <FileText className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                        {doc.label}
                      </span>
                      <span className="text-xs text-muted">{doc.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {property.video_urls?.length > 0 && (
              <div className="border-t border-rule pt-8">
                <h2 className="font-display text-2xl text-forest">Property Video</h2>
                <div className="mt-4 space-y-4">
                  {property.video_urls.map((vUrl, idx) => (
                    <video
                      key={idx}
                      src={vUrl}
                      controls
                      preload="metadata"
                      className="aspect-video w-full border border-rule bg-forest-deep"
                    />
                  ))}
                </div>
              </div>
            )}

            {(embedUrl || mapsLink) && (
              <div className="border-t border-rule pt-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-display text-2xl text-forest">Location Map</h2>
                  {mapsLink && (
                    <a
                      href={mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-forest uppercase underline underline-offset-4 hover:text-gold-dark"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                {embedUrl ? (
                  <div className="mt-4 aspect-[16/9] w-full overflow-hidden border border-rule bg-parchment">
                    <iframe
                      src={embedUrl}
                      title={`Map of ${property.village}, ${property.taluka}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-muted">
                    Approximate village reference provided via Google Maps link. Exact
                    plot boundary pins are shared during scheduled site visits.
                  </p>
                )}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-rule bg-parchment/70 p-6 lg:sticky lg:top-28">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                Private Consultancy Desk
              </p>
              <h2 className="mt-1.5 font-display text-2xl text-forest">
                Enquire About {property.property_code}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Request verified documentation status or arrange an accompanied site
                visit with our Guhagar team.
              </p>

              <div className="mt-5">
                <EnquiryForm
                  whatsappNumber={settings.whatsapp_number}
                  propertyId={property.id}
                  propertyCode={property.property_code}
                  propertyTitle={property.title}
                  defaultType="site_visit"
                  sourcePage={canonicalPath}
                  compact
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-rule bg-parchment/45">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
            <div className="flex items-end justify-between border-b border-rule pb-6">
              <div>
                <p className="text-[11px] tracking-[0.22em] text-gold-dark uppercase">
                  Continue Exploring
                </p>
                <h2 className="mt-2 font-display text-3xl text-forest">
                  Related Properties
                </h2>
              </div>
              <Link
                href="/properties"
                className="text-xs tracking-[0.14em] text-forest uppercase underline underline-offset-4 hover:text-gold-dark"
              >
                All Listings
              </Link>
            </div>
            <div>
              {related.map((p, idx) => (
                <EditorialPropertyRow
                  key={p.id}
                  property={p}
                  categoryName={categoryMap.get(p.category_slug) || p.category_slug}
                  whatsappNumber={settings.whatsapp_number}
                  index={idx}
                  reverse={idx % 2 === 1}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-rule bg-ivory/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] tracking-[0.14em] text-muted uppercase">
            {property.property_code}
          </p>
          <p className="truncate font-display text-base font-medium text-forest tabular-nums">
            {formatInrPrice(property.price_inr, property.price_label)}
          </p>
        </div>
        <WhatsappButton
          whatsappNumber={settings.whatsapp_number}
          propertyCode={property.property_code}
          propertyTitle={property.title}
          label="Enquire"
          variant="primary"
          className="shrink-0"
        />
      </div>
    </div>
  );
}
