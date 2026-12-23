import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  getCategories,
  getCategoryBySlug,
  getLocations,
  getPropertyFilterOptions,
  getPublicProperties,
  getSiteSettings,
} from "@/lib/repository";
import { PropertiesExplorer } from "./PropertiesExplorer";

export type FilterSearchParams = Record<string, string | string[] | undefined>;

function str(val: string | string[] | undefined): string {
  return Array.isArray(val) ? val[0] || "" : val || "";
}

export function parsePropertyFilters(searchParams: FilterSearchParams, lockCategory?: string) {
  const category = lockCategory || str(searchParams.category);
  const district = str(searchParams.district);
  const taluka = str(searchParams.taluka);
  const village = str(searchParams.village);
  const location = str(searchParams.location);
  const minPriceStr = str(searchParams.minPrice);
  const maxPriceStr = str(searchParams.maxPrice);
  const minAreaStr = str(searchParams.minArea);
  const areaUnit = str(searchParams.areaUnit) as "Guntha" | "Acre" | "Sq. Ft." | "";
  const roadAccess = str(searchParams.roadAccess);
  const seaView = str(searchParams.seaView);
  const availability = str(searchParams.availability) as "available" | "reserved" | "sold" | "all" | "";
  const sort = str(searchParams.sort) as "newest" | "price_asc" | "price_desc" | "";
  const q = str(searchParams.q);

  return {
    query: {
      category: category || undefined,
      district: district || undefined,
      taluka: taluka || undefined,
      village: village || undefined,
      location: location || undefined,
      minPrice: minPriceStr ? Number(minPriceStr) : undefined,
      maxPrice: maxPriceStr ? Number(maxPriceStr) : undefined,
      minArea: minAreaStr ? Number(minAreaStr) : undefined,
      areaUnit: areaUnit || undefined,
      roadAccess: roadAccess === "true",
      seaView: seaView === "true",
      availability: availability || undefined,
      sort: sort || "newest",
      q: q || undefined,
    },
    raw: {
      category,
      district,
      taluka,
      village,
      location,
      minPrice: minPriceStr,
      maxPrice: maxPriceStr,
      minArea: minAreaStr,
      areaUnit,
      roadAccess,
      seaView,
      availability,
      sort,
      q,
    },
  };
}

interface CategoryPageTemplateProps {
  slug: string;
  basePath: string;
  searchParams: FilterSearchParams;
}

export async function CategoryPageTemplate({
  slug,
  basePath,
  searchParams,
}: CategoryPageTemplateProps) {
  const { query, raw } = parsePropertyFilters(searchParams, slug);

  const [category, properties, categories, locations, options, settings] =
    await Promise.all([
      getCategoryBySlug(slug),
      getPublicProperties(query),
      getCategories(false),
      getLocations(false),
      getPropertyFilterOptions(),
      getSiteSettings(),
    ]);

  const title = category?.name || "Properties";
  const heroImage = category?.hero_image_url || "/images/hero-guhagar-coast.jpg";

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-forest-deep text-ivory">
        <Image
          src={heroImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,31,26,0.7) 0%, rgba(14,31,26,0.88) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-gold uppercase hover:text-ivory transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Properties</span>
          </Link>
          {category?.marathi_label && (
            <p className="mt-5 font-marathi text-sm text-gold">
              {category.marathi_label}
            </p>
          )}
          <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/82 sm:text-base">
            {category?.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <PropertiesExplorer
          initialProperties={properties}
          categories={categories}
          locations={locations}
          districts={options.districts}
          talukas={options.talukas}
          villages={options.villages}
          whatsappNumber={settings.whatsapp_number}
          initialFilters={raw}
          lockCategory={slug}
          basePath={basePath}
        />
      </section>
    </div>
  );
}
