import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import type { PropertyCategory } from "@/lib/types";

const ROUTE_MAP: Record<string, string> = {
  "agricultural-land": "/agricultural-land",
  "mango-orchards": "/mango-orchards",
  "bungalows-villas": "/bungalows-villas",
  "sea-view-properties": "/sea-view-properties",
};

interface PropertyDiscoverySectionProps {
  categories: PropertyCategory[];
  countsByCategory: Record<string, number>;
}

/** Asymmetric masonry editorial showcase driven by active DB categories. */
export function PropertyDiscoverySection({
  categories,
  countsByCategory,
}: PropertyDiscoverySectionProps) {
  const primary = categories.filter((c) => c.show_on_home).slice(0, 4);
  const secondary = categories.filter((c) => !c.show_on_home);

  const seaView = primary.find((c) => c.slug === "sea-view-properties") || primary[3];
  const orchards = primary.find((c) => c.slug === "mango-orchards") || primary[1];
  const bungalows = primary.find((c) => c.slug === "bungalows-villas") || primary[2];
  const farmland = primary.find((c) => c.slug === "agricultural-land") || primary[0];

  const getHref = (slug: string) => ROUTE_MAP[slug] || `/properties?category=${slug}`;
  const getCount = (slug: string) => countsByCategory[slug] ?? 0;

  return (
    <section className="relative border-t border-rule bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
        {/* Editorial Chapter Header */}
        <EditorialReveal>
          <div className="grid grid-cols-1 items-end gap-6 border-b border-rule pb-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-gold-dark uppercase">
                <span className="h-px w-8 bg-gold-dark" aria-hidden="true" />
                <span>Property Discovery</span>
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.1] text-forest sm:text-5xl">
                Curated Konkan{" "}
                <span className="text-gold-dark">Typologies</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
              <p className="max-w-md text-sm leading-relaxed text-muted">
                From elevated Arabian Sea headlands and mature Alphonso orchards to
                dressed-laterite homes and valley farmland — browse by character, not
                crowded card grids.
              </p>
              <Link
                href="/properties"
                className="editorial-link text-xs font-medium tracking-[0.16em] text-forest uppercase hover:text-gold-dark"
              >
                <span>View Complete Portfolio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </EditorialReveal>

        {/* Staggered Asymmetric Masonry Canvas */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Tall lead Sea View frame + wide Farmland frame */}
          <div className="flex flex-col gap-10 lg:col-span-6">
            {seaView && (
              <EditorialReveal variant="curtain">
                <Link href={getHref(seaView.slug)} className="group block">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-parchment sm:aspect-[10/9] lg:aspect-[5/5]">
                    <Image
                      src={seaView.hero_image_url}
                      alt={`${seaView.name} in Guhagar, Konkan`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="editorial-image object-cover"
                    />
                    <div className="pointer-events-none absolute top-4 left-4 bg-forest-deep/85 px-3 py-1 text-[10px] tracking-[0.16em] text-gold uppercase tabular-nums">
                      {getCount(seaView.slug)} {getCount(seaView.slug) === 1 ? "Listing" : "Listings"}
                    </div>
                  </div>
                  {/* Overlapping editorial caption plaque */}
                  <div className="relative z-10 -mt-12 mr-4 border-t border-r border-gold/55 bg-ivory pt-5 pr-6 pb-4 sm:mr-14">
                    <p className="font-marathi text-xs text-gold-dark">
                      {seaView.marathi_label}
                    </p>
                    <div className="mt-1 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl text-forest group-hover:text-gold-dark transition-colors sm:text-3xl">
                          {seaView.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-muted">
                          {seaView.tagline}
                        </p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-dark" />
                    </div>
                  </div>
                </Link>
              </EditorialReveal>
            )}

            {farmland && (
              <EditorialReveal delay={0.08} variant="curtain" className="lg:pr-8">
                <Link href={getHref(farmland.slug)} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment">
                    <Image
                      src={farmland.hero_image_url}
                      alt={`${farmland.name} in Guhagar, Konkan`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="editorial-image object-cover"
                    />
                    <div className="pointer-events-none absolute top-4 left-4 bg-forest-deep/85 px-3 py-1 text-[10px] tracking-[0.16em] text-gold uppercase tabular-nums">
                      {getCount(farmland.slug)} {getCount(farmland.slug) === 1 ? "Listing" : "Listings"}
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-rule py-4">
                    <div>
                      <p className="font-marathi text-xs text-gold-dark">
                        {farmland.marathi_label}
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl text-forest group-hover:text-gold-dark transition-colors">
                        {farmland.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{farmland.tagline}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-gold-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </EditorialReveal>
            )}
          </div>

          {/* RIGHT COLUMN: Staggered down offset Orchard frame + Bungalows diptych + secondary directory */}
          <div className="flex flex-col gap-10 lg:col-span-6 lg:pt-14">
            {orchards && (
              <EditorialReveal delay={0.06} variant="curtain">
                <Link href={getHref(orchards.slug)} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-parchment lg:ml-6 lg:w-[calc(100%-1.5rem)]">
                    <Image
                      src={orchards.hero_image_url}
                      alt={`${orchards.name} in Guhagar, Konkan`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="editorial-image object-cover"
                    />
                    <div className="pointer-events-none absolute top-4 right-4 bg-forest-deep/85 px-3 py-1 text-[10px] tracking-[0.16em] text-gold uppercase tabular-nums">
                      {getCount(orchards.slug)} {getCount(orchards.slug) === 1 ? "Listing" : "Listings"}
                    </div>
                  </div>
                  <div className="relative z-10 -mt-10 ml-4 border-t border-l border-gold/55 bg-ivory pt-4 pl-6 pb-4 sm:ml-16">
                    <p className="font-marathi text-xs text-gold-dark">
                      {orchards.marathi_label}
                    </p>
                    <div className="mt-1 flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl text-forest group-hover:text-gold-dark transition-colors sm:text-3xl">
                          {orchards.name}
                        </h3>
                        <p className="mt-1 text-sm text-muted">{orchards.tagline}</p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-forest transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-dark" />
                    </div>
                  </div>
                </Link>
              </EditorialReveal>
            )}

            {bungalows && (
              <EditorialReveal delay={0.1} variant="curtain">
                <Link href={getHref(bungalows.slug)} className="group block">
                  <div className="grid grid-cols-12 items-end gap-3">
                    <div className="relative col-span-8 aspect-[4/3] overflow-hidden bg-parchment">
                      <Image
                        src={bungalows.hero_image_url}
                        alt={`${bungalows.name} in Guhagar, Konkan`}
                        fill
                        sizes="(max-width: 1024px) 66vw, 34vw"
                        className="editorial-image object-cover"
                      />
                      <div className="pointer-events-none absolute top-3 left-3 bg-forest-deep/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-gold uppercase tabular-nums">
                        {getCount(bungalows.slug)} {getCount(bungalows.slug) === 1 ? "Listing" : "Listings"}
                      </div>
                    </div>
                    <div className="relative col-span-4 aspect-[3/4] overflow-hidden bg-parchment border border-gold/30">
                      <Image
                        src="/images/loc-asgoli.jpg"
                        alt="Laterite stone village lane near Asgoli, Guhagar"
                        fill
                        sizes="(max-width: 1024px) 33vw, 16vw"
                        className="editorial-image object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-rule py-4">
                    <div>
                      <p className="font-marathi text-xs text-gold-dark">
                        {bungalows.marathi_label}
                      </p>
                      <h3 className="mt-0.5 font-display text-2xl text-forest group-hover:text-gold-dark transition-colors">
                        {bungalows.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{bungalows.tagline}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-gold-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </EditorialReveal>
            )}

            {/* Fine-line secondary category index */}
            {secondary.length > 0 && (
              <div className="border-t border-rule pt-4">
                <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
                  Additional Categories
                </p>
                <ul className="mt-3 divide-y divide-rule">
                  {secondary.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={getHref(cat.slug)}
                        className="group flex items-center justify-between py-3.5 text-sm transition-colors hover:text-gold-dark"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="font-display text-lg text-forest group-hover:text-gold-dark">
                            {cat.name}
                          </span>
                          {cat.marathi_label && (
                            <span className="font-marathi text-xs text-muted">
                              {cat.marathi_label}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-muted tabular-nums">
                          <span>{getCount(cat.slug)} listed</span>
                          <ArrowUpRight className="h-4 w-4 text-gold-dark transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
