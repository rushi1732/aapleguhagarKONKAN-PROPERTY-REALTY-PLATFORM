import React from "react";
import type { Metadata } from "next";
import { ShieldCheck, Camera, Lock } from "lucide-react";
import { getCategories, getSeoPage } from "@/lib/repository";
import { SellPropertyForm } from "@/components/sell/SellPropertyForm";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("/sell-property");
  const rawTitle = seo?.meta_title || "Sell Your Property in Guhagar & Konkan";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description:
      seo?.meta_description ||
      "Submit your Konkan land, mango orchard, or coastal bungalow for buying & resale consultancy review.",
    alternates: { canonical: `${SITE_URL}/sell-property` },
  };
}

export default async function SellPropertyPage() {
  const categories = await getCategories(false);

  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <p className="text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
            Owner Intake
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Sell Your Property
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/82 sm:text-base">
            Share details of your Guhagar or Konkan agricultural land, mango orchard,
            plot, or residence. Every submission receives a unique reference ID and
            is reviewed privately before anything is listed publicly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SellPropertyForm categories={categories} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-rule bg-parchment/60 p-7 space-y-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                What Happens Next
              </p>
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-forest">Private Review Only</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Owner phone numbers and raw submissions are never displayed on
                    public pages.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-forest">Verification Callback</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Our team contacts you to discuss village location, access notes,
                    expected price, and document readiness.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Camera className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-forest">Curated Listing Launch</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    Once aligned, your property receives a unique Property ID and
                    editorial showcase on Aaple Guhagar.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
