import type { MetadataRoute } from "next";
import { getSiteSettings } from "@/lib/repository";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

const SAFE_DEFAULT_DISALLOW = ["/admin", "/api/"];
const NEVER_BLOCK = ["/", "/properties", "/property", "/locations", "/blog", "/images", "/videos", "/_next"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  let disallow = [...SAFE_DEFAULT_DISALLOW];
  try {
    const settings = await getSiteSettings();
    if (settings.robots_disallow_paths) {
      const parsed = settings.robots_disallow_paths
        .split(/[\n,]+/)
        .map((s) => s.trim())
        .filter((s) => s.startsWith("/") && !NEVER_BLOCK.includes(s));
      if (parsed.length > 0) {
        disallow = Array.from(new Set([...SAFE_DEFAULT_DISALLOW, ...parsed]));
      }
    }
  } catch {
    // Keep safe defaults
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow,
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
