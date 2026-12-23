"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Droplets,
  MapPin,
  Route,
  Waves,
  Zap,
} from "lucide-react";
import { formatArea, formatInrPrice } from "@/lib/format";
import { buildCanonicalPropertyPath } from "@/lib/seo";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import type { Property } from "@/lib/types";

interface FeaturedShowcaseProps {
  properties: Property[];
  categoryNames: Record<string, string>;
  whatsappNumber: string;
}

/** Immersive full-width featured property stage with interactive switching across DB featured listings. */
export function FeaturedShowcase({
  properties,
  categoryNames,
  whatsappNumber,
}: FeaturedShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (properties.length === 0) return null;

  const active = properties[activeIdx] || properties[0];
  const categoryName = categoryNames[active.category_slug] || active.category_slug;

  return (
    <section className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-ivory/15 pb-7 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>Featured Spotlight</span>
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-5xl">
              Selected Konkan{" "}
              <span className="text-gold">Mandates</span>
            </h2>
          </div>

          <Link
            href="/properties"
            className="editorial-link text-xs font-medium tracking-[0.16em] text-ivory uppercase hover:text-gold"
          >
            <span>All Available Properties</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Full-width interactive split stage */}
        <div className="mt-10 grid grid-cols-1 gap-0 border border-ivory/15 lg:grid-cols-12">
          {/* Left cinematic photograph */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest lg:col-span-7 lg:aspect-auto lg:min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={active.cover_image_url || "/images/cat-sea-view.jpg"}
                  alt={active.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute top-5 left-5 flex flex-wrap gap-2">
              <span className="bg-forest-deep/90 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-gold uppercase border border-gold/40">
                {active.property_code}
              </span>
              <span className="bg-ivory/95 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">
                {active.transaction_type}
              </span>
              {active.status === "reserved" && (
                <span className="bg-gold px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-forest uppercase">
                  Reserved
                </span>
              )}
              {active.status === "sold" && (
                <span className="bg-danger px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-ivory uppercase">
                  Sold
                </span>
              )}
            </div>

            <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 text-xs text-ivory/85">
              <span className="tracking-[0.16em] uppercase">{categoryName}</span>
              <span className="text-[12px] font-medium text-gold tabular-nums">
                {activeIdx + 1} / {properties.length}
              </span>
            </div>
          </div>

          {/* Right detailed property dossier panel */}
          <div className="flex flex-col justify-between bg-forest p-6 sm:p-9 lg:col-span-5 lg:border-l lg:border-ivory/15">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-gold uppercase">
                  <span>{categoryName}</span>
                  <span className="font-mono">{active.property_code}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl leading-tight text-ivory sm:text-3xl">
                  {active.title}
                </h3>

                <p className="mt-3 flex items-center gap-1.5 text-sm text-ivory/75">
                  <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {active.village}, Tal. {active.taluka}, {active.district}
                  </span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-ivory/78">
                  {active.short_description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-ivory/15 py-5">
                  <div>
                    <dt className="text-[10px] tracking-[0.2em] text-ivory/55 uppercase">
                      Guide Price
                    </dt>
                    <dd className="mt-1 font-display text-xl text-gold tabular-nums sm:text-2xl">
                      {formatInrPrice(active.price_inr, active.price_label)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] tracking-[0.2em] text-ivory/55 uppercase">
                      Total Area
                    </dt>
                    <dd className="mt-1 font-display text-xl text-ivory tabular-nums sm:text-2xl">
                      {formatArea(active.area_value, active.area_unit)}
                    </dd>
                  </div>
                </dl>

                {/* Essential amenities row */}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-xs text-ivory/80">
                  {active.road_access && (
                    <span className="inline-flex items-center gap-1.5">
                      <Route className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Road Access
                    </span>
                  )}
                  {active.water_availability && (
                    <span className="inline-flex items-center gap-1.5">
                      <Droplets className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Water
                    </span>
                  )}
                  {active.electricity_availability && (
                    <span className="inline-flex items-center gap-1.5">
                      <Zap className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Electricity
                    </span>
                  )}
                  {active.sea_view && (
                    <span className="inline-flex items-center gap-1.5">
                      <Waves className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Sea View
                    </span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={buildCanonicalPropertyPath(active)}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors hover:bg-ivory"
              >
                <span>View Dossier</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsappButton
                whatsappNumber={whatsappNumber}
                propertyCode={active.property_code}
                propertyTitle={active.title}
                label="Enquire"
                variant="outline"
                className="border-ivory/35 text-ivory hover:bg-ivory hover:text-forest"
              />
            </div>
          </div>
        </div>

        {/* Selector rail for cycling through featured properties */}
        {properties.length > 1 && (
          <div className="grid grid-cols-1 divide-y divide-ivory/15 border-x border-b border-ivory/15 sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-y-0">
            {properties.map((p, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative flex items-center gap-3.5 p-4 text-left transition-colors ${
                    isSelected ? "bg-ivory/[0.08]" : "hover:bg-ivory/[0.04]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="featured-active-rule"
                      className="absolute inset-x-0 top-0 h-[2px] bg-gold"
                    />
                  )}
                  <div className="relative h-12 w-16 shrink-0 overflow-hidden bg-forest">
                    <Image
                      src={p.cover_image_url || "/images/cat-sea-view.jpg"}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-gold uppercase">
                      {p.property_code} · {p.village}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-medium text-ivory">
                      {p.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
