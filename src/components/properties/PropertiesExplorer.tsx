"use client";

import React, { useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { SlidersHorizontal, RotateCcw, Search, X } from "lucide-react";
import { EditorialPropertyRow } from "./EditorialPropertyRow";
import type { AreaUnit, KonkanLocation, Property, PropertyCategory, PropertyStatus } from "@/lib/types";

interface PropertiesExplorerProps {
  initialProperties: Property[];
  categories: PropertyCategory[];
  locations: KonkanLocation[];
  districts: string[];
  talukas: string[];
  villages: string[];
  whatsappNumber: string;
  initialFilters: {
    category?: string;
    district?: string;
    taluka?: string;
    village?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    minArea?: string;
    areaUnit?: string;
    roadAccess?: string;
    seaView?: string;
    availability?: string;
    sort?: string;
    q?: string;
  };
  lockCategory?: string;
  basePath?: string;
}

export function PropertiesExplorer({
  initialProperties,
  categories,
  locations,
  districts,
  talukas,
  villages,
  whatsappNumber,
  initialFilters,
  lockCategory,
  basePath,
}: PropertiesExplorerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const targetPath = basePath || pathname;

  const [category, setCategory] = useState(lockCategory || initialFilters.category || "");
  const [district, setDistrict] = useState(initialFilters.district || "");
  const [taluka, setTaluka] = useState(initialFilters.taluka || "");
  const [village, setVillage] = useState(initialFilters.village || "");
  const [location, setLocation] = useState(initialFilters.location || "");
  const [minPrice, setMinPrice] = useState(initialFilters.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice || "");
  const [minArea, setMinArea] = useState(initialFilters.minArea || "");
  const [areaUnit, setAreaUnit] = useState<AreaUnit>((initialFilters.areaUnit as AreaUnit) || "Guntha");
  const [roadAccess, setRoadAccess] = useState(initialFilters.roadAccess === "true");
  const [seaView, setSeaView] = useState(initialFilters.seaView === "true");
  const [availability, setAvailability] = useState<PropertyStatus | "">(
    (initialFilters.availability as PropertyStatus) || ""
  );
  const [sort, setSort] = useState(initialFilters.sort || "newest");
  const [q, setQ] = useState(initialFilters.q || "");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.name])),
    [categories]
  );

  const applyFilters = (overrides?: Partial<Record<string, string | boolean>>) => {
    const state = {
      category: lockCategory || category,
      district,
      taluka,
      village,
      location,
      minPrice,
      maxPrice,
      minArea,
      areaUnit,
      roadAccess,
      seaView,
      availability,
      sort,
      q,
      ...overrides,
    };

    const params = new URLSearchParams();
    if (!lockCategory && state.category) params.set("category", String(state.category));
    if (state.district) params.set("district", String(state.district));
    if (state.taluka) params.set("taluka", String(state.taluka));
    if (state.village) params.set("village", String(state.village));
    if (state.location) params.set("location", String(state.location));
    if (state.minPrice) params.set("minPrice", String(state.minPrice));
    if (state.maxPrice) params.set("maxPrice", String(state.maxPrice));
    if (state.minArea) {
      params.set("minArea", String(state.minArea));
      params.set("areaUnit", String(state.areaUnit || "Guntha"));
    }
    if (state.roadAccess) params.set("roadAccess", "true");
    if (state.seaView) params.set("seaView", "true");
    if (state.availability) params.set("availability", String(state.availability));
    if (state.sort && state.sort !== "newest") params.set("sort", String(state.sort));
    if (state.q) params.set("q", String(state.q));

    const qs = params.toString();
    router.push(qs ? `${targetPath}?${qs}` : targetPath);
  };

  const resetAll = () => {
    if (!lockCategory) setCategory("");
    setDistrict("");
    setTaluka("");
    setVillage("");
    setLocation("");
    setMinPrice("");
    setMaxPrice("");
    setMinArea("");
    setAreaUnit("Guntha");
    setRoadAccess(false);
    setSeaView(false);
    setAvailability("");
    setSort("newest");
    setQ("");
    router.push(targetPath);
  };

  const activeCount = [
    !lockCategory && category,
    district,
    taluka,
    village,
    location,
    minPrice,
    maxPrice,
    minArea,
    roadAccess,
    seaView,
    availability,
    q,
  ].filter(Boolean).length;

  return (
    <div>
      {/* Compact architectural filter bar */}
      <div className="border-y border-rule bg-parchment/60 px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              applyFilters();
            }}
            className="flex flex-1 flex-wrap items-center gap-3"
          >
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search ID, village, or title..."
                aria-label="Search properties"
                className="w-full border border-rule bg-ivory py-2.5 pr-3 pl-9 text-sm text-charcoal focus:border-forest focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              aria-expanded={filtersOpen}
              className="inline-flex min-h-10 items-center gap-2 border border-forest/35 bg-ivory px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-forest uppercase hover:bg-forest hover:text-ivory transition-colors"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filters{activeCount > 0 ? ` (${activeCount})` : ""}</span>
            </button>

            <button
              type="submit"
              className="inline-flex min-h-10 items-center bg-forest px-5 py-2 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase hover:bg-forest-soft transition-colors"
            >
              Apply
            </button>

            {activeCount > 0 && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex min-h-10 items-center gap-1.5 px-3 py-2 text-[11px] font-medium tracking-[0.12em] text-muted uppercase hover:text-danger transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </form>

          <div className="flex items-center justify-between gap-4 border-t border-rule pt-3 lg:border-t-0 lg:pt-0">
            <span className="text-xs text-muted tabular-nums">
              {initialProperties.length}{" "}
              {initialProperties.length === 1 ? "property" : "properties"} found
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-properties" className="text-[11px] tracking-[0.14em] text-muted uppercase">
                Sort
              </label>
              <select
                id="sort-properties"
                value={sort}
                onChange={(e) => {
                  const val = e.target.value;
                  setSort(val);
                  applyFilters({ sort: val });
                }}
                className="border border-rule bg-ivory px-3 py-2 text-xs text-charcoal focus:border-forest focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expanded filter matrix */}
        {filtersOpen && (
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-rule pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {!lockCategory && (
              <div>
                <label htmlFor="f-cat" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                  Category
                </label>
                <select
                  id="f-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal"
                >
                  <option value="">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label htmlFor="f-district" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                District
              </label>
              <select
                id="f-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal"
              >
                <option value="">All Districts</option>
                {districts.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="f-taluka" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                Taluka
              </label>
              <select
                id="f-taluka"
                value={taluka}
                onChange={(e) => setTaluka(e.target.value)}
                className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal"
              >
                <option value="">All Talukas</option>
                {talukas.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="f-village" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                Village
              </label>
              <select
                id="f-village"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal"
              >
                <option value="">All Villages</option>
                {villages.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="f-min-price" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                Minimum Price (INR)
              </label>
              <input
                id="f-min-price"
                type="number"
                min={0}
                step={100000}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="e.g. 2000000"
                className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="f-max-price" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                Maximum Price (INR)
              </label>
              <input
                id="f-max-price"
                type="number"
                min={0}
                step={100000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="e.g. 15000000"
                className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="f-min-area" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                Minimum Land Area
              </label>
              <div className="mt-1.5 flex">
                <input
                  id="f-min-area"
                  type="number"
                  min={0}
                  step={0.5}
                  value={minArea}
                  onChange={(e) => setMinArea(e.target.value)}
                  placeholder="Min size"
                  className="w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal tabular-nums"
                />
                <select
                  aria-label="Area unit"
                  value={areaUnit}
                  onChange={(e) => setAreaUnit(e.target.value as AreaUnit)}
                  className="border border-l-0 border-rule bg-parchment px-2.5 text-xs text-forest"
                >
                  <option value="Guntha">Guntha</option>
                  <option value="Acre">Acre</option>
                  <option value="Sq. Ft.">Sq. Ft.</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="f-status" className="block text-[10px] font-medium tracking-[0.18em] text-forest uppercase">
                Availability
              </label>
              <select
                id="f-status"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as PropertyStatus | "")}
                className="mt-1.5 w-full border border-rule bg-ivory px-3 py-2.5 text-sm text-charcoal"
              >
                <option value="">All Statuses</option>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 sm:col-span-2 lg:col-span-3">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-charcoal">
                <input
                  type="checkbox"
                  checked={roadAccess}
                  onChange={(e) => setRoadAccess(e.target.checked)}
                  className="h-4 w-4 accent-forest"
                />
                <span>Road Access Only</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-charcoal">
                <input
                  type="checkbox"
                  checked={seaView}
                  onChange={(e) => setSeaView(e.target.checked)}
                  className="h-4 w-4 accent-forest"
                />
                <span>Sea View Only</span>
              </label>
              <select
                aria-label="Quick location preset"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border border-rule bg-ivory px-3 py-2 text-xs text-charcoal"
              >
                <option value="">Any Coastal Belt</option>
                {locations.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="inline-flex min-h-10 items-center gap-1 border border-rule px-4 py-2 text-[11px] uppercase tracking-[0.12em] text-muted hover:text-forest"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  applyFilters();
                  setFiltersOpen(false);
                }}
                className="inline-flex min-h-10 items-center bg-forest px-5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory hover:bg-forest-soft"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Results list */}
      {initialProperties.length === 0 ? (
        <div className="border-b border-rule py-24 text-center">
          <p className="text-[11px] tracking-[0.22em] text-gold-dark uppercase">
            No Matches
          </p>
          <h3 className="mt-3 font-display text-3xl text-forest">
            No listings match your current filters
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted">
            Broaden your price range, switch village filters, or clear selections to
            view the full Konkan portfolio.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-7 inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:bg-forest-soft"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div>
          {initialProperties.map((property, idx) => (
            <EditorialPropertyRow
              key={property.id}
              property={property}
              categoryName={categoryMap.get(property.category_slug) || property.category_slug}
              whatsappNumber={whatsappNumber}
              index={idx}
              reverse={idx % 2 === 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
