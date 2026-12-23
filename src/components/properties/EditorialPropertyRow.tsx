import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Waves, Route } from "lucide-react";
import { formatArea, formatInrPrice } from "@/lib/format";
import { buildCanonicalPropertyPath } from "@/lib/seo";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import type { Property } from "@/lib/types";

interface EditorialPropertyRowProps {
  property: Property;
  categoryName: string;
  whatsappNumber: string;
  index: number;
  reverse?: boolean;
}

/** Magazine-style alternating property showcase — zero repetitive white boxed cards. */
export function EditorialPropertyRow({
  property,
  categoryName,
  whatsappNumber,
  index,
  reverse = false,
}: EditorialPropertyRowProps) {
  const href = buildCanonicalPropertyPath(property);
  const isSold = property.status === "sold";
  const isReserved = property.status === "reserved";

  return (
    <article className="group grid grid-cols-1 items-center gap-8 border-b border-rule py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden bg-parchment lg:col-span-7 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <Link href={href} className="block h-full w-full" aria-label={`View ${property.title}`}>
          <Image
            src={property.cover_image_url || "/images/hero-guhagar-coast.jpg"}
            alt={property.cover_image_alt || `${property.title} in ${property.village}, ${property.taluka}`}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="editorial-image object-cover"
          />
        </Link>

        <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="bg-forest/90 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-ivory uppercase">
            {property.property_code}
          </span>
          {property.is_demo && (
            <span className="border border-gold/70 bg-ivory/92 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">
              Sample Listing
            </span>
          )}
          {isSold && (
            <span className="bg-danger px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-ivory uppercase">
              Sold
            </span>
          )}
          {isReserved && (
            <span className="bg-gold px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">
              Reserved
            </span>
          )}
        </div>
      </div>

      <div
        className={`flex flex-col lg:col-span-5 ${
          reverse ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
        }`}
      >
        <div className="flex items-center justify-between border-b border-rule pb-3 text-[11px] tracking-[0.18em] uppercase text-muted">
          <span className="text-gold-dark font-medium">{categoryName}</span>
          <span className="tabular-nums">{index + 1}</span>
        </div>

        <h3 className="mt-5 font-display text-2xl leading-tight text-forest sm:text-3xl">
          <Link href={href} className="transition-colors hover:text-gold-dark">
            {property.title}
          </Link>
        </h3>

        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
          <span>
            {property.village}, Tal. {property.taluka}, {property.district}
          </span>
        </p>

        <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-[15px]">
          {property.short_description}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-rule py-5">
          <div>
            <dt className="text-[10px] tracking-[0.18em] text-muted uppercase">
              Total Area
            </dt>
            <dd className="mt-1 font-display text-lg text-forest tabular-nums">
              {formatArea(property.area_value, property.area_unit)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] tracking-[0.18em] text-muted uppercase">
              Guide Price
            </dt>
            <dd className="mt-1 font-display text-lg text-forest tabular-nums">
              {formatInrPrice(property.price_inr, property.price_label)}
            </dd>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
          {property.road_access && (
            <span className="inline-flex items-center gap-1.5">
              <Route className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Road Access
            </span>
          )}
          {property.sea_view && (
            <span className="inline-flex items-center gap-1.5">
              <Waves className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              Sea View
            </span>
          )}
          <span>{property.transaction_type}</span>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-2 bg-forest px-6 py-2.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-forest-soft"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <WhatsappButton
            whatsappNumber={whatsappNumber}
            propertyCode={property.property_code}
            propertyTitle={property.title}
            label="WhatsApp"
          />
        </div>
      </div>
    </article>
  );
}
