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
  const cat = await getCategoryBySlug("bungalows-villas");
  const rawTitle = cat?.seo_title || "Bungalow for Sale in Guhagar | Coastal Villas";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description: cat?.seo_description || "Browse coastal bungalows and villas in Guhagar.",
    alternates: { canonical: `${SITE_URL}/bungalows-villas` },
  };
}

export default async function BungalowsVillasPage({
  searchParams,
}: {
  searchParams: Promise<FilterSearchParams>;
}) {
  return (
    <CategoryPageTemplate
      slug="bungalows-villas"
      basePath="/bungalows-villas"
      searchParams={await searchParams}
    />
  );
}
