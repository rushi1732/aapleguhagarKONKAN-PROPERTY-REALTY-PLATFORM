import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EditorialPropertyRow } from "@/components/properties/EditorialPropertyRow";
import { faqSchema, type BreadcrumbItem, type FaqItem } from "@/lib/seo";
import type { KonkanLocation, Property } from "@/lib/types";

interface SeoLandingTemplateProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  sections: Array<{ heading: string; body: string }>;
  properties: Property[];
  categoryNames: Record<string, string>;
  locations: KonkanLocation[];
  faqs: FaqItem[];
  relatedLinks: Array<{ label: string; href: string }>;
  whatsappNumber: string;
}

export function SeoLandingTemplate({
  breadcrumbs,
  eyebrow,
  h1,
  intro,
  heroImage,
  heroAlt,
  sections,
  properties,
  categoryNames,
  locations,
  faqs,
  relatedLinks,
  whatsappNumber,
}: SeoLandingTemplateProps) {
  return (
    <div className="pt-20">
      {faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      )}

      {/* Editorial Header */}
      <section className="relative overflow-hidden bg-forest-deep text-ivory">
        <Image
          src={heroImage}
          alt={heroAlt}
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
          <Breadcrumbs items={breadcrumbs} dark />
          <p className="mt-5 text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-3xl leading-tight font-semibold sm:text-5xl">
            {h1}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
            {intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/properties"
              className="inline-flex min-h-11 items-center gap-2 bg-gold px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-forest uppercase hover:bg-ivory transition-colors"
            >
              <span>Browse All Listings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center border border-ivory/40 px-6 py-2.5 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:border-gold hover:text-gold transition-colors"
            >
              Schedule Site Visit
            </Link>
          </div>
        </div>
      </section>

      {/* Relevant Live Listings */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              Available Listings
            </h2>
            <p className="mt-1 text-sm text-muted">
              {properties.length > 0
                ? `${properties.length} live ${properties.length === 1 ? "property" : "properties"} currently published in Supabase.`
                : "New verified listings are being added soon. Contact our Guhagar desk for off-market availability."}
            </p>
          </div>
          <Link
            href="/sell-property"
            className="text-xs font-medium tracking-[0.12em] text-forest uppercase underline underline-offset-4 hover:text-gold-dark"
          >
            List a Property Here
          </Link>
        </div>

        {properties.length > 0 ? (
          <div>
            {properties.map((p, idx) => (
              <EditorialPropertyRow
                key={p.id}
                property={p}
                categoryName={categoryNames[p.category_slug] || p.category_slug}
                whatsappNumber={whatsappNumber}
                index={idx}
                reverse={idx % 2 === 1}
              />
            ))}
          </div>
        ) : (
          <div className="border-b border-rule py-14">
            <p className="max-w-xl text-sm leading-relaxed text-charcoal/85">
              We regularly onboard properties across Guhagar, Hedavi, Velneshwar,
              Anjanvel, Asgoli, Chiplun, and Dapoli. Share your requirement with our
              consultancy desk to receive verified options as soon as they are published.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:bg-forest-soft"
              >
                <span>Share Requirement</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center border border-rule px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:bg-parchment"
              >
                Read Buyer Guides
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Original Guide Content */}
      <section className="border-t border-rule bg-parchment/50">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-8 lg:col-span-8">
            {sections.map((s) => (
              <article key={s.heading}>
                <h2 className="font-display text-2xl font-semibold text-forest">
                  {s.heading}
                </h2>
                <p className="mt-3 text-sm leading-7 text-charcoal/90 sm:text-[15px]">
                  {s.body}
                </p>
              </article>
            ))}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-rule bg-ivory p-6">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                Explore Konkan Locations
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {locations.map((loc) => (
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

            {relatedLinks.length > 0 && (
              <div className="border border-rule bg-ivory p-6">
                <h3 className="text-xs font-semibold tracking-[0.16em] text-gold-dark uppercase">
                  Related Pages &amp; Guides
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {relatedLinks.map((rl) => (
                    <li key={rl.href}>
                      <Link
                        href={rl.href}
                        className="inline-flex items-center gap-1.5 text-forest hover:text-gold-dark underline underline-offset-4"
                      >
                        {rl.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Visible FAQs matching FAQPage JSON-LD */}
      {faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-rule border-y border-rule">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-forest sm:text-base">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-gold-dark transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-7 text-charcoal/85">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
