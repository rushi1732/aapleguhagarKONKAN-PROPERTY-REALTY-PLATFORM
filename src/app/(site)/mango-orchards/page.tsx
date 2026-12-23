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
  const cat = await getCategoryBySlug("mango-orchards");
  const rawTitle = cat?.seo_title || "Mango Orchards Collection (आंबा बाग) | Guhagar";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description: cat?.seo_description || "Explore Alphonso mango orchards (आंबा बाग) across Konkan.",
    alternates: { canonical: `${SITE_URL}/mango-orchards` },
  };
}

export default async function MangoOrchardsPage({
  searchParams,
}: {
  searchParams: Promise<FilterSearchParams>;
}) {
  return (
    <CategoryPageTemplate
      slug="mango-orchards"
      basePath="/mango-orchards"
      searchParams={await searchParams}
    />
  );
}
