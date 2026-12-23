import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/env";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Aaple Guhagar handles buyer enquiries, seller property submissions, and privacy.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">Legal</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-xs text-ivory/70">Template policy — review with legal counsel before production launch.</p>
        </div>
      </section>
      <article className="mx-auto max-w-4xl space-y-8 px-5 py-16 text-sm leading-7 text-charcoal/90 sm:px-8">
        <section>
          <h2 className="font-display text-2xl text-forest">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit a property enquiry, request a site visit, or list your
            property for sale, Aaple Guhagar collects only the contact and property
            details you voluntarily provide (such as name, phone number, email,
            village, expected price, and uploaded photographs).
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-forest">2. How Information Is Used</h2>
          <p className="mt-2">
            Submitted enquiries and seller records are used strictly to respond to
            your request, coordinate site visits, and evaluate potential listings.
            Customer phone numbers and private submissions are never exposed publicly
            or sold to third-party marketing lists.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-forest">3. WhatsApp &amp; External Links</h2>
          <p className="mt-2">
            Clicking a WhatsApp or Google Maps button redirects you to the respective
            third-party platform governed by their own privacy terms.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-forest">4. Data Protection &amp; Requests</h2>
          <p className="mt-2">
            Administrative access is protected behind server-side authentication and
            row-level database security. To request correction or removal of your
            submitted enquiry, contact our consultancy desk directly via the Contact
            page.
          </p>
        </section>
      </article>
    </div>
  );
}
