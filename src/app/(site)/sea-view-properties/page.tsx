import React from "react";
import type { Metadata } from "next";
import { getCategoryBySlug } from "@/lib/repository";
import {
  CategoryPageTemplate,
  type FilterSearchParams,
} from "@/components/properties/CategoryPageTemplate";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cat = await getCategoryBySlug("sea-view-properties");
  const rawTitle = cat?.seo_title || "Sea View Land in Konkan & Guhagar";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description: cat?.seo_description || "Discover coastal sea view properties in Guhagar and Konkan.",
    alternates: { canonical: `${SITE_URL}/sea-view-properties` },
  };
}

export default async function SeaViewPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<FilterSearchParams>;
}) {
  return (
    <CategoryPageTemplate
      slug="sea-view-properties"
      basePath="/sea-view-properties"
      searchParams={await searchParams}
    />
  );
}
