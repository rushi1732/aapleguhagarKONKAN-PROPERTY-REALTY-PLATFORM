function normalizeSiteUrl(raw?: string): string {
  const fallback = "https://aapleguhagar.store";
  const trimmed = (raw || "").trim();
  if (!trimmed) return fallback;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    // Keep one consistent non-www HTTPS canonical origin for aapleguhagar.store
    if (parsed.hostname.toLowerCase() === "www.aapleguhagar.store") {
      parsed.hostname = "aapleguhagar.store";
      parsed.protocol = "https:";
    }
    if (parsed.hostname.toLowerCase() === "aapleguhagar.store") {
      parsed.protocol = "https:";
    }
    return parsed.origin + parsed.pathname.replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/**
 * Normalizes any relative path or admin-provided canonical URL onto the single
 * canonical origin (SITE_URL), guaranteeing no www/non-www or http/https drift.
 * Homepage resolves to `${SITE_URL}/` (trailing slash).
 */
export function toCanonicalUrl(
  rawUrlOrPath: string | null | undefined,
  fallbackPath = "/"
): string {
  const siteOrigin = new URL(SITE_URL);
  const normalizePath = (p: string) => {
    const clean = p.startsWith("/") ? p : `/${p}`;
    if (clean === "/") return `${SITE_URL}/`;
    return `${SITE_URL}${clean.replace(/\/+$/, "")}`;
  };

  const trimmed = (rawUrlOrPath || "").trim();
  if (!trimmed) return normalizePath(fallbackPath);
  if (trimmed.startsWith("/")) {
    return normalizePath(trimmed.split(/[?#]/)[0]);
  }
  try {
    const parsed = new URL(trimmed);
    const bareHost = parsed.hostname.toLowerCase().replace(/^www\./, "");
    const siteBareHost = siteOrigin.hostname.toLowerCase().replace(/^www\./, "");
    if (bareHost !== siteBareHost) {
      return normalizePath(fallbackPath);
    }
    return normalizePath(parsed.pathname);
  } catch {
    return normalizePath(fallbackPath);
  }
}

export function isSupabaseConfigured(): boolean {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  if (!url || !key) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getSupabaseEnv() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const publishableKey = (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
  return { url, publishableKey };
}

export function isDemoMode(): boolean {
  return !isSupabaseConfigured();
}

export function getDefaultWhatsappNumber(): string {
  return (
    process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP_NUMBER || "919579853731"
  ).replace(/\D/g, "");
}

export function getDemoAdminCredentials() {
  return {
    email: process.env.DEMO_ADMIN_EMAIL || "admin@aapleguhagar.store",
    password: process.env.DEMO_ADMIN_PASSWORD || "aapleguhagar-demo",
    secret:
      process.env.DEMO_SESSION_SECRET ||
      "local-demo-only-secret-change-in-production-env-32chars",
  };
}
