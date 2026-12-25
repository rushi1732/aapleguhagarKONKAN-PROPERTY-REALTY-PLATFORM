import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  getCategories,
  getLocations,
  getPublicProperties,
  getSeoPage,
  getSiteSettings,
} from "@/lib/repository";
import { HomeHero } from "@/components/home/HomeHero";
import { PropertyDiscoverySection } from "@/components/home/PropertyDiscoverySection";
import { FeaturedShowcase } from "@/components/home/FeaturedShowcase";
import { ExploreKonkanAtlas } from "@/components/home/ExploreKonkanAtlas";
import { DroneShowcase } from "@/components/home/DroneShowcase";
import { ExperienceChapter } from "@/components/home/ExperienceChapter";
import { EditorialReveal } from "@/components/motion/EditorialReveal";
import { SITE_URL } from "@/lib/env";
import { realEstateAgentSchema } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("/");
  const settings = await getSiteSettings();
  const rawTitle = seo?.meta_title || settings.default_seo_title;
  const titleObj = /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle;
  return {
    title: titleObj,
    description: seo?.meta_description || settings.default_seo_description,
    alternates: { canonical: `${SITE_URL}/` },
    openGraph: {
      title: rawTitle,
      description: seo?.meta_description || settings.default_seo_description,
      url: `${SITE_URL}/`,
      images: [seo?.og_image_url || settings.hero_image_url],
    },
  };
}

export default async function HomePage() {
  const [settings, categories, locations, allProperties] = await Promise.all([
    getSiteSettings(),
    getCategories(false),
    getLocations(false),
    getPublicProperties({ sort: "newest" }),
  ]);

  const featuredPool = allProperties.filter((p) => p.is_featured && p.status !== "sold");
  const featured = (featuredPool.length > 0 ? featuredPool : allProperties).slice(0, 4);
  const spotlight = featured[0] || null;

  const countsByCategory: Record<string, number> = {};
  const countsByLocation: Record<string, number> = {};
  for (const prop of allProperties) {
    countsByCategory[prop.category_slug] = (countsByCategory[prop.category_slug] || 0) + 1;
    if (prop.location_slug) {
      countsByLocation[prop.location_slug] = (countsByLocation[prop.location_slug] || 0) + 1;
    }
  }

  const categoryNames: Record<string, string> = Object.fromEntries(
    categories.map((c) => [c.slug, c.name])
  );

  const activeListings = allProperties.filter((p) => p.status === "available").length;

  const jsonLd = realEstateAgentSchema(settings);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Asymmetric Editorial Split Hero + Floating Property Panel + Integrated Search */}
      <HomeHero
        settings={settings}
        categories={categories}
        locations={locations}
        spotlightProperty={spotlight}
        stats={{
          activeListings,
          corridors: locations.length,
          categories: categories.length,
        }}
      />

      {/* 2. Asymmetric Masonry Editorial Property Discovery */}
      <PropertyDiscoverySection
        categories={categories}
        countsByCategory={countsByCategory}
      />

      {/* 3. Immersive Full-Width Featured Property Showcase */}
      <FeaturedShowcase
        properties={featured}
        categoryNames={categoryNames}
        whatsappNumber={settings.whatsapp_number}
      />

      {/* 4. Interactive Explore Konkan Coastal Atlas */}
      <ExploreKonkanAtlas
        locations={locations}
        countsByLocation={countsByLocation}
      />

      {/* 5. Cinematic Drone Aerial Photography Showcase */}
      <DroneShowcase />

      {/* 6. Buying, Selling & Resale Experience + 6-Pillar Trust Ledger */}
      <ExperienceChapter whatsappNumber={settings.whatsapp_number} />

      {/* 7. Closing Architectural Consultation Band */}
      <section className="relative overflow-hidden bg-forest-deep text-ivory border-t border-ivory/10">
        <Image
          src={settings.cta_image_url || "/images/cat-sea-view.jpg"}
          alt="Serene Konkan coastal headland overlooking the Arabian Sea"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(14,31,26,0.94) 0%, rgba(14,31,26,0.82) 55%, rgba(14,31,26,0.72) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.26em] text-gold uppercase">
                Begin a Conversation
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.08] sm:text-5xl lg:text-[54px]">
                {settings.cta_headline}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                Speak directly with our Guhagar consultancy desk for coastal land,
                mango orchard acquisitions, bungalows, or confidential property resale.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/properties"
                  className="inline-flex min-h-12 items-center gap-2.5 bg-gold px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-forest uppercase transition-colors hover:bg-ivory"
                >
                  <span>Explore Properties</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center border border-ivory/40 px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold"
                >
                  Contact Our Team
                </Link>
              </div>
            </EditorialReveal>

            <div className="border border-ivory/15 bg-forest-deep/80 p-6 backdrop-blur-md lg:col-span-5 sm:p-8">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-gold uppercase">
                Direct Consultancy Desk
              </p>
              <ul className="mt-5 space-y-4 text-sm text-ivory/85">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{settings.office_address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={`tel:${settings.phone_display.replace(/[^\d+]/g, "")}`}
                    className="tabular-nums hover:text-gold transition-colors"
                  >
                    {settings.phone_display}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-gold transition-colors"
                  >
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{settings.office_hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
