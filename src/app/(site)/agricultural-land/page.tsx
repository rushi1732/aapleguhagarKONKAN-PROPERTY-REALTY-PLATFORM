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
  const cat = await getCategoryBySlug("agricultural-land");
  const rawTitle = cat?.seo_title || "Konkan Agricultural Land | Guhagar";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description: cat?.seo_description || "Explore Konkan agricultural land (शेत जमीन) in Guhagar.",
    alternates: { canonical: `${SITE_URL}/agricultural-land` },
  };
}

export default async function AgriculturalLandPage({
  searchParams,
}: {
  searchParams: Promise<FilterSearchParams>;
}) {
  return (
    <CategoryPageTemplate
      slug="agricultural-land"
      basePath="/agricultural-land"
      searchParams={await searchParams}
    />
  );
}
