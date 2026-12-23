import React from "react";
import {
  adminGetAllProperties,
  getCategories,
  getLocations,
} from "@/lib/repository";
import { PropertiesManager } from "@/components/admin/PropertiesManager";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  const [properties, categories, locations] = await Promise.all([
    adminGetAllProperties(),
    getCategories(true),
    getLocations(true),
  ]);

  return (
    <PropertiesManager
      initialProperties={properties}
      categories={categories}
      locations={locations}
    />
  );
}
