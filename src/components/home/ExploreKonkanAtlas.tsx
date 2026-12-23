"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import type { KonkanLocation } from "@/lib/types";

interface ExploreKonkanAtlasProps {
  locations: KonkanLocation[];
  countsByLocation: Record<string, number>;
}

/** Stylized relative coordinates along the Konkan coastline (viewBox 0 0 560 620). */
const PIN_COORDS: Record<string, { x: number; y: number; side: "left" | "right" }> = {
  dapoli: { x: 245, y: 78, side: "right" },
  anjanvel: { x: 222, y: 185, side: "right" },
  guhagar: { x: 238, y: 290, side: "right" },
  chiplun: { x: 458, y: 278, side: "left" },
  asgoli: { x: 248, y: 368, side: "right" },
  velneshwar: { x: 276, y: 455, side: "right" },
  hedavi: { x: 292, y: 540, side: "right" },
};

export function ExploreKonkanAtlas({
  locations,
  countsByLocation,
}: ExploreKonkanAtlasProps) {
  const defaultLoc =
    locations.find((l) => l.slug === "guhagar") || locations[0];
  const [activeSlug, setActiveSlug] = useState(defaultLoc?.slug || "guhagar");

  const active =
    locations.find((l) => l.slug === activeSlug) || defaultLoc;

  if (!active) return null;

  const activeCount = countsByLocation[active.slug] ?? 0;

  return (
    <section className="relative overflow-hidden border-t border-rule bg-parchment/70">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-gold-dark uppercase">
              <span className="h-px w-8 bg-gold-dark" aria-hidden="true" />
              <span>Explore Konkan</span>
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] text-forest sm:text-5xl">
              Coastal &amp; Valley{" "}
              <span className="text-gold-dark">Atlas</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Select a coastal hamlet or inland hub on our Konkan schematic to preview
            terrain character, proximity from Guhagar, and available property listings.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: Architectural Map-Inspired SVG Schematic */}
          <div className="relative flex flex-col justify-between border border-rule bg-forest p-4 text-ivory sm:p-6 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-ivory/15 pb-3 text-[10px] tracking-[0.2em] text-gold uppercase">
              <span className="inline-flex items-center gap-2">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Ratnagiri Coast Schematic
              </span>
              <span className="font-mono text-ivory/60">N ↑ · Not to scale</span>
            </div>

            <div className="relative my-3 w-full">
              <svg
                viewBox="0 0 560 600"
                className="h-auto w-full max-h-[520px]"
                role="img"
                aria-label="Interactive coastal map of Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Dapoli, and Chiplun"
              >
                {/* Faint cartographic graticule */}
                <g stroke="rgba(243,239,229,0.06)" strokeWidth="1">
                  <line x1="0" y1="120" x2="560" y2="120" />
                  <line x1="0" y1="240" x2="560" y2="240" />
                  <line x1="0" y1="360" x2="560" y2="360" />
                  <line x1="0" y1="480" x2="560" y2="480" />
                  <line x1="140" y1="0" x2="140" y2="600" />
                  <line x1="280" y1="0" x2="280" y2="600" />
                  <line x1="420" y1="0" x2="420" y2="600" />
                </g>

                {/* Bathymetric sea ripples on the left (Arabian Sea) */}
                <g fill="none" stroke="rgba(198,164,106,0.16)" strokeWidth="1">
                  <path d="M 190 0 C 165 95, 130 140, 145 205 C 162 275, 152 330, 178 405 C 202 475, 210 535, 228 600" />
                  <path d="M 140 0 C 115 100, 82 155, 98 220 C 118 295, 108 355, 132 425 C 154 490, 160 545, 176 600" />
                  <path d="M 88 0 C 64 110, 36 165, 54 235 C 74 310, 62 375, 86 445 C 106 505, 114 550, 126 600" />
                </g>

                {/* Stylized Konkan landmass silhouette */}
                <path
                  d="M 248 0 C 232 60, 218 110, 200 150 C 185 178, 198 190, 212 208 C 228 228, 210 265, 222 308 C 232 342, 232 365, 240 398 C 248 430, 266 452, 268 480 C 272 512, 276 540, 294 600 L 560 600 L 560 0 Z"
                  fill="rgba(30,61,53,0.72)"
                  stroke="rgba(198,164,106,0.55)"
                  strokeWidth="1.5"
                />

                {/* Topographic contour lines inland */}
                <g fill="none" stroke="rgba(243,239,229,0.09)" strokeWidth="1">
                  <path d="M 320 0 C 310 85, 286 150, 305 225 C 325 305, 318 370, 345 450 C 365 510, 378 555, 392 600" />
                  <path d="M 395 0 C 392 95, 370 165, 390 250 C 412 335, 420 405, 445 480 C 460 525, 472 565, 482 600" />
                  <path d="M 480 0 C 488 100, 468 180, 488 265 C 508 355, 515 430, 535 510" />
                </g>

                {/* SH-78 corridor connecting Guhagar coast to Chiplun inland */}
                <path
                  d="M 238 290 C 310 276, 372 288, 458 278"
                  fill="none"
                  stroke="#C6A46A"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />
                <text
                  x="348"
                  y="270"
                  textAnchor="middle"
                  fill="rgba(243,239,229,0.55)"
                  fontSize="10"
                  letterSpacing="1.6"
                >
                  SH-78 CORRIDOR
                </text>

                {/* Sea label */}
                <text
                  x="68"
                  y="320"
                  fill="rgba(198,164,106,0.55)"
                  fontSize="11"
                  letterSpacing="4"
                  transform="rotate(-90 68 320)"
                  textAnchor="middle"
                >
                  ARABIAN SEA
                </text>

                {/* Interactive Coastal Pins */}
                {locations.map((loc) => {
                  const pt = PIN_COORDS[loc.slug];
                  if (!pt) return null;
                  const isActive = loc.slug === active.slug;
                  const labelX = pt.side === "right" ? pt.x + 18 : pt.x - 18;
                  const anchor = pt.side === "right" ? "start" : "end";

                  return (
                    <g
                      key={loc.slug}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${loc.name} properties`}
                      onClick={() => setActiveSlug(loc.slug)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveSlug(loc.slug);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="18"
                          fill="rgba(198,164,106,0.16)"
                          stroke="#C6A46A"
                          strokeWidth="1"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 7 : 5}
                        fill={isActive ? "#C6A46A" : "#F3EFE5"}
                        stroke="#0E1F1A"
                        strokeWidth="2"
                      />
                      <text
                        x={labelX}
                        y={pt.y + 4}
                        textAnchor={anchor}
                        fill={isActive ? "#C6A46A" : "#F3EFE5"}
                        fontSize={isActive ? "14" : "12"}
                        fontWeight={isActive ? "600" : "400"}
                        letterSpacing="0.8"
                      >
                        {loc.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ivory/15 pt-3 text-[11px] text-ivory/65">
              <span>Tap any coastal or valley pin to inspect region</span>
              <span className="font-mono text-gold">
                {active.district} District
              </span>
            </div>
          </div>

          {/* RIGHT: Live Village Preview Stage + Interactive Location Index */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 border border-rule bg-ivory sm:grid-cols-12"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment sm:col-span-6 sm:aspect-auto sm:min-h-[340px]">
                  <Image
                    src={active.image_url}
                    alt={`${active.name}, ${active.district} — Konkan`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute top-3 left-3 bg-forest-deep/85 px-2.5 py-1 text-[10px] tracking-[0.18em] text-gold uppercase tabular-nums">
                    {activeCount} {activeCount === 1 ? "Listing" : "Listings"}
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:col-span-6">
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{active.distance_note}</span>
                    </p>
                    <h3 className="mt-2 font-display text-3xl text-forest">
                      {active.name}
                    </h3>
                    {active.marathi_name && (
                      <p className="font-marathi mt-0.5 text-sm text-muted">
                        {active.marathi_name} · Tal. {active.taluka}
                      </p>
                    )}
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/85">
                      {active.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-rule pt-4">
                    <Link
                      href={`/properties?location=${active.slug}`}
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 bg-forest px-5 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-gold hover:text-forest"
                    >
                      <span>Explore {active.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Clean interactive location rail */}
            <div className="border border-rule bg-ivory p-5">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-gold-dark uppercase">
                All Corridors &amp; Coastal Villages
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
                {locations.map((loc) => {
                  const isActive = loc.slug === active.slug;
                  return (
                    <button
                      key={loc.slug}
                      type="button"
                      onClick={() => setActiveSlug(loc.slug)}
                      className={`border px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "border-forest bg-forest text-ivory"
                          : "border-rule bg-ivory text-forest hover:border-gold hover:bg-parchment/60"
                      }`}
                    >
                      <span className="block font-display text-sm leading-tight">
                        {loc.name}
                      </span>
                      <span
                        className={`mt-0.5 block text-[10px] tabular-nums ${
                          isActive ? "text-gold" : "text-muted"
                        }`}
                      >
                        {countsByLocation[loc.slug] ?? 0} listed
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
