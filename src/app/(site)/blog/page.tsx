import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { getPublishedArticles, getSeoPage } from "@/lib/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoPage("/blog");
  const rawTitle =
    seo?.meta_title ||
    "Konkan Property Guides & Buyer Insights";
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description:
      seo?.meta_description ||
      "Original practical guides on buying agricultural land in Konkan, verifying records in Guhagar, owning Alphonso mango orchards in Ratnagiri, and planning site visits.",
    alternates: { canonical: `${SITE_URL}/blog` },
  };
}

export default async function BlogIndexPage() {
  const articles = await getPublishedArticles();

  return (
    <div className="pt-20">
      <section className="bg-forest-deep text-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Guides & Blog", href: "/blog" },
            ]}
            dark
          />
          <p className="mt-5 text-[11px] font-medium tracking-[0.2em] text-gold uppercase">
            Konkan Property Journal
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl leading-tight font-semibold sm:text-5xl">
            Konkan Land &amp; Property Guides
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/82 sm:text-base">
            Clear, practical notes prepared for buyers and landowners exploring
            agricultural land, mango orchards, and coastal properties across Guhagar
            and Ratnagiri.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        {articles.length === 0 ? (
          <div className="border-y border-rule py-14 text-center">
            <p className="text-sm text-muted">
              Guides are currently being updated. Explore live property collections or contact our desk directly.
            </p>
            <Link
              href="/properties"
              className="mt-6 inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:bg-forest-soft"
            >
              <span>Browse Properties</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col border border-rule bg-parchment/45 transition-colors hover:border-forest"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-forest-deep">
                  <Image
                    src={article.cover_image_url || "/images/hero-guhagar-coast.jpg"}
                    alt={article.cover_image_alt || article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.14em] text-gold-dark uppercase">
                    <span>{article.category}</span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.reading_time}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-forest group-hover:text-gold-dark transition-colors">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal/85">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-2 border-t border-rule pt-4 text-xs font-medium tracking-[0.12em] text-forest uppercase">
                    <span>Read Guide</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
