import type { MetadataRoute } from "next";
import {
  getLocations,
  getPublicProperties,
  getPublishedArticles,
} from "@/lib/repository";
import { buildCanonicalPropertyPath } from "@/lib/seo";
import { SEO_LANDING_PAGES } from "@/lib/seo-landing-config";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, locations, articles] = await Promise.all([
    getPublicProperties(),
    getLocations(false),
    getPublishedArticles(),
  ]);

  const now = new Date();
  const staticRoutes = [
    "",
    "/properties",
    "/agricultural-land",
    "/mango-orchards",
    "/bungalows-villas",
    "/sea-view-properties",
    "/locations",
    "/blog",
    "/about",
    "/services",
    "/sell-property",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  // Include only published, available (non-sold), indexable properties
  const indexableProperties = properties.filter((p) => {
    const robots = (p.meta_robots || "index,follow").toLowerCase();
    return p.is_published && p.status !== "sold" && !robots.includes("noindex");
  });

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : route === "/properties" ? 0.9 : 0.7,
    })),
    ...Object.values(SEO_LANDING_PAGES).map((lp) => ({
      url: `${SITE_URL}${lp.path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...locations.map((loc) => ({
      url: `${SITE_URL}/locations/${loc.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.map((art) => ({
      url: `${SITE_URL}/blog/${art.slug}`,
      lastModified: new Date(art.updated_at || art.published_at),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...indexableProperties.map((p) => ({
      url: p.canonical_url || `${SITE_URL}${buildCanonicalPropertyPath(p)}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
