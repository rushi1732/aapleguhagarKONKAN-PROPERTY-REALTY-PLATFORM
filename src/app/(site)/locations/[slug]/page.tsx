import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import {
  getCategories,
  getLocationBySlug,
  getLocations,
  getPublicProperties,
  getSiteSettings,
} from "@/lib/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EditorialPropertyRow } from "@/components/properties/EditorialPropertyRow";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = await getLocationBySlug(slug);
  if (!location) {
    return { title: "Location Not Found" };
  }
  const rawTitle =
    location.seo_title ||
    `Property in ${location.name}, ${location.district} | Konkan Land & Homes`;
  const titleObj = /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle;
  const description =
    location.seo_description ||
    `Explore agricultural land, mango orchards, bungalows, and sea view properties in ${location.name} (Tal. ${location.taluka}, ${location.district}), Konkan.`;
  return {
    title: titleObj,
    description,
    alternates: { canonical: `${SITE_URL}/locations/${location.slug}` },
    openGraph: {
      title: rawTitle,
      description,
      url: `${SITE_URL}/locations/${location.slug}`,
      images: location.image_url ? [location.image_url] : undefined,
    },
  };
}

const RELATED_LANDING_LINKS = [
  { label: "Guhagar Property for Sale", href: "/guhagar-property-for-sale" },
  { label: "Agricultural Land in Guhagar", href: "/agricultural-land-in-guhagar" },
  { label: "Mango Orchard for Sale in Konkan", href: "/mango-orchard-for-sale-konkan" },
  { label: "Bungalows for Sale in Guhagar", href: "/bungalows-for-sale-guhagar" },
  { label: "Sea View Land in Konkan", href: "/sea-view-land-konkan" },
  { label: "Konkan Land for Sale", href: "/konkan-land-for-sale" },
  { label: "Ratnagiri Property for Sale", href: "/ratnagiri-property-for-sale" },
  { label: "Konkan Property Guides", href: "/blog" },
];

export default async function LocationSeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [location, allLocations, categories, settings] = await Promise.all([
    getLocationBySlug(slug),
    getLocations(false),
    getCategories(false),
    getSiteSettings(),
  ]);

  if (!location) notFound();

  const properties =
    location.slug === "ratnagiri"
      ? await getPublicProperties({ district: "Ratnagiri", sort: "newest" })
      : await getPublicProperties({ location: location.slug, sort: "newest" });

  const categoryNames: Record<string, string> = Object.fromEntries(
    categories.map((c) => [c.slug, c.name])
  );
  const otherLocations = allLocations.filter((l) => l.slug !== location.slug);

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: `${location.name}, ${location.taluka}, ${location.district}`,
    description: location.seo_description || location.description,
    url: `${SITE_URL}/locations/${location.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: location.name,
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />

      <section className="relative overflow-hidden bg-forest-deep text-ivory">
        <Image
          src={location.image_url || "/images/loc-guhagar.jpg"}
          alt={`${location.name} coastal and countryside setting in ${location.district}, Konkan`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,31,26,0.72) 0%, rgba(14,31,26,0.92) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Locations", href: "/locations" },
              { label: location.name, href: `/locations/${location.slug}` },
            ]}
            dark
          />
          <p className="mt-5 text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
            Tal. {location.taluka} · District {location.district}
            {location.distance_note ? ` · ${location.distance_note}` : ""}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl leading-tight font-semibold sm:text-5xl">
            Property in {location.name}, Konkan
            {location.marathi_name && (
              <span className="ml-3 font-marathi text-2xl font-normal text-ivory/75 sm:text-3xl">
                ({location.marathi_name})
              </span>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
            {location.description || location.tagline}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/properties?location=${location.slug}`}
              className="inline-flex min-h-11 items-center gap-2 bg-gold px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-forest uppercase hover:bg-ivory transition-colors"
            >
              <span>Filter {location.name} Listings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center border border-ivory/40 px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Arrange Site Visit
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              Listings in {location.name}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {properties.length > 0
                ? `${properties.length} live ${properties.length === 1 ? "property" : "properties"} currently published.`
                : `No active public listings in ${location.name} yet. Contact our Guhagar consultancy desk for upcoming verified options.`}
            </p>
          </div>
          <Link
            href="/sell-property"
            className="text-xs font-medium tracking-[0.12em] text-forest uppercase underline underline-offset-4 hover:text-gold-dark"
          >
            Sell Property in {location.name}
          </Link>
        </div>

        {properties.length > 0 ? (
          <div>
            {properties.map((p, idx) => (
              <EditorialPropertyRow
                key={p.id}
                property={p}
                categoryName={categoryNames[p.category_slug] || p.category_slug}
                whatsappNumber={settings.whatsapp_number}
                index={idx}
                reverse={idx % 2 === 1}
              />
            ))}
          </div>
        ) : (
          <div className="border-b border-rule py-12">
            <p className="max-w-xl text-sm leading-relaxed text-charcoal/85">
              Looking to buy or sell land, an Alphonso mango orchard, or a residence
              near {location.name}? Share your criteria and our local desk will follow up
              with verified opportunities as they become available.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:bg-forest-soft"
              >
                <span>Contact Our Desk</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/properties"
                className="inline-flex items-center border border-rule px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:bg-parchment"
              >
                Browse All Konkan Properties
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-rule bg-parchment/50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-6 lg:col-span-8">
            <h2 className="font-display text-2xl font-semibold text-forest">
              Buying &amp; Ownership Guide for {location.name}
            </h2>
            {location.seo_content ? (
              <div className="space-y-4 text-sm leading-7 text-charcoal/90 sm:text-[15px]">
                {location.seo_content.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm leading-7 text-charcoal/90 sm:text-[15px]">
                {location.description || location.tagline} Before committing to any land
                or resale home in {location.name}, inspect physical road frontage,
                dry-season water reliability, electricity availability, and have an
                independent local advocate examine the 7/12 extract, 8A summary,
                mutation entries (Ferfar), and official boundary measurement (Mojni).
              </p>
            )}
            <div className="border-t border-rule pt-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                Local Accessibility Snapshot
              </h3>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="border border-rule bg-ivory p-4">
                  <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
                    Taluka
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-forest">
                    {location.taluka}
                  </dd>
                </div>
                <div className="border border-rule bg-ivory p-4">
                  <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
                    District
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-forest">
                    {location.district}
                  </dd>
                </div>
                <div className="border border-rule bg-ivory p-4">
                  <dt className="text-[10px] tracking-[0.16em] text-muted uppercase">
                    Corridor Distance
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-forest">
                    {location.distance_note || "Confirm on site visit"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-rule bg-ivory p-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                Nearby Konkan Locations
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {otherLocations.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="flex items-center justify-between text-forest hover:text-gold-dark transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        {loc.name}
                      </span>
                      <span className="text-xs text-muted">{loc.taluka}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-rule bg-ivory p-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                Popular Property Searches
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {RELATED_LANDING_LINKS.map((rl) => (
                  <li key={rl.href}>
                    <Link
                      href={rl.href}
                      className="text-forest underline underline-offset-4 hover:text-gold-dark"
                    >
                      {rl.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
