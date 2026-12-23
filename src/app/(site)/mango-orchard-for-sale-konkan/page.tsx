import React from "react";
import type { Metadata } from "next";
import { SEO_LANDING_PAGES } from "@/lib/seo-landing-config";
import { getCategories, getLocations, getPublicProperties, getSiteSettings } from "@/lib/repository";
import { SeoLandingTemplate } from "@/components/seo/SeoLandingTemplate";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";
const cfg = SEO_LANDING_PAGES["mango-orchard-for-sale-konkan"];

export const metadata: Metadata = {
  title: cfg.title,
  description: cfg.description,
  alternates: { canonical: `${SITE_URL}${cfg.path}` },
  openGraph: { title: cfg.title, description: cfg.description, images: [cfg.heroImage] },
};

export default async function Page() {
  const [properties, categories, locations, settings] = await Promise.all([
    getPublicProperties(cfg.filter),
    getCategories(false),
    getLocations(false),
    getSiteSettings(),
  ]);
  const categoryNames = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
  return (
    <SeoLandingTemplate
      breadcrumbs={[{ label: "Home", href: "/" }, { label: cfg.h1, href: cfg.path }]}
      {...cfg}
      properties={properties}
      categoryNames={categoryNames}
      locations={locations}
      whatsappNumber={settings.whatsapp_number}
    />
  );
}
