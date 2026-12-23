"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Compass,
  FileCheck2,
  MapPinned,
  Repeat,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { WhatsappButton } from "@/components/ui/WhatsappButton";

const BUYER_STEPS = [
  {
    num: "1",
    title: "Curated Shortlist",
    text: "Define land size (Guntha / Acre), budget, sea proximity, or orchard preference — we filter directly to realistic Konkan options.",
  },
  {
    num: "2",
    title: "Accompanied Field Visits",
    text: "Walk approach lanes, red-laterite boundaries, water sources, and surroundings in person across Guhagar and neighboring hamlets.",
  },
  {
    num: "3",
    title: "Transparent Coordination",
    text: "Clear separation between verified records and pending checks, coordinating smoothly with independent legal advocates through closure.",
  },
];

const SELLER_STEPS = [
  {
    num: "1",
    title: "Private Owner Intake",
    text: "Submit your farmland, mango orchard, bungalow, or resale property via our confidential Sell Your Property desk with photos and expected price.",
  },
  {
    num: "2",
    title: "Editorial Presentation",
    text: "Once aligned, your property receives a structured dossier, unique Property ID, and clean presentation tailored for serious buyers.",
  },
  {
    num: "3",
    title: "Screened Buyer Visits",
    text: "Your phone number stays strictly private. We qualify enquiries, manage scheduling, and assist calmly through resale discussions.",
  },
];

const PILLARS = [
  { title: "Local Konkan Knowledge", icon: Compass },
  { title: "Verified Information", icon: ShieldCheck },
  { title: "Transparent Dealings", icon: Scale },
  { title: "Buying & Resale Advisory", icon: Repeat },
  { title: "Guided Site Visits", icon: MapPinned },
  { title: "Document Coordination", icon: FileCheck2 },
];

export function ExperienceChapter({ whatsappNumber }: { whatsappNumber: string }) {
  const [mode, setMode] = useState<"buy" | "sell">("buy");
  const steps = mode === "buy" ? BUYER_STEPS : SELLER_STEPS;

  return (
    <section className="bg-forest text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Overlapping editorial diptych */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[3/4] w-[84%] overflow-hidden border border-ivory/15 bg-forest-deep">
              <Image
                src="/images/loc-hedavi.jpg"
                alt="Hedavi coastal laterite cliffs near Guhagar"
                fill
                sizes="(max-width: 1024px) 84vw, 35vw"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-28 ml-auto w-[60%] max-w-[260px] overflow-hidden border-4 border-forest bg-forest-deep shadow-2xl">
              <div className="relative aspect-[4/3] w-full border border-gold/45">
                <Image
                  src="/images/cat-mango-orchard.jpg"
                  alt="Sunlit Alphonso mango orchard in Konkan"
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              </div>
              <div className="bg-forest-deep px-3.5 py-2 text-[10px] tracking-[0.18em] text-gold uppercase">
                Local Stewardship
              </div>
            </div>
          </div>

          {/* Right: Interactive Buying / Selling & Resale experience */}
          <div className="lg:col-span-7 lg:pl-6">
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>The Property Experience</span>
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] sm:text-5xl">
              Calm, Local-First{" "}
              <span className="text-gold">Consultancy</span>
            </h2>

            {/* Refined hairline mode switcher */}
            <div className="mt-8 flex gap-8 border-b border-ivory/15">
              {(
                [
                  ["buy", "Buying in Konkan"],
                  ["sell", "Selling & Resale"],
                ] as const
              ).map(([key, label]) => {
                const active = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={`relative pb-3.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                      active ? "text-gold" : "text-ivory/65 hover:text-ivory"
                    }`}
                  >
                    {label}
                    {active && (
                      <motion.span
                        layoutId="experience-tab-rule"
                        className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-gold"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.ol
                key={mode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="divide-y divide-ivory/15 border-b border-ivory/15"
              >
                {steps.map((step) => (
                  <li key={step.num} className="grid grid-cols-12 gap-4 py-6">
                    <span className="col-span-2 font-mono text-xs text-gold tabular-nums pt-1 sm:col-span-1">
                      {step.num}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-display text-xl text-ivory">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ivory/75">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </motion.ol>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap gap-3.5">
              {mode === "buy" ? (
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center gap-2 bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors hover:bg-ivory"
                >
                  <span>Arrange a Site Visit</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  href="/sell-property"
                  className="inline-flex min-h-12 items-center gap-2 bg-gold px-6 py-3 text-[11px] font-semibold tracking-[0.16em] text-forest uppercase transition-colors hover:bg-ivory"
                >
                  <span>List Your Property</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              <WhatsappButton
                whatsappNumber={whatsappNumber}
                label="Speak on WhatsApp"
                variant="outline"
                className="border-ivory/35 text-ivory hover:bg-ivory hover:text-forest"
              />
            </div>
          </div>
        </div>

        {/* Compact 6-pillar hairline trust ledger */}
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ivory/15 pt-10 sm:grid-cols-3 lg:grid-cols-6">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="flex flex-col gap-2.5">
                <Icon className="h-4 w-4 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <p className="text-xs leading-snug text-ivory/85">{p.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
