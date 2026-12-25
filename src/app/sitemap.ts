import type { MetadataRoute } from "next";
import {
  getLocations,
  getPublicProperties,
  getPublishedArticles,
} from "@/lib/repository";
import { buildCanonicalPropertyPath } from "@/lib/seo";
import { SEO_LANDING_PAGES } from "@/lib/seo-landing-config";
import { SITE_URL, toCanonicalUrl } from "@/lib/env";

export const dynamic = "force-dynamic";

const DISALLOWED_PREFIXES = ["/admin", "/api/"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, locations, articles] = await Promise.all([
    getPublicProperties(),
    getLocations(false),
    getPublishedArticles(),
  ]);

  const now = new Date();
  const staticRoutes = [
    "/",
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

  const candidates: MetadataRoute.Sitemap = [
    ...staticRoutes.map((route) => ({
      url: toCanonicalUrl(route, route),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route === "/" ? 1 : route === "/properties" ? 0.9 : 0.7,
    })),
    ...Object.values(SEO_LANDING_PAGES).map((lp) => ({
      url: toCanonicalUrl(lp.path, lp.path),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...locations.map((loc) => ({
      url: toCanonicalUrl(`/locations/${loc.slug}`, `/locations/${loc.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...articles.map((art) => ({
      url: toCanonicalUrl(`/blog/${art.slug}`, `/blog/${art.slug}`),
      lastModified: new Date(art.updated_at || art.published_at),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...indexableProperties.map((p) => {
      const defaultPath = buildCanonicalPropertyPath(p);
      return {
        url: toCanonicalUrl(p.canonical_url, defaultPath),
        lastModified: new Date(p.updated_at),
        changeFrequency: "weekly" as const,
        priority: 0.85,
      };
    }),
  ];

  // Deduplicate and guarantee only valid canonical non-disallowed URLs appear
  const seen = new Set<string>();
  return candidates.filter((entry) => {
    if (!entry.url.startsWith(`${SITE_URL}/`)) return false;
    const pathname = entry.url.slice(SITE_URL.length);
    if (pathname.includes("?") || pathname.includes("#")) return false;
    if (DISALLOWED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return false;
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
