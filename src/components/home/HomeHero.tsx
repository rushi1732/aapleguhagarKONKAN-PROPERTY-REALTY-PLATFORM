"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, MapPin, Plus, Search } from "lucide-react";
import { formatArea, formatInrPrice } from "@/lib/format";
import { buildCanonicalPropertyPath } from "@/lib/seo";
import { trackSeoEvent } from "@/components/analytics/GoogleAnalytics";
import type {
  KonkanLocation,
  Property,
  PropertyCategory,
  SiteSettings,
} from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

interface HomeHeroProps {
  settings: SiteSettings;
  categories: PropertyCategory[];
  locations: KonkanLocation[];
  spotlightProperty: Property | null;
  stats: {
    activeListings: number;
    corridors: number;
    categories: number;
  };
}

const BUDGET_RANGES = [
  { label: "Any Budget", value: "" },
  { label: "Up to ₹ 30 Lakh", value: "0-3000000" },
  { label: "₹ 30 Lakh – ₹ 75 Lakh", value: "3000000-7500000" },
  { label: "₹ 75 Lakh – ₹ 1.5 Cr", value: "7500000-15000000" },
  { label: "₹ 1.5 Cr & Above", value: "15000000-0" },
];

export function HomeHero({
  settings,
  categories,
  locations,
  spotlightProperty,
  stats,
}: HomeHeroProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!prefersReduced && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay policy fallback — poster remains visible
      });
    }
  }, [prefersReduced]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (bgRef.current) {
            gsap.to(bgRef.current, {
              yPercent: 10,
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 0.7,
              },
            });
          }
        }
      );
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const onSearch = (e: React.FormEvent) => {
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
      source: "hero_search",
    });
    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  };

  const videoSrc = settings.hero_video_url || "/videos/guhagar-hero-drone.mp4";
  const posterSrc = settings.hero_image_url || "/images/hero-guhagar-coast.jpg";

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-forest-deep pt-20 text-ivory"
    >
      {/* FULL-BLEED HIGH-QUALITY GUHAGAR DRONE VIDEO BACKGROUND */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {prefersReduced ? (
          <Image
            src={posterSrc}
            alt="Aerial view of Guhagar beach and Konkan coastline"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label="Guhagar Beach Konkan 1080p aerial drone video"
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      {/* Subtle directional scrim: strong contrast behind left copy while keeping beach video crisp & bright */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,20,17,0.74) 0%, rgba(10,20,17,0.48) 44%, rgba(10,20,17,0.16) 78%, rgba(10,20,17,0.28) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,20,17,0.46) 0%, rgba(10,20,17,0.04) 24%, rgba(10,20,17,0.06) 66%, rgba(10,20,17,0.62) 100%)",
        }}
      />

      {/* Main asymmetric editorial overlay over open live drone canvas */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pt-8 pb-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-10 lg:pb-10">
        {/* Top micro-folio line */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory/20 pb-4 text-[10px] font-medium tracking-[0.2em] text-ivory/85 uppercase">
          <span className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="text-gold">{settings.hero_eyebrow}</span>
          </span>
          <span className="hidden tabular-nums sm:inline">
            17.4847° N · 73.1917° E · Guhagar Beach, Ratnagiri
          </span>
        </div>

        <div className="my-auto grid grid-cols-1 items-end gap-10 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-display text-[40px] leading-[1.06] font-semibold tracking-tight text-ivory drop-shadow-[0_2px_18px_rgba(0,0,0,0.4)] sm:text-[54px] xl:text-[64px]">
                {settings.hero_headline === "Find Your Place in the Heart of Konkan." ? (
                  <>
                    Find Your Place
                    <span className="mt-1 block text-gold">
                      in the Heart
                    </span>
                    <span className="block">of Konkan.</span>
                  </>
                ) : (
                  settings.hero_headline
                )}
              </h1>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)] sm:text-[15px]">
                {settings.hero_subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/properties"
                  className="inline-flex min-h-12 items-center gap-2.5 bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors hover:bg-ivory"
                >
                  <span>Explore Properties</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/sell-property"
                  className="inline-flex min-h-12 items-center gap-2 border border-ivory/55 bg-forest-deep/40 px-6 py-3 text-[11px] font-medium tracking-[0.16em] text-ivory uppercase backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>List Your Property</span>
                </Link>
              </div>
            </div>

            {/* Clean simple number stats */}
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-5 border-t border-ivory/25 pt-5">
              <div>
                <dt className="text-[10px] tracking-[0.16em] text-ivory/75 uppercase">
                  Listed
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-gold tabular-nums sm:text-3xl">
                  {stats.activeListings}
                </dd>
              </div>
              <div className="border-l border-ivory/25 pl-5">
                <dt className="text-[10px] tracking-[0.16em] text-ivory/75 uppercase">
                  Corridors
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ivory tabular-nums sm:text-3xl">
                  {stats.corridors}
                </dd>
              </div>
              <div className="border-l border-ivory/25 pl-5">
                <dt className="text-[10px] tracking-[0.16em] text-ivory/75 uppercase">
                  Collections
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ivory tabular-nums sm:text-3xl">
                  {stats.categories}
                </dd>
              </div>
            </dl>
          </div>

          {/* RIGHT OPEN VIDEO VISTA with crisp floating spotlight card tucked at lower corner */}
          <div className="flex flex-col items-end justify-end lg:col-span-6">
            {spotlightProperty && (
              <Link
                href={buildCanonicalPropertyPath(spotlightProperty)}
                className="group flex w-full max-w-[390px] items-stretch border border-gold/45 bg-forest-deep/80 text-ivory shadow-2xl backdrop-blur-md transition-colors hover:border-gold"
              >
                <div className="relative hidden w-28 shrink-0 overflow-hidden sm:block">
                  <Image
                    src={spotlightProperty.cover_image_url || "/images/cat-sea-view.jpg"}
                    alt={spotlightProperty.title}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 p-4">
                  <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase">
                    <span className="font-medium text-gold tabular-nums">
                      {spotlightProperty.property_code} · Spotlight
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 font-display text-sm font-medium leading-snug text-ivory transition-colors group-hover:text-gold line-clamp-2">
                    {spotlightProperty.title}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-ivory/75">
                    <MapPin className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      {spotlightProperty.village}, {spotlightProperty.taluka}
                    </span>
                  </p>
                  <div className="mt-2.5 flex items-baseline justify-between border-t border-ivory/15 pt-2 text-xs tabular-nums">
                    <span className="text-ivory/80">
                      {formatArea(spotlightProperty.area_value, spotlightProperty.area_unit)}
                    </span>
                    <span className="font-display font-semibold text-gold">
                      {formatInrPrice(spotlightProperty.price_inr, spotlightProperty.price_label)}
                    </span>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ARCHITECTURAL INTEGRATED SEARCH RIBBON spanning the Video -> Ivory seam */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <p className="mb-2 text-right text-[10px] font-medium tracking-wide text-ivory/75 drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] 2xl:hidden">
          Video Credit: Dr. Dhiraj Pardeshi
        </p>
        <div className="-mb-px border border-rule border-b-0 bg-ivory text-charcoal shadow-[0_-12px_40px_rgba(10,20,17,0.28)]">
          <form
            onSubmit={onSearch}
            aria-label="Search Konkan properties"
            className="grid grid-cols-1 divide-y divide-rule md:grid-cols-12 md:divide-x md:divide-y-0"
          >
            <div className="px-5 py-4 md:col-span-3">
              <label
                htmlFor="hero-category"
                className="block text-[10px] font-semibold tracking-[0.18em] text-gold-dark uppercase"
              >
                Category
              </label>
              <select
                id="hero-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full bg-transparent text-sm font-medium text-forest focus:outline-none"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="px-5 py-4 md:col-span-3">
              <label
                htmlFor="hero-location"
                className="block text-[10px] font-semibold tracking-[0.18em] text-gold-dark uppercase"
              >
                Konkan Location
              </label>
              <select
                id="hero-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full bg-transparent text-sm font-medium text-forest focus:outline-none"
              >
                <option value="">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="px-5 py-4 md:col-span-4">
              <label
                htmlFor="hero-budget"
                className="block text-[10px] font-semibold tracking-[0.18em] text-gold-dark uppercase"
              >
                Budget Range
              </label>
              <select
                id="hero-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="mt-1.5 w-full bg-transparent text-sm font-medium text-forest focus:outline-none"
              >
                {BUDGET_RANGES.map((b) => (
                  <option key={b.label} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="p-2.5 md:col-span-2">
              <button
                type="submit"
                className="flex h-full min-h-12 w-full items-center justify-center gap-2 bg-forest px-5 text-xs font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-gold hover:text-forest"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Subtle Video Credit tucked in the bottom-right space beside the Search bar on wide screens */}
      <p className="pointer-events-none hidden 2xl:block absolute right-6 bottom-3 z-20 text-right text-[10px] font-medium tracking-wide text-ivory/75 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
        Video Credit: Dr. Dhiraj Pardeshi
      </p>
    </section>
  );
}
