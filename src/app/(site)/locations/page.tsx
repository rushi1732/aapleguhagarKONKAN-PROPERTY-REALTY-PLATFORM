import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { getLocations, getPublicProperties } from "@/lib/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Konkan Property Locations | Guhagar, Hedavi, Velneshwar, Dapoli & Ratnagiri",
  description:
    "Explore land, mango orchards, bungalows, and sea view properties across Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Chiplun, Dapoli, and Ratnagiri.",
  alternates: { canonical: `${SITE_URL}/locations` },
};

export default async function LocationsDirectoryPage() {
  const [locations, properties] = await Promise.all([
    getLocations(false),
    getPublicProperties(),
  ]);

  const counts: Record<string, number> = {};
  for (const p of properties) {
    if (p.location_slug) {
      counts[p.location_slug] = (counts[p.location_slug] || 0) + 1;
    }
    if (p.district.toLowerCase() === "ratnagiri") {
      counts["ratnagiri"] = (counts["ratnagiri"] || 0) + 1;
    }
  }

  return (
    <div className="pt-20">
      <section className="bg-forest-deep text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Locations", href: "/locations" },
            ]}
            dark
          />
          <p className="mt-5 text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
            Konkan Service Corridors
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl leading-tight font-semibold sm:text-5xl">
            Explore Properties by Konkan Location
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/82 sm:text-base">
            From coastal hamlets around Guhagar to Alphonso belts in Dapoli and
            highway-linked estates near Chiplun, compare each corridor before planning a site visit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {locations.map((loc) => {
            const count = counts[loc.slug] || 0;
            return (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex flex-col border border-rule bg-parchment/45 transition-colors hover:border-forest"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep">
                  <Image
                    src={loc.image_url || "/images/loc-guhagar.jpg"}
                    alt={`${loc.name}, ${loc.taluka}, ${loc.district} Konkan landscape`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] text-gold-dark uppercase">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Tal. {loc.taluka}
                    </span>
                    <span className="tabular-nums text-muted">
                      {count} {count === 1 ? "Listing" : "Listings"}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-forest group-hover:text-gold-dark transition-colors">
                    {loc.name}
                    {loc.marathi_name && (
                      <span className="ml-2 font-marathi text-sm font-normal text-muted">
                        ({loc.marathi_name})
                      </span>
                    )}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/85">
                    {loc.tagline || loc.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-rule pt-4 text-xs font-medium tracking-[0.12em] text-forest uppercase">
                    <span>{loc.distance_note || `District ${loc.district}`}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
