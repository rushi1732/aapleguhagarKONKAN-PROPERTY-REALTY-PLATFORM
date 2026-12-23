import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSeoPage, getSiteSettings } from "@/lib/repository";
import { EnquiryForm } from "@/components/properties/EnquiryForm";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("/contact");
  const rawTitle = seo?.meta_title || "Contact Aaple Guhagar | Konkan Realty Desk";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description:
      seo?.meta_description ||
      "Reach Aaple Guhagar for Guhagar property enquiries, orchard visits, and coastal resale consultancy.",
    alternates: { canonical: `${SITE_URL}/contact` },
  };
}

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-20">
      <section className="bg-forest text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
          <p className="text-[11px] font-medium tracking-[0.24em] text-gold uppercase">
            Get In Touch
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/82 sm:text-base">
            Arrange a Konkan site visit, discuss buying criteria across Guhagar
            villages, or reach out about a property you plan to sell.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="border-b border-rule pb-6">
              <p className="text-[11px] tracking-[0.2em] text-gold-dark uppercase">
                Consultancy Desk
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest">
                {settings.brand_name}
              </h2>
              <p className="mt-2 text-sm text-muted">
                Contact details below are configurable directly inside /admin.
              </p>
            </div>

            <ul className="space-y-6 text-sm">
              <li className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">Office</p>
                  <p className="mt-1 leading-relaxed text-forest">{settings.office_address}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">Phone</p>
                  <a href={`tel:${settings.phone_display.replace(/[^\d+]/g, "")}`} className="mt-1 inline-block text-forest tabular-nums hover:text-gold-dark">
                    {settings.phone_display}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">Email</p>
                  <a href={`mailto:${settings.email}`} className="mt-1 inline-block text-forest hover:text-gold-dark">
                    {settings.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] text-muted uppercase">Hours</p>
                  <p className="mt-1 text-forest">{settings.office_hours}</p>
                </div>
              </li>
            </ul>

            <WhatsappButton
              whatsappNumber={settings.whatsapp_number}
              label="Chat on WhatsApp"
              variant="primary"
            />
          </div>

          <div className="border border-rule bg-parchment/55 p-7 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-2xl text-forest sm:text-3xl">
              Send an Enquiry
            </h2>
            <p className="mt-2 text-sm text-muted">
              Every message is logged securely in our consultancy dashboard.
            </p>
            <div className="mt-6">
              <EnquiryForm
                whatsappNumber={settings.whatsapp_number}
                defaultType="general"
                sourcePage="/contact"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
