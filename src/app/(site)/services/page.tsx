import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  FileCheck2,
  Home,
  MapPinned,
  Repeat,
  Scale,
} from "lucide-react";
import { getSeoPage } from "@/lib/repository";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("/services");
  return {
    title: seo?.meta_title || "Services | Konkan Property Consultancy",
    description:
      seo?.meta_description ||
      "Property buying advisory, resale representation, guided Konkan site visits, and documentation coordination.",
    alternates: { canonical: `${SITE_URL}/services` },
  };
}

const SERVICES = [
  {
    index: "1",
    icon: Compass,
    title: "Buyer Advisory & Land Sourcing",
    description:
      "Tailored shortlisting of agricultural land, mango orchards, sea-facing parcels, and coastal residences across Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Dapoli, and Chiplun.",
    points: [
      "Requirement profiling by budget, Guntha/Acre size & terrain",
      "Shortlisting road-accessible coastal or orchard options",
      "Honest overview of regional connectivity & surroundings",
    ],
  },
  {
    index: "2",
    icon: Repeat,
    title: "Selling & Resale Representation",
    description:
      "Structured property presentation for owners seeking discreet, qualified enquiries for land, orchards, or existing coastal homes.",
    points: [
      "Secure intake via our Sell Your Property portal",
      "Editorial photography & structured listing presentation",
      "Screening buyer interest prior to site visit scheduling",
    ],
  },
  {
    index: "3",
    icon: MapPinned,
    title: "Accompanied Site Visit Assistance",
    description:
      "Coordinated weekend and weekday visits across Guhagar taluka so outstation buyers from Mumbai, Pune, and Thane can inspect multiple properties efficiently.",
    points: [
      "Route planning across coastal hamlets & inland valleys",
      "On-site walk-through of approach lanes & boundaries",
      "Local context on water, power & nearby civic hubs",
    ],
  },
  {
    index: "4",
    icon: FileCheck2,
    title: "Documentation Coordination",
    description:
      "Practical coordination connecting buyers and sellers with independent local legal advocates and revenue specialists for due diligence.",
    points: [
      "Document checklist tracking (7/12, 8A, NA sanction, etc.)",
      "Survey / demarcation appointment coordination",
      "Sub-registrar scheduling support (advisory only)",
    ],
  },
  {
    index: "5",
    icon: Home,
    title: "Second-Home & Villa Guidance",
    description:
      "Contextual guidance for clients exploring laterite-and-teak coastal homes, heritage house resales, or coastal land near serene beaches.",
    points: [
      "Resale bungalow inspections & comparative orientation",
      "Plot orientation, slope & road-frontage evaluation",
      "Long-term coastal stewardship considerations",
    ],
  },
  {
    index: "6",
    icon: Scale,
    title: "Transparent Deal Facilitation",
    description:
      "Structured negotiation communication ensuring both parties understand timelines, payment milestones, and independent legal verification requirements.",
    points: [
      "Clear separation of verified facts vs. pending checks",
      "No hidden public legal claims or fabricated approvals",
      "Respectful confidentiality for both buyer & seller details",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
            Consultancy Scope
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Our Services
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/82 sm:text-base">
            Thoughtful, local-first support for buying, selling, and reselling land,
            orchards, plots, and homes across Guhagar and the Konkan region.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.index}
                className="flex flex-col border border-rule bg-parchment/40 p-8"
              >
                <div className="flex items-center justify-between border-b border-rule pb-4">
                  <Icon className="h-6 w-6 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-[11px] tracking-[0.2em] text-muted tabular-nums">
                    {service.index}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-2xl text-forest">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-2 border-t border-rule pt-5 text-xs leading-relaxed text-muted">
                  {service.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-gold-dark" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-rule bg-forest p-8 text-ivory sm:flex-row sm:items-center sm:p-12">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl">
              Planning a purchase or resale in Guhagar?
            </h2>
            <p className="mt-2 text-sm text-ivory/80">
              Speak directly with our consultancy desk or submit your property details
              for a private callback.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold tracking-[0.16em] text-forest uppercase hover:bg-ivory transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/sell-property"
              className="inline-flex min-h-12 items-center border border-ivory/40 px-6 py-3 text-xs font-medium tracking-[0.16em] text-ivory uppercase hover:border-gold hover:text-gold transition-colors"
            >
              List Your Property
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
