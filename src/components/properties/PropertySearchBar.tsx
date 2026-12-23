"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { trackSeoEvent } from "@/components/analytics/GoogleAnalytics";
import type { KonkanLocation, PropertyCategory } from "@/lib/types";

interface PropertySearchBarProps {
  categories: PropertyCategory[];
  locations: KonkanLocation[];
}

const BUDGET_RANGES = [
  { label: "Any Budget", value: "" },
  { label: "Up to ₹ 30 Lakh", value: "0-3000000" },
  { label: "₹ 30 Lakh – ₹ 75 Lakh", value: "3000000-7500000" },
  { label: "₹ 75 Lakh – ₹ 1.5 Cr", value: "7500000-15000000" },
  { label: "₹ 1.5 Cr & Above", value: "15000000-0" },
];

export function PropertySearchBar({ categories, locations }: PropertySearchBarProps) {
  const router = useRouter();
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (location) params.set("location", location);
    if (budget) {
      const [min, max] = budget.split("-");
      if (min && Number(min) > 0) params.set("minPrice", min);
      if (max && Number(max) > 0) params.set("maxPrice", max);
    }
    trackSeoEvent("property_search", {
      category: category || "all",
      location: location || "all",
      budget: budget || "any",
      source: "search_bar",
    });
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  };

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Search Konkan properties"
      className="grid w-full grid-cols-1 divide-y divide-ivory/15 border border-ivory/25 bg-forest-deep/80 backdrop-blur-md md:grid-cols-12 md:divide-x md:divide-y-0"
    >
      <div className="px-5 py-3.5 md:col-span-3">
        <label
          htmlFor="hero-category"
          className="block text-[10px] font-medium tracking-[0.2em] text-gold uppercase"
        >
          Property Category
        </label>
        <select
          id="hero-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="mt-1 w-full bg-transparent text-sm text-ivory focus:outline-none [&>option]:bg-forest-deep [&>option]:text-ivory"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="px-5 py-3.5 md:col-span-3">
        <label
          htmlFor="hero-location"
          className="block text-[10px] font-medium tracking-[0.2em] text-gold uppercase"
        >
          Location
        </label>
        <select
          id="hero-location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-1 w-full bg-transparent text-sm text-ivory focus:outline-none [&>option]:bg-forest-deep [&>option]:text-ivory"
        >
          <option value="">All Konkan Locations</option>
          {locations.map((loc) => (
            <option key={loc.slug} value={loc.slug}>
              {loc.name}
            </option>
          ))}
        </select>
      </div>

      <div className="px-5 py-3.5 md:col-span-4">
        <label
          htmlFor="hero-budget"
          className="block text-[10px] font-medium tracking-[0.2em] text-gold uppercase"
        >
          Budget Range
        </label>
        <select
          id="hero-budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="mt-1 w-full bg-transparent text-sm text-ivory focus:outline-none [&>option]:bg-forest-deep [&>option]:text-ivory"
        >
          {BUDGET_RANGES.map((b) => (
            <option key={b.label} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>
      </div>

      <div className="p-2 md:col-span-2 md:p-2">
        <button
          type="submit"
          className="flex h-full min-h-12 w-full items-center justify-center gap-2 bg-gold px-4 text-xs font-semibold tracking-[0.16em] text-forest uppercase transition-colors hover:bg-ivory"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
}
