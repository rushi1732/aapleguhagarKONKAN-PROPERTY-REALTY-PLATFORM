import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  getCategories,
  getLocations,
  getPropertyFilterOptions,
  getPublicPropertiesPaginated,
  getSeoPage,
  getSiteSettings,
} from "@/lib/repository";
import { PropertiesExplorer } from "@/components/properties/PropertiesExplorer";
import {
  parsePropertyFilters,
  type FilterSearchParams,
} from "@/components/properties/CategoryPageTemplate";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<FilterSearchParams>;
}): Promise<Metadata> {
  const resolved = await searchParams;
  const pageParam = Array.isArray(resolved.page) ? resolved.page[0] : resolved.page;
  const page = Math.max(1, Number(pageParam) || 1);
  const seo = await getSeoPage("/properties");
  const canonical = page > 1 ? `${SITE_URL}/properties?page=${page}` : `${SITE_URL}/properties`;
  const titleBase = seo?.meta_title || "All Properties in Guhagar & Konkan";
  return {
    title: page > 1 ? `${titleBase} — Page ${page}` : titleBase,
    description:
      seo?.meta_description ||
      "Browse and filter Konkan agricultural land, mango orchards, sea view parcels, and coastal bungalows across Guhagar and Ratnagiri.",
    alternates: { canonical },
  };
}

export default async function AllPropertiesPage({
  searchParams,
}: {
  searchParams: Promise<FilterSearchParams>;
}) {
  const resolved = await searchParams;
  const pageParam = Array.isArray(resolved.page) ? resolved.page[0] : resolved.page;
  const page = Math.max(1, Number(pageParam) || 1);
  const { query, raw } = parsePropertyFilters(resolved);

  const [paged, categories, locations, options, settings] = await Promise.all([
    getPublicPropertiesPaginated(query, page, 6),
    getCategories(false),
    getLocations(false),
    getPropertyFilterOptions(),
    getSiteSettings(),
  ]);

  const buildPageHref = (targetPage: number) => {
    const params = new URLSearchParams();
    Object.entries(raw).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    params.set("page", String(targetPage));
    return `/properties?${params.toString()}`;
  };

  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <p className="text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
            Konkan Portfolio
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            All Properties
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            Filter land parcels, Alphonso mango orchards, bungalows, and sea view
            holdings across Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Chiplun,
            Dapoli, and Ratnagiri.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            <Link
              href="/properties"
              className={`border px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                !raw.category
                  ? "border-gold bg-gold text-forest font-semibold"
                  : "border-ivory/25 text-ivory/85 hover:border-gold hover:text-gold"
              }`}
            >
              All
            </Link>
            {categories.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                href={`/properties?category=${c.slug}`}
                className={`border px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  raw.category === c.slug
                    ? "border-gold bg-gold text-forest font-semibold"
                    : "border-ivory/25 text-ivory/85 hover:border-gold hover:text-gold"
                }`}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <PropertiesExplorer
          initialProperties={paged.items}
          categories={categories}
          locations={locations}
          districts={options.districts}
          talukas={options.talukas}
          villages={options.villages}
          whatsappNumber={settings.whatsapp_number}
          initialFilters={raw}
          basePath="/properties"
        />

        {paged.totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="mt-12 flex items-center justify-between border-t border-rule pt-6 text-xs"
          >
            <span className="text-muted tabular-nums">
              Page {paged.page} of {paged.totalPages} ({paged.total} total)
            </span>
            <div className="flex items-center gap-2">
              {paged.page > 1 && (
                <Link
                  href={buildPageHref(paged.page - 1)}
                  className="border border-rule px-4 py-2 font-medium text-forest hover:bg-parchment"
                >
                  Previous
                </Link>
              )}
              {Array.from({ length: paged.totalPages }, (_, i) => i + 1).map((num) => (
                <Link
                  key={num}
                  href={buildPageHref(num)}
                  className={`border px-3.5 py-2 tabular-nums ${
                    num === paged.page
                      ? "border-forest bg-forest text-ivory"
                      : "border-rule text-forest hover:bg-parchment"
                  }`}
                >
                  {num}
                </Link>
              ))}
              {paged.page < paged.totalPages && (
                <Link
                  href={buildPageHref(paged.page + 1)}
                  className="border border-rule px-4 py-2 font-medium text-forest hover:bg-parchment"
                >
                  Next
                </Link>
              )}
            </div>
          </nav>
        )}
      </section>
    </div>
  );
}
