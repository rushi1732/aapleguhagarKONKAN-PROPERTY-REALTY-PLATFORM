import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Eye, Handshake, ShieldCheck } from "lucide-react";
import { getLocations, getSeoPage, getTestimonials } from "@/lib/repository";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("/about");
  const rawTitle = seo?.meta_title || "About Aaple Guhagar | Konkan Property Consultancy";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description:
      seo?.meta_description ||
      "A local property consultancy focused on transparent buying, selling, and resale across Guhagar and Konkan.",
    alternates: { canonical: `${SITE_URL}/about` },
  };
}

const VALUES = [
  {
    icon: Compass,
    title: "Deep Regional Roots",
    text: "Every listing is approached with local awareness of village topography, red-laterite soil zones, approach lanes, and seasonal coastal conditions across Guhagar taluka.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Information First",
    text: "We never exaggerate approvals, land conversion status, or sea proximity. Document readiness is presented clearly based strictly on admin-verified records.",
  },
  {
    icon: Eye,
    title: "Calm Editorial Presentation",
    text: "Rather than cluttered brokerage spam, properties are documented thoughtfully with clear photography, honest unit measurements, and direct WhatsApp access.",
  },
  {
    icon: Handshake,
    title: "End-to-End Coordination",
    text: "From initial discovery and accompanied site visits through independent legal due diligence and registration coordination, buyers and sellers stay informed.",
  },
];

export default async function AboutPage() {
  const [locations, testimonials] = await Promise.all([
    getLocations(false),
    getTestimonials(false),
  ]);

  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
              About Aaple Guhagar
            </p>
            <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl lg:text-[54px]">
              Discover Land. Own Your Konkan Dream.
            </h1>
            <p className="mt-6 text-sm leading-7 text-ivory/82 sm:text-base">
              Aaple Guhagar is a focused Konkan property buying, selling, and resale
              consultancy serving families, orchard stewards, and long-horizon land
              buyers drawn to Guhagar and the Ratnagiri coastline.
            </p>
            <p className="mt-4 text-xs text-gold/90">
              Note: Business history, founder credentials, and client stories are kept
              intentionally free of fabricated claims until verified company details
              are published via the Admin Dashboard.
            </p>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-6">
            <Image
              src="/images/loc-guhagar.jpg"
              alt="Guhagar shoreline at early morning in Konkan"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="border-b border-rule pb-6">
          <p className="text-[11px] tracking-[0.22em] text-gold-dark uppercase">
            Consultancy Philosophy
          </p>
          <h2 className="mt-2 font-display text-3xl text-forest sm:text-4xl">
            How We Work Across Konkan
          </h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-rule border-b border-rule md:grid-cols-2 md:divide-y-0">
          {VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className={`py-10 ${
                  idx % 2 === 0 ? "md:pr-12 md:border-r md:border-rule" : "md:pl-12"
                } ${idx < 2 ? "md:border-b md:border-rule" : ""}`}
              >
                <Icon className="h-6 w-6 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl text-forest">{val.title}</h3>
                <p className="mt-3 text-sm leading-7 text-charcoal/85">{val.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-parchment/60 border-t border-rule">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-gold-dark uppercase">
                Service Footprint
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest sm:text-4xl">
                Villages &amp; Corridors We Cover
              </h2>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:text-gold-dark"
            >
              <span>Browse Inventory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/properties?location=${loc.slug}`}
                className="border-b border-rule pb-4 group"
              >
                <h3 className="font-display text-xl text-forest group-hover:text-gold-dark transition-colors">
                  {loc.name}
                </h3>
                <p className="mt-1 text-xs text-gold-dark">{loc.distance_note}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{loc.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="border-b border-rule pb-6">
            <p className="text-[11px] tracking-[0.22em] text-gold-dark uppercase">
              Client Notes (Sample Slots)
            </p>
            <h2 className="mt-2 font-display text-3xl text-forest sm:text-4xl">
              Words From Our Desk
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between border border-rule bg-parchment/45 p-7"
              >
                <div>
                  {t.is_demo && (
                    <span className="inline-block border border-gold px-2 py-0.5 text-[10px] font-medium tracking-[0.14em] text-forest uppercase">
                      Placeholder Entry
                    </span>
                  )}
                  <p className="mt-4 font-display text-lg leading-relaxed text-forest font-normal">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-rule pt-4 text-xs">
                  <p className="font-semibold text-forest">{t.author_name}</p>
                  <p className="mt-0.5 text-muted">
                    {t.author_location} · {t.property_context}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
