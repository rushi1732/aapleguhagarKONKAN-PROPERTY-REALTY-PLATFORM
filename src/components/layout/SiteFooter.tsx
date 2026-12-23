import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock, MessageCircle, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import { buildWhatsappUrl, safeExternalUrl } from "@/lib/format";
import type { SiteSettings } from "@/lib/types";

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const whatsappUrl = buildWhatsappUrl(settings.whatsapp_number);
  const socials = [
    { label: "Instagram", href: safeExternalUrl(settings.social_links?.instagram) },
    { label: "Facebook", href: safeExternalUrl(settings.social_links?.facebook) },
    { label: "YouTube", href: safeExternalUrl(settings.social_links?.youtube) },
    { label: "LinkedIn", href: safeExternalUrl(settings.social_links?.linkedin) },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href));

  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-ivory/15 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 text-ivory">
              <BrandMark className="h-10 w-10 text-ivory" />
              <div className="leading-none">
                <p className="font-display text-xl tracking-[0.16em] uppercase">
                  {settings.brand_name}
                </p>
                <p className="mt-1.5 text-[10px] tracking-[0.24em] text-gold uppercase">
                  Konkan Property &amp; Realty
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/75">
              {settings.tagline} Dedicated buying, selling, and resale consultancy
              spanning Guhagar, Hedavi, Velneshwar, Anjanvel, Asgoli, Chiplun, and
              Dapoli across coastal Ratnagiri.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2.5 border border-gold/60 px-5 py-3 text-xs font-medium tracking-[0.14em] text-gold uppercase transition-colors hover:bg-gold hover:text-forest"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Desk</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/properties" className="hover:text-gold transition-colors">All Properties</Link></li>
              <li><Link href="/locations" className="hover:text-gold transition-colors">Konkan Locations</Link></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Property Guides</Link></li>
              <li><Link href="/sell-property" className="hover:text-gold transition-colors">Sell Your Property</Link></li>
              <li><Link href="/services" className="hover:text-gold transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
              Collections
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              <li>
                <Link href="/agricultural-land" className="hover:text-gold transition-colors">
                  Agricultural Land <span className="font-marathi text-xs text-ivory/50">(शेत जमीन)</span>
                </Link>
              </li>
              <li>
                <Link href="/mango-orchards" className="hover:text-gold transition-colors">
                  Mango Orchards <span className="font-marathi text-xs text-ivory/50">(आंबा बाग)</span>
                </Link>
              </li>
              <li>
                <Link href="/bungalows-villas" className="hover:text-gold transition-colors">
                  Bungalows &amp; Villas
                </Link>
              </li>
              <li>
                <Link href="/sea-view-properties" className="hover:text-gold transition-colors">
                  Sea View Properties
                </Link>
              </li>
              <li>
                <Link href="/properties?category=investment-properties" className="hover:text-gold transition-colors">
                  Investment Properties
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
              Consultancy Desk
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ivory/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="leading-relaxed">{settings.office_address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:${settings.phone_display.replace(/[^\d+]/g, "")}`} className="tabular-nums hover:text-gold transition-colors">
                  {settings.phone_display}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className="hover:text-gold transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{settings.office_hours}</span>
              </li>
            </ul>

            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs tracking-[0.12em] uppercase text-ivory/70">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-b border-ivory/10 py-6">
          <p className="text-[10px] font-medium tracking-[0.2em] text-gold/80 uppercase">
            Explore Konkan Property
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ivory/65">
            <Link href="/guhagar-property-for-sale" className="hover:text-gold transition-colors">
              Guhagar Property for Sale
            </Link>
            <Link href="/agricultural-land-in-guhagar" className="hover:text-gold transition-colors">
              Agricultural Land in Guhagar
            </Link>
            <Link href="/mango-orchard-for-sale-konkan" className="hover:text-gold transition-colors">
              Mango Orchard in Konkan
            </Link>
            <Link href="/bungalows-for-sale-guhagar" className="hover:text-gold transition-colors">
              Bungalows in Guhagar
            </Link>
            <Link href="/sea-view-land-konkan" className="hover:text-gold transition-colors">
              Sea View Land Konkan
            </Link>
            <Link href="/konkan-land-for-sale" className="hover:text-gold transition-colors">
              Konkan Land for Sale
            </Link>
            <Link href="/ratnagiri-property-for-sale" className="hover:text-gold transition-colors">
              Ratnagiri Property for Sale
            </Link>
            <Link href="/locations/guhagar" className="hover:text-gold transition-colors">
              Guhagar
            </Link>
            <Link href="/locations/ratnagiri" className="hover:text-gold transition-colors">
              Ratnagiri
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-ivory/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} {settings.brand_name}. All rights reserved.</span>
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="text-ivory/45 hover:text-gold transition-colors">
              Admin
            </Link>
          </div>

          <p className="text-[11px] text-ivory/50">
            {settings.office_address}
          </p>
        </div>
      </div>
    </footer>
  );
}
