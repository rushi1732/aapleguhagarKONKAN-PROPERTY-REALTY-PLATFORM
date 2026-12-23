import React from "react";
import { getCategories, getLocations, getTestimonials } from "@/lib/repository";
import { CatalogManager } from "@/components/admin/CatalogManager";

export const dynamic = "force-dynamic";

export default async function AdminCatalogPage() {
  const [categories, locations, testimonials] = await Promise.all([
    getCategories(true),
    getLocations(true),
    getTestimonials(true),
  ]);

  return (
    <CatalogManager
      initialCategories={categories}
      initialLocations={locations}
      initialTestimonials={testimonials}
    />
  );
}
