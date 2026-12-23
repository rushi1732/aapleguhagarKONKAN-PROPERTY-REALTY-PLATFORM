import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/env";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of the Aaple Guhagar website and sample/live property listings.",
  alternates: { canonical: `${SITE_URL}/terms` },
};

export default function TermsPage() {
  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">Legal</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Terms &amp; Conditions</h1>
          <p className="mt-3 text-xs text-ivory/70">Template terms — customize with legal counsel before production launch.</p>
        </div>
      </section>
      <article className="mx-auto max-w-4xl space-y-8 px-5 py-16 text-sm leading-7 text-charcoal/90 sm:px-8">
        <section>
          <h2 className="font-display text-2xl text-forest">1. Informational Listings</h2>
          <p className="mt-2">
            Content on https://aapleguhagar.store is provided for informational and
            consultancy purposes. Entries labeled <strong>Sample / Demo</strong> are
            illustrative placeholders and do not represent active commercial offers.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-forest">2. Independent Legal Verification</h2>
          <p className="mt-2">
            Prospective buyers should always perform independent title search,
            measurement/demarcation verification, revenue record checks (7/12, 8A,
            NA order, CRZ/zone applicability), and advocate review prior to entering
            into any agreement or monetary transaction.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-forest">3. Availability &amp; Pricing</h2>
          <p className="mt-2">
            Prices, availability status, and documentation visibility may change
            without prior notice. Final terms are determined strictly between buyer
            and seller in executed legal instruments.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-forest">4. Seller Submissions</h2>
          <p className="mt-2">
            Submitting a property via Sell Your Property grants Aaple Guhagar
            permission to review the details and contact you; it does not constitute
            an automatic listing commitment or binding brokerage agreement.
          </p>
        </section>
      </article>
    </div>
  );
}
